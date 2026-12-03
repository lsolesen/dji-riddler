// js/app.js
import { showPoster } from './views/poster.js';
import { showIntro } from './views/intro.js';
import { showRoleChooser } from './views/roles.js';
import { showMission } from './views/game.js';
import { showFinale } from './views/finale.js';
import { missions } from './data/index.js';
import { pick } from './i18n.js';

export const PENALTY_WRONG_SEC = 60;      // +1:00 pr. fejlgæt
export const PENALTY_HINT_SEC = 60;       // +1:00 pr. vink (1. vink +1:00, 2. vink +1:00 = +2:00 i alt)
export const PENALTY_SOLUTION_SEC = 180;  // +3:00 ekstra for løsning (+5:00 i alt inkl. de to vink)

const defaultState = {
    chapter: -1,      // -1 = Storskærms-plakat med QR, 0 = Prolog/Forside, 1-6 = Missioner, 7 = Finale
    role: null,       // thormod, eisfelt
    team: null,       // Skole, Modstand
    lang: 'da',       // 'da' | 'en'
    elapsedMs: 0,     // Ren spilletid i millisekunder (uden straf)
    penaltyMs: 0,     // Samlet tillægstid i millisekunder (fejlgæt + vink/løsninger)
    wrongCount: 0,    // Antal fejlgæt
    hintsUsedCount: 0,// Antal åbnede vink + løsninger
    unlockedHelp: {}, // Gemmer åbnede vink/løsninger så man aldrig betaler to gange
    timerRunning: false,
    gameFinished: false
};

// Udvikler-tilstand (?dev=1 aktiverer, ?dev=0 slår fra; huskes pr. fane i sessionStorage)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('dev') === '1') {
    sessionStorage.setItem('vih_dev_mode', '1');
    sessionStorage.removeItem('vih_dev_collapsed');
} else if (urlParams.get('dev') === '0') {
    sessionStorage.removeItem('vih_dev_mode');
    sessionStorage.removeItem('vih_tab_identity');
}

function isDevMode() {
    return sessionStorage.getItem('vih_dev_mode') === '1';
}

// Fanebaseret identitetslås: sørger for at to åbne faner (Thormod + Eisfeldt) i samme browser aldrig overskriver hinanden
function loadTabIdentity() {
    try {
        return JSON.parse(sessionStorage.getItem('vih_tab_identity') || 'null');
    } catch {
        return null;
    }
}

function saveTabIdentity(stateObj) {
    try {
        sessionStorage.setItem('vih_tab_identity', JSON.stringify({
            role: stateObj.role,
            team: stateObj.team,
            chapter: stateObj.chapter
        }));
    } catch {}
}

function writeSharedStorageSafely(stateObj) {
    let existing = {};
    try {
        existing = JSON.parse(localStorage.getItem('vih_game_state') || '{}');
    } catch {}
    const merged = { ...existing, ...stateObj };
    localStorage.setItem('vih_game_state', JSON.stringify(merged));
}

export let gameState = { ...defaultState, ...JSON.parse(localStorage.getItem('vih_game_state') || '{}') };
if (!gameState.unlockedHelp || typeof gameState.unlockedHelp !== 'object') {
    gameState.unlockedHelp = {};
}

// Gendan fanens egen rolle/kapitel hvis en anden fane har skrevet til localStorage i mellemtiden
const savedTab = loadTabIdentity();
if (savedTab && savedTab.role !== undefined) {
    gameState.role = savedTab.role;
    gameState.team = savedTab.team;
    if (typeof savedTab.chapter === 'number') {
        gameState.chapter = savedTab.chapter;
    }
}

let lastTickAt = Date.now();

// Direkte URL-genveje til hurtig test (?start=1, ?role=thormod|eisfelt, ?chapter=-1..7)
let cleanUrlNeeded = false;
if (urlParams.get('start') === '1') {
    if (gameState.chapter === -1) {
        gameState.chapter = 0;
    }
    cleanUrlNeeded = true;
}
if (urlParams.get('role') === 'thormod' || urlParams.get('role') === 'eisfelt') {
    const r = urlParams.get('role');
    gameState.role = r;
    gameState.team = r === 'eisfelt' ? 'Modstand' : 'Skole';
    if (gameState.chapter < 1) gameState.chapter = 1;
    cleanUrlNeeded = true;
}
if (urlParams.has('chapter')) {
    const ch = parseInt(urlParams.get('chapter'), 10);
    if (!Number.isNaN(ch) && ch >= -1 && ch <= 7) {
        gameState.chapter = ch;
        if (ch >= 1 && !gameState.role) {
            gameState.role = 'thormod';
            gameState.team = 'Skole';
        }
        gameState.gameFinished = ch === 7;
        cleanUrlNeeded = true;
    }
}
if (cleanUrlNeeded || urlParams.has('dev')) {
    saveTabIdentity(gameState);
    writeSharedStorageSafely(gameState);
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, '', cleanUrl);
}

export function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    if (hrs > 0) {
        const hh = String(hrs).padStart(2, '0');
        return `${hh}:${mm}:${ss}`;
    }
    return `${mm}:${ss}`;
}

export function formatPenaltyDelta(seconds) {
    const s = Math.max(0, Math.round(seconds || 0));
    const mins = Math.floor(s / 60);
    const secs = String(s % 60).padStart(2, '0');
    return `+${mins}:${secs}`;
}

// Gemmer KUN tid i localStorage ved faneskift – rører aldrig en anden fanes valgte rolle eller kapitel!
function flushElapsedTime() {
    const now = Date.now();
    if (gameState.timerRunning && !gameState.gameFinished && gameState.chapter >= 1 && gameState.chapter <= 6) {
        const delta = Math.max(0, now - lastTickAt);
        gameState.elapsedMs = (gameState.elapsedMs || 0) + Math.min(delta, 15 * 60 * 1000);
        try {
            const raw = JSON.parse(localStorage.getItem('vih_game_state') || '{}');
            raw.elapsedMs = Math.max(raw.elapsedMs || 0, gameState.elapsedMs || 0);
            localStorage.setItem('vih_game_state', JSON.stringify(raw));
        } catch {}
    }
    lastTickAt = now;
}

export function getPureElapsedMs() {
    if (gameState.timerRunning && !gameState.gameFinished && gameState.chapter >= 1 && gameState.chapter <= 6) {
        const delta = Math.max(0, Date.now() - lastTickAt);
        return (gameState.elapsedMs || 0) + Math.min(delta, 15 * 60 * 1000);
    }
    return gameState.elapsedMs || 0;
}

export function getPenaltyMs() {
    return gameState.penaltyMs || 0;
}

export function getCurrentElapsedMs() {
    return getPureElapsedMs() + getPenaltyMs();
}

export function addTimePenalty(seconds, kind = 'wrong') {
    if (gameState.gameFinished) return;
    flushElapsedTime();
    const addMs = Math.max(0, Math.round((seconds || 0) * 1000));
    gameState.penaltyMs = (gameState.penaltyMs || 0) + addMs;
    if (kind === 'wrong') {
        gameState.wrongCount = (gameState.wrongCount || 0) + 1;
    } else if (kind === 'hint' || kind === 'solution') {
        gameState.hintsUsedCount = (gameState.hintsUsedCount || 0) + 1;
    }
    writeSharedStorageSafely({
        elapsedMs: gameState.elapsedMs,
        penaltyMs: gameState.penaltyMs,
        wrongCount: gameState.wrongCount,
        hintsUsedCount: gameState.hintsUsedCount,
        unlockedHelp: gameState.unlockedHelp
    });

    window.dispatchEvent(new CustomEvent('vih-time-penalty', {
        detail: {
            seconds,
            deltaLabel: formatPenaltyDelta(seconds),
            kind
        }
    }));
}

export function unlockHelpEntry(helpKey, costSec, kind = 'hint') {
    if (!gameState.unlockedHelp || typeof gameState.unlockedHelp !== 'object') {
        gameState.unlockedHelp = {};
    }
    if (gameState.unlockedHelp[helpKey]) {
        return false; // Allerede åbnet tidligere – koster ikke ekstra
    }
    gameState.unlockedHelp[helpKey] = true;
    addTimePenalty(costSec, kind);
    return true;
}

export function isHelpUnlocked(helpKey) {
    return Boolean(gameState.unlockedHelp && gameState.unlockedHelp[helpKey]);
}

export function penalizeWrongGuess(message) {
    addTimePenalty(PENALTY_WRONG_SEC, 'wrong');
    const lang = gameState.lang === 'en' ? 'en' : 'da';
    const delta = formatPenaltyDelta(PENALTY_WRONG_SEC);
    const suffix = lang === 'en' ? ` (${delta} penalty)` : ` (${delta} straftid)`;
    showNotice(`${message}${suffix}`, 'error');
}

export function stopGameTimer() {
    flushElapsedTime();
    gameState.timerRunning = false;
    gameState.gameFinished = true;
    writeSharedStorageSafely({
        elapsedMs: gameState.elapsedMs,
        timerRunning: false,
        gameFinished: true
    });
}

export function updateState(newState) {
    flushElapsedTime();
    gameState = { ...gameState, ...newState };
    saveTabIdentity(gameState);
    writeSharedStorageSafely(gameState);
    document.documentElement.lang = gameState.lang || 'da';
    render();
}

export function setLanguage(lang) {
    if (lang === 'da' || lang === 'en') {
        updateState({ lang });
    }
}

export function resetGameStorage(targetChapter = 0) {
    const currentLang = gameState.lang || 'da';
    for (let i = 1; i <= 6; i++) {
        localStorage.removeItem(`vih_m${i}_v2_state`);
        localStorage.removeItem(`vih_m${i}_v3_state`);
        localStorage.removeItem(`vih_m${i}_v4_state`);
        localStorage.removeItem(`vih_m${i}_v5_state`);
        localStorage.removeItem(`vih_m${i}_v7_state`);
        localStorage.removeItem(`vih_m${i}_v8_state`);
        localStorage.removeItem(`vih_m${i}_v9_state`);
        localStorage.removeItem(`vih_m${i}_v12_state`);
        localStorage.removeItem(`vih_m${i}_state`);
        localStorage.removeItem(`vih_m${i}_puzzle_state`);
        localStorage.removeItem(`vih_m${i}_sabotage_state`);
        localStorage.removeItem(`vih_m${i}_progress`);
    }
    sessionStorage.removeItem('vih_tab_identity');
    lastTickAt = Date.now();
    updateState({
        ...defaultState,
        chapter: targetChapter,
        lang: currentLang,
        elapsedMs: 0,
        penaltyMs: 0,
        wrongCount: 0,
        hintsUsedCount: 0,
        unlockedHelp: {},
        timerRunning: false,
        gameFinished: false
    });
}

export const resetGame = resetGameStorage;

// ==================== SKJULT UDVIKLERBAR (?dev=1 eller Ctrl+Shift+D) ====================
const MISSION_STATE_KEYS = {
    1: 'vih_m1_v12_state',
    2: 'vih_m2_v12_state',
    3: 'vih_m3_v9_state',
    4: 'vih_m4_v9_state',
    5: 'vih_m5_v9_state',
    6: 'vih_m6_v9_state'
};

const MISSION_STEP2_PRESETS = {
    1: {
        assignments: { r12: 'dencker', r15: null, r18: 'lind', r24: 'aasberg' },
        inspectedId: 'thomsen',
        inspectedRoomId: 'r12',
        roomsVerified: true,
        keyLockOpened: false,
        registryStamped: false
    },
    2: {
        schema: 3,
        slots: {
            mon_am: 'brochner_cast',
            mon_pm: 'gyntler_keep',
            mon_eve: 'ross_tactics',
            tue_am: 'pedersen_attack',
            tue_pm: 'dencker_pipes',
            tue_eve: 'eisfeldt_pests'
        },
        scheduleApproved: true,
        doorUnlocked: true,
        activeTab: 2,
        assemblyQueue: [],
        benchVerified: false,
        batchApproved: false
    },
    3: {
        schema: 3,
        selectedPipes: ['p2', 'p5'],
        pipesCleared: true,
        cratesReceived: true,
        chainQueue: [],
        chainVerified: false,
        unlockedOrder: [],
        hatchOpen: false,
        depotConfirmed: false
    },
    4: {
        schema: 3,
        chosenNodes: ['n1_north', 'n2_east', 'n3_back'],
        routeCleared: true,
        breakerCut: 'b_farm',
        lanternPost: 'l_back',
        gateOpened: true,
        selectedShipment: 'alfa',
        depotAssignments: {
            d_barn: null,
            d_tools: null,
            d_ski: null,
            d_ross: null,
            d_sauna: null,
            d_cabinet: null
        },
        schoolStowed: false,
        driverSignedOff: false
    },
    5: {
        schema: 3,
        activeHotspot: 'table',
        decoyRoom: 'locker',
        raidChoices: { 1: 'B', 2: 'C', 3: 'A' },
        raidSurvived: true,
        radioUnlocked: true,
        band: 'MW',
        freq: 410,
        gain: 65,
        signalSynced: false,
        liberationComplete: false
    },
    6: {
        schema: 3,
        selectedLamp: 'green',
        trayQueue: ['tray_2', 'tray_4', 'tray_1'],
        stripsDeveloped: true,
        benchUnlocked: true,
        cutOrder: [],
        splicingDone: false,
        filmProjected: false
    }
};

function readMissionStateObj(ch) {
    const key = MISSION_STATE_KEYS[ch];
    if (!key) return {};
    try {
        return JSON.parse(localStorage.getItem(key) || 'null') || {};
    } catch {
        return {};
    }
}

function isCurrentMissionAtStep2(ch) {
    const s = readMissionStateObj(ch);
    if (ch === 1) return Boolean(s.roomsVerified);
    if (ch === 2) return Boolean(s.doorUnlocked && s.scheduleApproved);
    if (ch === 3) return Boolean(s.pipesCleared && s.cratesReceived);
    if (ch === 4) return Boolean(s.routeCleared && s.gateOpened);
    if (ch === 5) return Boolean(s.raidSurvived && s.radioUnlocked);
    if (ch === 6) return Boolean(s.stripsDeveloped && s.benchUnlocked);
    return false;
}

// Udfylder eller gennemfører præcis det aktive skridt på skærmen – så man ser løsningen udfolde sig visuelt!
function autoSolveActivePuzzleStep() {
    const ch = gameState.chapter;
    const role = gameState.role || 'thormod';
    if (ch < 1 || ch > 6) return;

    const key = MISSION_STATE_KEYS[ch];
    const s = readMissionStateObj(ch);
    const saveState = (patch) => {
        localStorage.setItem(key, JSON.stringify({ schema: 3, ...s, ...patch }));
    };
    const fillAndClick = (inputSel, val, btnSel, toastMsg) => {
        const inp = document.querySelector(inputSel);
        const btn = document.querySelector(btnSel);
        if (inp && btn) {
            inp.value = val;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            showNotice(`✓ ${toastMsg}`, 'success');
            setTimeout(() => btn.click(), 220);
            return true;
        }
        return false;
    };

    // --- MISSION 1 ---
    if (ch === 1) {
        if (role === 'thormod') {
            if (!s.roomsVerified) {
                const target = { r12: 'dencker', r15: null, r18: 'lind', r24: 'aasberg' };
                const alreadyReady = s.assignments &&
                    s.assignments.r12 === 'dencker' &&
                    !s.assignments.r15 &&
                    s.assignments.r18 === 'lind' &&
                    s.assignments.r24 === 'aasberg';
                if (!alreadyReady) {
                    saveState({ assignments: target, inspectedId: 'aasberg', inspectedRoomId: 'r24' });
                    render();
                    showNotice('✓ Værelser udfyldt (Dencker, Ole Lind, Aasberg) – tryk igen eller godkend!', 'success');
                } else {
                    saveState({ assignments: target, roomsVerified: true });
                    render();
                    showNotice('✓ Trin 1 godkendt – klar til forstanderens protokol!', 'success');
                }
            } else if (!s.registryStamped) {
                if (!fillAndClick('#m1-realname-input', 'HANS PETER JENSEN', '#btn-stamp-m1', 'Indsat: HANS PETER JENSEN')) {
                    saveState({ registryStamped: true });
                    render();
                }
            } else {
                showNotice('Mission 1 er allerede løst for Thormod – klik Næste Mission!', 'info');
            }
        } else {
            if (!s.keyLockOpened) {
                if (!fillAndClick('#m1-key-input', '54', '#btn-open-m1-key', 'Nøglesum 54 (12+18+24) drejet!')) {
                    saveState({ keyLockOpened: true });
                    render();
                }
            } else {
                showNotice('Mission 1 er allerede løst for Eisfeldt – klik Næste Mission!', 'info');
            }
        }
        return;
    }

    // --- MISSION 2 ---
    if (ch === 2) {
        const lang = gameState.lang || 'da';
        const doorWord = lang === 'en' ? 'SHIELD' : 'SKJOLD';
        if (role === 'thormod') {
            if (!s.doorUnlocked) {
                fillAndClick('#m2-door-input', doorWord, '#btn-unlock-jomsborg', `Dør låst op med »${doorWord}«`);
            } else if (!s.benchVerified) {
                const targetQ = ['nobel808', 'magnets', 'cap27', 'pencil_white'];
                const ready = Array.isArray(s.assemblyQueue) && s.assemblyQueue.length === 4 &&
                    targetQ.every((id, i) => s.assemblyQueue[i] === id);
                if (!ready) {
                    saveState({ assemblyQueue: targetQ });
                    render();
                    showNotice('✓ Ladning lagt på bænken (808 ➔ Stålbøjler ➔ No. 27 ➔ Hvid lakring) – tryk igen for at afprøve!', 'success');
                } else {
                    saveState({ assemblyQueue: targetQ, benchVerified: true });
                    render();
                    showNotice('✓ Aptering godkendt – kodenavn RADISERNE afsløret!', 'success');
                }
            } else {
                showNotice('Mission 2 er løst for Thormod – klik Næste Mission!', 'info');
            }
        } else {
            if (!s.scheduleApproved) {
                const targetSlots = MISSION_STEP2_PRESETS[2].slots;
                const ready = s.slots && Object.keys(targetSlots).every(k => s.slots[k] === targetSlots[k]);
                if (!ready) {
                    saveState({ activeTab: 1, slots: targetSlots });
                    render();
                    showNotice('✓ Alle 6 tider lagt i kursusskemaet – tryk igen for at godkende!', 'success');
                } else {
                    saveState({ activeTab: 1, slots: targetSlots, scheduleApproved: true });
                    render();
                    showNotice(`✓ Kursusplan godkendt – løsen ved døren: ${doorWord}`, 'success');
                }
            } else if ((s.activeTab || 1) !== 2) {
                saveState({ activeTab: 2 });
                render();
                showNotice('✓ Skiftet til fane 2 (Sabotageforskrifter)', 'info');
            } else if (!s.batchApproved) {
                fillAndClick('#m2-batch-input', 'RADISERNE', '#btn-approve-m2', 'Kodenavn RADISERNE godkendt!');
            } else {
                showNotice('Mission 2 er løst for Eisfeldt – klik Næste Mission!', 'info');
            }
        }
        return;
    }

    // --- MISSION 3 ---
    if (ch === 3) {
        if (role === 'thormod') {
            if (!s.cratesReceived) {
                fillAndClick('#m3-crate-input', 'STEN MK II', '#btn-receive-crates', 'Kassestempel STEN MK II modtaget!');
            } else if (!s.hatchOpen) {
                const steps = [
                    { id: 'B', act: 'push', txt: '1/4: Rigle B skubbet ind' },
                    { id: 'C', act: 'turn', txt: '2/4: Rigle C drejet fri' },
                    { id: 'A', act: 'lift', txt: '3/4: Rigle A løftet op' },
                    { id: 'D', act: 'push', txt: '4/4: Rigle D skubbet ind – gulvlemmen åbner!' }
                ];
                const idx = Array.isArray(s.unlockedOrder) ? s.unlockedOrder.length : 0;
                const nextStep = steps[idx] || steps[0];
                const latchBtn = document.querySelector(`.latch-action-btn[data-latch-id="${nextStep.id}"][data-latch-action="${nextStep.act}"]`);
                if (latchBtn) {
                    showNotice(`✓ ${nextStep.txt}`, 'success');
                    latchBtn.click();
                } else {
                    saveState({ unlockedOrder: ['B', 'C', 'A', 'D'], hatchOpen: true });
                    render();
                }
            } else {
                showNotice('Mission 3 er løst for Thormod – klik Næste Mission!', 'info');
            }
        } else {
            if (!s.pipesCleared) {
                const ready = Array.isArray(s.selectedPipes) && s.selectedPipes.length === 2 &&
                    s.selectedPipes.includes('p2') && s.selectedPipes.includes('p5');
                if (!ready) {
                    saveState({ selectedPipes: ['p2', 'p5'] });
                    render();
                    showNotice('✓ Brønddæksel II og V valgt – tryk igen for at hejse kasserne op!', 'success');
                } else {
                    saveState({ selectedPipes: ['p2', 'p5'], pipesCleared: true });
                    render();
                    showNotice('✓ Rør tømt – stempel STEN MK II afsløret!', 'success');
                }
            } else if (!s.chainVerified) {
                const targetChain = ['cross_spring', 'tie_rod', 'base_rod', 'hook_arm'];
                const ready = Array.isArray(s.chainQueue) && s.chainQueue.length === 4 &&
                    targetChain.every((id, i) => s.chainQueue[i] === id);
                if (!ready) {
                    saveState({ chainQueue: targetChain });
                    render();
                    showNotice('✓ Blåtrykskæde 1–4 lagt – tryk igen for at beregne frigørelsesgreb!', 'success');
                } else {
                    saveState({ chainQueue: targetChain, chainVerified: true });
                    render();
                    showNotice('✓ Blåtrykkets 4 grebspile er nu låst op!', 'success');
                }
            } else if (!s.depotConfirmed) {
                fillAndClick('#m3-farm-input', 'NØRREMARKSGÅRDEN', '#btn-confirm-m3', 'Reserve-depot NØRREMARKSGÅRDEN registreret!');
            } else {
                showNotice('Mission 3 er løst for Eisfeldt – klik Næste Mission!', 'info');
            }
        }
        return;
    }

    // --- MISSION 4 ---
    if (ch === 4) {
        if (role === 'thormod') {
            if (!s.gateOpened) {
                const lightsReady = s.breakerCut === 'b_farm' && s.lanternPost === 'l_back';
                if (!lightsReady) {
                    saveState({ breakerCut: 'b_farm', lanternPost: 'l_back' });
                    render();
                    setTimeout(() => {
                        const inp = document.querySelector('#m4-plate-input');
                        if (inp) inp.value = 'V 4192';
                    }, 40);
                    showNotice('✓ Gårdlygte slukket, grøn lygte sat ved Bagsporet & V 4192 klar – tryk igen for at lukke ind!', 'success');
                } else {
                    fillAndClick('#m4-plate-input', 'V 4192', '#btn-open-m4-gate', 'Ambulance V 4192 lukket ind!');
                }
            } else if (!s.schoolStowed) {
                const targetDepots = {
                    d_barn: 'alfa',
                    d_tools: null,
                    d_ski: null,
                    d_ross: 'beta',
                    d_sauna: null,
                    d_cabinet: 'gamma'
                };
                const cur = s.depotAssignments || {};
                const ready = cur.d_barn === 'alfa' && cur.d_ross === 'beta' && cur.d_cabinet === 'gamma' &&
                    !cur.d_tools && !cur.d_ski && !cur.d_sauna;
                if (!ready) {
                    saveState({ depotAssignments: targetDepots });
                    render();
                    showNotice('✓ Sending Alfa, Beta & Gamma fordelt i depoterne – tryk igen for at godkende!', 'success');
                } else {
                    saveState({ depotAssignments: targetDepots, schoolStowed: true });
                    render();
                    showNotice('✓ Hele lasten skjult – kontakt RASK NIELSEN afsløret!', 'success');
                }
            } else {
                showNotice('Mission 4 er løst for Thormod – klik Næste Mission!', 'info');
            }
        } else {
            if (!s.routeCleared) {
                const targetNodes = ['n1_north', 'n2_east', 'n3_back'];
                const ready = Array.isArray(s.chosenNodes) && targetNodes.every((id, i) => s.chosenNodes[i] === id);
                if (!ready) {
                    saveState({ chosenNodes: targetNodes });
                    render();
                    showNotice('✓ Rute indtegnet (Nørrebro ➔ Markvejen ➔ Bagsporet) – tryk igen for at køre!', 'success');
                } else {
                    saveState({ chosenNodes: targetNodes, routeCleared: true });
                    render();
                    showNotice('✓ Rute gennemkørt – nummerplade V 4192 afsløret!', 'success');
                }
            } else if (!s.driverSignedOff) {
                fillAndClick('#m4-receipt-input', 'RASK NIELSEN', '#btn-driver-signoff', 'Følgeseddel RASK NIELSEN bekræftet!');
            } else {
                showNotice('Mission 4 er løst for Eisfeldt – klik Næste Mission!', 'info');
            }
        }
        return;
    }

    // --- MISSION 5 ---
    if (ch === 5) {
        if (role === 'thormod') {
            if (!s.radioUnlocked) {
                if (s.decoyRoom !== 'locker') {
                    saveState({ decoyRoom: 'locker' });
                    render();
                    setTimeout(() => {
                        const inp = document.querySelector('#m5-cabinet-input');
                        if (inp) inp.value = 'HORSENSVEJ';
                    }, 40);
                    showNotice('✓ Omklædningsgangen valgt & HORSENSVEJ sat ind – tryk igen for at åbne radioskabet!', 'success');
                } else {
                    fillAndClick('#m5-cabinet-input', 'HORSENSVEJ', '#btn-unlock-cabinet', 'Radioskab åbnet med HORSENSVEJ!');
                }
            } else if (!s.signalSynced) {
                const tuned = s.band === 'SW' && s.freq === 440 && s.gain === 75;
                if (!tuned) {
                    saveState({ band: 'SW', freq: 440, gain: 75 });
                    render();
                    showNotice('✓ Radio indstillet på SW 41m • 440 kHz • 75 dB – tryk igen for at fange BBC London!', 'success');
                } else {
                    const lockBtn = document.querySelector('#btn-lock-m5-radio');
                    if (lockBtn) {
                        showNotice('✓ Frihedsbudskabet går igennem fra London!', 'success');
                        lockBtn.click();
                    } else {
                        saveState({ signalSynced: true });
                        render();
                    }
                }
            } else {
                showNotice('Mission 5 er løst for Thormod – klik Næste Mission!', 'info');
            }
        } else {
            if (!s.raidSurvived) {
                const rc = s.raidChoices || {};
                const ready = rc[1] === 'B' && rc[2] === 'C' && rc[3] === 'A';
                if (!ready) {
                    saveState({ raidChoices: { 1: 'B', 2: 'C', 3: 'A' } });
                    render();
                    showNotice('✓ Taktik sat (Lad dagbog ligge • Tal tysk • Tomhændet ad hoveddør) – tryk igen for at sende Dencker ud!', 'success');
                } else {
                    saveState({ raidChoices: { 1: 'B', 2: 'C', 3: 'A' }, raidSurvived: true });
                    render();
                    showNotice('✓ Dencker nåede Horsensvej – kodeord HORSENSVEJ afsløret!', 'success');
                }
            } else if (!s.liberationComplete) {
                const m5Ans = pick(missions[5]?.bbcGreetingReveal) || (missions[5]?.validLiberationWords && missions[5].validLiberationWords[0]) || '5. MAJ KL. 08:00';
                fillAndClick('#m5-lib-input', m5Ans, '#btn-confirm-m5', `Tidspunkt ${m5Ans} bekræftet!`);
            } else {
                showNotice('Mission 5 er løst for Eisfeldt – klik Næste Mission!', 'info');
            }
        }
        return;
    }

    // --- MISSION 6 ---
    if (ch === 6) {
        if (role === 'thormod') {
            if (!s.stripsDeveloped) {
                const targetTrays = ['tray_2', 'tray_4', 'tray_1'];
                const ready = s.selectedLamp === 'green' && Array.isArray(s.trayQueue) &&
                    s.trayQueue.length === 3 && targetTrays.every((id, i) => s.trayQueue[i] === id);
                if (!ready) {
                    saveState({ selectedLamp: 'green', trayQueue: targetTrays });
                    render();
                    showNotice('✓ Mørkegrøn pære & fremkalderbade (II ➔ IV ➔ I) klar – tryk igen for at fremkalde filmen!', 'success');
                } else {
                    saveState({ selectedLamp: 'green', trayQueue: targetTrays, stripsDeveloped: true });
                    render();
                    showNotice('✓ De 4 filmstumper er fremkaldt – arkivkode AGFA 28!', 'success');
                }
            } else if (!s.filmProjected) {
                const inp = document.querySelector('#m6-reel-order-input');
                if (inp && inp.value.trim() !== '7492') {
                    inp.value = '7492';
                    inp.dispatchEvent(new Event('input', { bubbles: true }));
                    showNotice('✓ Spolekoden 7492 er tastet ind – tryk igen (eller på knappen) for at afspille filmen!', 'success');
                } else {
                    const projBtn = document.querySelector('#btn-start-m6-proj');
                    if (projBtn) projBtn.click();
                }
            } else {
                const openFin = document.querySelector('#btn-open-finale-m6');
                if (openFin) openFin.click();
            }
        } else {
            if (!s.benchUnlocked) {
                fillAndClick('#m6-leader-input', 'AGFA 28', '#btn-unlock-bench', 'Klippebord låst op med AGFA 28!');
            } else if (!s.splicingDone) {
                const targetOrder = ['spool_7', 'spool_4', 'spool_9', 'spool_2'];
                const ready = Array.isArray(s.cutOrder) && s.cutOrder.length === 4 &&
                    targetOrder.every((id, i) => s.cutOrder[i] === id);
                if (!ready) {
                    saveState({ cutOrder: targetOrder });
                    render();
                    showNotice('✓ Filmstumper lagt i rækkefølge (#7 ➔ #4 ➔ #9 ➔ #2 = 7492) – tryk igen for at afspille filmen!', 'success');
                } else {
                    const lockBtn = document.querySelector('#btn-lock-m6-splice');
                    if (lockBtn) lockBtn.click();
                }
            } else {
                const openFin = document.querySelector('#btn-open-finale-m6');
                if (openFin) openFin.click();
            }
        }
    }
}

// Viser overblik med alle tips + løsninger til den aktuelle mission UDEN at påføre straftid
function toggleDevTipsPopover() {
    const existing = document.getElementById('vih-dev-tips-sheet');
    if (existing) {
        existing.remove();
        return;
    }

    const ch = gameState.chapter;
    const mission = missions[ch];
    if (!mission || ch < 1 || ch > 6) {
        showNotice('Gå ind på Mission 1–6 for at se tips og løsninger', 'info');
        return;
    }

    const helpList = pick(mission.helpSections) || [];
    const atStep2 = isCurrentMissionAtStep2(ch);
    const sheet = document.createElement('div');
    sheet.id = 'vih-dev-tips-sheet';
    sheet.className = 'vih-dev-tips-sheet fade-in';

    sheet.innerHTML = `
        <div class="dev-tips-head">
            <strong>💡 UDVIKLER-SNYDEARK • MISSION ${ch} (INGEN STRAFTID)</strong>
            <button type="button" class="dev-tips-close" id="btn-close-dev-tips">&times;</button>
        </div>
        <div class="dev-tips-body">
            ${helpList.map((sec, idx) => {
                const isCurrent = (idx === 0 && !atStep2) || (idx === 1 && atStep2);
                return `
                    <div class="dev-tip-card ${isCurrent ? 'is-current-step' : ''}">
                        <div class="dev-tip-title">
                            <span>${sec.title}</span>
                            ${isCurrent ? `<span class="dev-now-pill">AKTUELT TRIN</span>` : ''}
                        </div>
                        <p><strong>1. vink:</strong> ${sec.hint1}</p>
                        <p><strong>2. vink:</strong> ${sec.hint2}</p>
                        <p class="dev-tip-sol"><strong>✓ Løsning:</strong> ${sec.solution}</p>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    document.body.appendChild(sheet);
    sheet.querySelector('#btn-close-dev-tips').addEventListener('click', () => sheet.remove());
}

function renderDevToolbar() {
    const existing = document.getElementById('vih-dev-toolbar');
    if (!isDevMode()) {
        if (existing) existing.remove();
        document.getElementById('vih-dev-tips-sheet')?.remove();
        document.body.classList.remove('has-vih-devbar');
        return;
    }

    document.body.classList.add('has-vih-devbar');
    const collapsed = sessionStorage.getItem('vih_dev_collapsed') === '1';
    const ch = gameState.chapter;
    const isMission = ch >= 1 && ch <= 6;
    const atStep2 = isMission && isCurrentMissionAtStep2(ch);
    const activeRole = gameState.role || 'thormod';

    const bar = existing || document.createElement('aside');
    bar.id = 'vih-dev-toolbar';
    bar.className = `vih-dev-toolbar ${collapsed ? 'is-collapsed' : ''}`;
    bar.setAttribute('aria-label', 'Udviklerpanel');

    if (collapsed) {
        bar.innerHTML = `
            <button type="button" class="dev-pill-toggle" data-dev-act="expand" title="Åbn udviklerbar (Ctrl+Shift+D)">
                🛠️ Dev (${ch >= 1 && ch <= 6 ? `M${ch}` : ch === 7 ? 'Finale' : ch === 0 ? 'Intro' : 'Plakat'} • ${activeRole === 'eisfelt' ? 'Eisfeldt' : 'Thormod'})
            </button>
        `;
    } else {
        bar.innerHTML = `
            <div class="dev-bar-row">
                <span class="dev-bar-tag" title="Genvej: Ctrl+Shift+D">🛠️ DEV</span>
                <button type="button" class="dev-btn ${ch === -1 ? 'active' : ''}" data-dev-ch="-1">Plakat</button>
                <button type="button" class="dev-btn ${ch === 0 ? 'active' : ''}" data-dev-ch="0">Intro</button>
                ${[1, 2, 3, 4, 5, 6].map(n => `
                    <button type="button" class="dev-btn ${ch === n ? 'active' : ''}" data-dev-ch="${n}">M${n}</button>
                `).join('')}
                <button type="button" class="dev-btn dev-btn-gold ${ch === 7 ? 'active' : ''}" data-dev-ch="7">Finale</button>

                <span class="dev-sep"></span>

                <button type="button" class="dev-btn dev-btn-step ${isMission && !atStep2 ? 'active' : ''}" data-dev-step="1" ${isMission ? '' : 'disabled'} title="Nulstil denne mission til Trin 1">
                    Trin 1
                </button>
                <button type="button" class="dev-btn dev-btn-step ${isMission && atStep2 ? 'active' : ''}" data-dev-step="2" ${isMission ? '' : 'disabled'} title="Spring direkte til Trin 2 i denne mission">
                    ⚡ Trin 2
                </button>

                <span class="dev-sep"></span>

                <button type="button" class="dev-btn dev-btn-tips" data-dev-act="tips" ${isMission ? '' : 'disabled'} title="Se alle vink og løsninger til denne mission uden straftid">
                    💡 Tips
                </button>
                <button type="button" class="dev-btn dev-btn-solve" data-dev-act="solve" ${isMission ? '' : 'disabled'} title="Udfyld og løs næste skridt på skærmen automatisk">
                    ✓ Rigtigt svar
                </button>

                <span class="dev-sep"></span>

                <button type="button" class="dev-btn dev-btn-role ${activeRole === 'thormod' && gameState.role ? 'active' : ''}" data-dev-role="thormod">
                    👤 Thormod
                </button>
                <button type="button" class="dev-btn dev-btn-role ${activeRole === 'eisfelt' && gameState.role ? 'active' : ''}" data-dev-role="eisfelt">
                    🕵️ Eisfeldt
                </button>

                <span class="dev-sep"></span>

                <button type="button" class="dev-btn dev-btn-danger" data-dev-act="reset-all" title="Nulstil al gemt fremdrift og tid">
                    ↺ Nulstil
                </button>
                <button type="button" class="dev-btn dev-btn-muted" data-dev-act="collapse" title="Minimer bar">
                    –
                </button>
                <button type="button" class="dev-btn dev-btn-muted" data-dev-act="off" title="Slå udviklerbar helt fra (Ctrl+Shift+D)">
                    ✕
                </button>
            </div>
        `;
    }

    if (!existing) {
        document.body.appendChild(bar);
    }

    // Klik-handlinger på udviklerbaren
    bar.querySelectorAll('[data-dev-ch]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('vih-dev-tips-sheet')?.remove();
            const target = parseInt(btn.getAttribute('data-dev-ch'), 10);
            const ensureRole = target >= 1 ? (gameState.role || 'thormod') : gameState.role;
            const ensureTeam = ensureRole === 'eisfelt' ? 'Modstand' : (ensureRole === 'thormod' ? 'Skole' : null);
            window.scrollTo({ top: 0, behavior: 'auto' });
            updateState({
                chapter: target,
                role: ensureRole,
                team: ensureTeam,
                gameFinished: target === 7,
                timerRunning: target >= 1 && target <= 6
            });
        });
    });

    bar.querySelectorAll('[data-dev-role]').forEach(btn => {
        btn.addEventListener('click', () => {
            const r = btn.getAttribute('data-dev-role');
            const nextCh = gameState.chapter < 1 ? 1 : gameState.chapter;
            updateState({
                role: r,
                team: r === 'eisfelt' ? 'Modstand' : 'Skole',
                chapter: nextCh
            });
        });
    });

    bar.querySelectorAll('[data-dev-step]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('vih-dev-tips-sheet')?.remove();
            const stepNum = parseInt(btn.getAttribute('data-dev-step'), 10);
            const key = MISSION_STATE_KEYS[gameState.chapter];
            if (!key) return;
            if (stepNum === 1) {
                localStorage.removeItem(key);
            } else if (stepNum === 2 && MISSION_STEP2_PRESETS[gameState.chapter]) {
                localStorage.setItem(key, JSON.stringify(MISSION_STEP2_PRESETS[gameState.chapter]));
            }
            render();
        });
    });

    const actBtn = (sel, fn) => {
        const el = bar.querySelector(sel);
        if (el) el.addEventListener('click', fn);
    };

    actBtn('[data-dev-act="tips"]', toggleDevTipsPopover);
    actBtn('[data-dev-act="solve"]', autoSolveActivePuzzleStep);
    actBtn('[data-dev-act="expand"]', () => {
        sessionStorage.removeItem('vih_dev_collapsed');
        renderDevToolbar();
    });
    actBtn('[data-dev-act="collapse"]', () => {
        document.getElementById('vih-dev-tips-sheet')?.remove();
        sessionStorage.setItem('vih_dev_collapsed', '1');
        renderDevToolbar();
    });
    actBtn('[data-dev-act="off"]', () => {
        sessionStorage.removeItem('vih_dev_mode');
        sessionStorage.removeItem('vih_dev_collapsed');
        renderDevToolbar();
        showNotice('Udviklerbar skjult (tryk Ctrl+Shift+D eller tilføj ?dev=1 for at åbne igen)', 'info');
    });
    actBtn('[data-dev-act="reset-all"]', () => {
        document.getElementById('vih-dev-tips-sheet')?.remove();
        resetGameStorage(0);
        showNotice('Spillet og alle del-trin er nulstillet', 'info');
    });
}

// Tastaturgenvej: Ctrl+Shift+D (eller Cmd+Shift+D på Mac) tænder/slukker udviklerbaren når som helst
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        if (isDevMode()) {
            sessionStorage.removeItem('vih_dev_mode');
        } else {
            sessionStorage.setItem('vih_dev_mode', '1');
            sessionStorage.removeItem('vih_dev_collapsed');
        }
        renderDevToolbar();
    }
});

export function render() {
    const app = document.getElementById('app');
    if (!app) return;
    document.documentElement.lang = gameState.lang || 'da';
    saveTabIdentity(gameState);

    if (gameState.chapter === -1) {
        showPoster(app);
        renderDevToolbar();
        return;
    }

    if (gameState.chapter === 0) {
        showIntro(app);
        renderDevToolbar();
        return;
    }

    if (!gameState.role) {
        showRoleChooser(app);
        renderDevToolbar();
        return;
    }

    if (gameState.chapter >= 1 && gameState.chapter <= 6) {
        if (!gameState.gameFinished) {
            gameState.timerRunning = true;
            lastTickAt = Date.now();
            writeSharedStorageSafely({ timerRunning: true });
        }
        showMission(app, gameState.chapter, gameState.role);
        renderDevToolbar();
        return;
    }

    if (gameState.chapter === 7) {
        showFinale(app, gameState.role);
        renderDevToolbar();
        return;
    }

    resetGameStorage(0);
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        flushElapsedTime();
    } else {
        lastTickAt = Date.now();
    }
});

export function showNotice(message, type = 'error') {
    const existing = document.getElementById('game-notice-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'game-notice-toast';
    toast.className = `game-notice-toast ${type} fade-in`;
    toast.innerHTML = `
        <span class="notice-text">${message}</span>
        <button class="notice-close" aria-label="Close">&times;</button>
    `;

    document.body.appendChild(toast);

    const removeToast = () => toast.remove();
    toast.querySelector('.notice-close').addEventListener('click', removeToast);

    setTimeout(() => {
        if (toast.parentNode) removeToast();
    }, 5000);
}

export function renderLangSwitcher() {
    const current = gameState.lang || 'da';
    return `
        <div class="lang-switcher" role="group" aria-label="Language">
            <button type="button" class="lang-btn ${current === 'da' ? 'active' : ''}" data-lang-switch="da">🇩🇰 DA</button>
            <button type="button" class="lang-btn ${current === 'en' ? 'active' : ''}" data-lang-switch="en">🇬🇧 EN</button>
        </div>
    `;
}

export function bindLangSwitcher(container) {
    container.querySelectorAll('[data-lang-switch]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = btn.getAttribute('data-lang-switch');
            setLanguage(lang);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    render();
});

// Registrér PWA Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}
