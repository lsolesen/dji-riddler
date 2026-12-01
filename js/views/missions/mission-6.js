// js/views/missions/mission-6.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission6(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m6_v9_state') || JSON.stringify({
        selectedLamp: null,
        trayQueue: [],
        stripsDeveloped: false,
        benchUnlocked: false,
        cutOrder: [],
        splicingDone: false,
        filmProjected: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolDarkroom(missionData, state) : renderResistanceEditor(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM6(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM6(container, char, missionData, state, onComplete);
    }
}

function renderEpilogue(mission) {
    const lang = getLang();
    return `
        <div class="epilogue-theatre-card fade-in" style="margin-top: 14px;">
            <div class="film-flicker-header">
                <span class="projector-indicator">● ${lang === 'da'
                    ? '16MM FREMVISER KØRER: »FLÆSKESTEGEN« (2.800 METER FILM FOR FRIHEDSFONDEN)'
                    : '16MM PROJECTOR RUNNING: "FLÆSKESTEGEN" (2,800 METERS FOR THE FREEDOM FUND)'}</span>
            </div>
            <div class="epilogue-body">
                <h3>${lang === 'da' ? 'DEN JYSKE IDRÆTSSKOLES MODSTANDSFOLK' : 'THE RESISTANCE HEROES OF DEN JYSKE IDRÆTSSKOLE'}</h3>
                <p>${lang === 'da'
                    ? 'Lyset fra projektoren flimrer i mørket: 2 timers uvurderlige dokumentaroptagelser ruller over lærredet – filmet af Svend Aage Thomsen med revolveren klar i lommen og kameraet pakket ind i gråt papir som en flæskesteg.'
                    : 'Projector light flickers in the dark: 2 hours of priceless historical footage roll across the screen — filmed by Svend Aage Thomsen with a revolver in his pocket and his camera disguised in grey butcher paper.'}</p>

                <div class="hero-roster">
                    ${mission.heroes.map(h => `
                        <div class="hero-card">
                            <strong>${h.name}</strong>
                            <small>${pick(h.bio)}</small>
                        </div>
                    `).join('')}
                </div>

                <div class="final-words">
                    <em>${lang === 'da'
                        ? '»Vi fik derved Lov til at vise, at den danske Ungdom ikke havde sovet under Besættelsen.« – Thormod Petersen, Årsskrift 1945'
                        : '"We were thus allowed to show that Danish youth had not slept through the Occupation." — Thormod Petersen, Yearbook 1945'}</em>
                </div>
            </div>
        </div>
    `;
}

function renderSchoolDarkroom(mission, state) {
    const lang = getLang();
    const lampThemeClass = state.selectedLamp ? `safelight-${state.selectedLamp}` : '';
    const availableTrays = mission.trays.filter(t => !state.trayQueue.includes(t.id));

    return `
        <div class="dossier-workstation darkroom-theme ${lampThemeClass}" style="padding: 12px; border-radius: 6px;">
            ${!state.stripsDeveloped ? `
                <div class="darkroom-clue-banner">🎞️ ${pick(mission.canisterLabel)}</div>

                <div class="chemical-station-box" style="margin-bottom: 0;">
                    <span class="station-title">💡 ${lang === 'da' ? '1. TÆND SIKKERHEDSLYS I LOFTET:' : '1. SWITCH ON CEILING SAFELIGHT:'}</span>
                    <div class="safelight-selector-row">
                        ${mission.lamps.map(l => `
                            <button type="button" class="safelight-btn ${state.selectedLamp === l.id ? 'active' : ''}" data-lamp-id="${l.id}">
                                ${pick(l.label)}
                            </button>
                        `).join('')}
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; margin: 14px 0 8px;">
                        <span class="station-title" style="margin: 0;">🧪 ${lang === 'da' ? '2. FREMKALDERBADE:' : '2. CHEMICAL BATHS:'}</span>
                        ${state.trayQueue.length > 0 ? `
                            <button type="button" id="btn-clear-trays" class="btn btn-sm btn-muted">${lang === 'da' ? 'Nulstil kar' : 'Reset baths'}</button>
                        ` : ''}
                    </div>

                    <div class="open-bench-tray darkroom-queue-tray">
                        ${state.trayQueue.length === 0
                            ? `<span style="color: #fca5a5; font-size: 0.82rem;">${lang === 'da' ? 'Ingen bade valgt endnu' : 'No baths selected yet'}</span>`
                            : state.trayQueue.map((tid, idx) => {
                                const tr = mission.trays.find(x => x.id === tid);
                                return `<span class="bench-step-chip"><strong>${idx + 1}.</strong> ${pick(tr.tag)}</span>`;
                            }).join('')}
                    </div>

                    <div class="parts-tap-grid" style="margin-top: 10px;">
                        ${availableTrays.map(tr => `
                            <button type="button" class="part-tap-card darkroom-tray-btn" data-tray-id="${tr.id}">
                                <div class="part-tap-text">
                                    <strong>${pick(tr.tag)}</strong>
                                    <small>${pick(tr.desc)}</small>
                                </div>
                            </button>
                        `).join('')}
                    </div>

                    <div style="margin-top: 14px; text-align: right;">
                        <button type="button" id="btn-run-m6-bath" class="btn btn-primary" ${(state.selectedLamp && state.trayQueue.length > 0) ? '' : 'disabled'}>
                            ${lang === 'da' ? 'KØR FILMEN GENNEM BADENE ➔' : 'PROCESS FILM REELS ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip darkroom-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `2.800 m film fremkaldt! Startstrimlens arkivkode til Eisfeldts klippebord: ${mission.leaderUnlockCode}`
                        : `2,800m developed! Leader code for Eisfeldt's splicing bench: ${mission.leaderUnlockCode}`}</span>
                </div>

                ${!state.filmProjected ? `
                    <div class="film-strips-viewer visible fade-in" style="margin-top: 12px; margin-bottom: 0;">
                        <h4>🎞️ ${lang === 'da' ? 'DE 4 NYFREMKALDTE 16MM-SPOLER' : 'THE 4 DEVELOPED 16MM SPOOLS'}</h4>
                        <div class="strips-grid">
                            ${mission.strips.map(s => `
                                <div class="strip-item-card">
                                    <div class="strip-header">
                                        <span class="strip-tag">${pick(s.label)}</span>
                                        <span class="sprocket-holes">▪ ▪ ▪ ▪</span>
                                    </div>
                                    <p class="strip-visual-desc">»${pick(s.visual)}«</p>
                                </div>
                            `).join('')}
                        </div>

                        <div class="projector-sync-box" style="margin-top: 14px;">
                            <p class="small-instrux" style="color: #fecaca; margin-bottom: 6px;">${lang === 'da'
                                ? 'Indtast den 4-cifrede spolekode fra Eisfeldts færdige sammenklipning:'
                                : 'Enter the 4-digit spool sequence from Eisfeldt\'s finished splice:'}</p>
                            <div class="safe-keypad">
                                <input type="text" inputmode="numeric" pattern="[0-9]*" id="m6-reel-order-input" maxlength="4" placeholder="0000" class="safe-input">
                                <button type="button" id="btn-start-m6-proj" class="btn btn-primary">
                                    ${lang === 'da' ? 'START FREMVISER 📽️' : 'START PROJECTOR 📽️'}
                                </button>
                            </div>
                        </div>
                    </div>
                ` : renderEpilogue(mission)}
            `}
        </div>
    `;
}

function renderResistanceEditor(mission, state) {
    const lang = getLang();

    return `
        <div class="dossier-workstation">
            ${!state.benchUnlocked ? `
                <div class="manual-rules-list">
                    <span class="calc-box-title">🧪 ${lang === 'da' ? 'AGFA MØRKEKAMMER-FORSKRIFT:' : 'AGFA DARKROOM INSTRUCTIONS:'}</span>
                    ${mission.darkroomManual.map(r => `
                        <div class="manual-rule-card">
                            <div class="rule-title">${pick(r.title)}</div>
                            <p class="rule-text">${pick(r.text)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="phase-card" style="margin-top: 14px;">
                    <div class="phase-title-bar">
                        <strong>✂️ ${lang === 'da' ? 'LÅS KLIPPEBORDET OP' : 'UNLOCK SPLICING BENCH'}</strong>
                    </div>
                    <div class="stamp-input-group">
                        <input type="text" id="m6-leader-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'ARKIVKODE FRA STARTSTRIMLEN...' : 'LEADER ARCHIVE CODE...'}">
                        <button type="button" id="btn-unlock-bench" class="btn btn-primary">${lang === 'da' ? 'ÅBN KLIPPEBORD' : 'OPEN BENCH'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da' ? 'Råfilmen (Agfa 28) er lagt på klippebordet' : 'Developed reels (Agfa 28) mounted on splicing bench'}</span>
                </div>

                ${!state.splicingDone ? `
                    <div class="editing-console-wrapper fade-in" style="margin-top: 12px;">
                        <div class="logbook-timeline">
                            <h4>📅 ${lang === 'da' ? 'DREJEBOG TIL FRIHEDSFONDENS FILM:' : 'STORYBOARD FOR THE FREEDOM FUND FILM:'}</h4>
                            <div class="log-entries-list">
                                ${mission.logbook.map(e => `
                                    <div class="log-entry-item">
                                        <span class="entry-stage">${pick(e.stage)}</span>
                                        <strong class="entry-title">${pick(e.title)}</strong>
                                        <small class="entry-desc">${pick(e.desc)}</small>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="splicing-bench" style="margin-top: 14px;">
                            <h4>${lang === 'da' ? 'KLIP DE 4 SPOLER SAMMEN:' : 'SPLICE THE 4 SPOOLS:'}</h4>
                            <div class="splicing-buttons-grid">
                                ${mission.strips.map(s => {
                                    const idx = state.cutOrder.indexOf(s.id);
                                    const chosen = idx !== -1;
                                    return `
                                        <button type="button" class="btn btn-splice ${chosen ? 'spliced' : ''}" data-strip-id="${s.id}">
                                            <strong>${pick(s.label)}</strong>
                                            ${chosen ? `<span class="splice-tag">Akt ${idx + 1}</span>` : `<small>+ ${lang === 'da' ? 'Klip ind' : 'Splice'}</small>`}
                                        </button>
                                    `;
                                }).join('')}
                            </div>

                            <div class="splicing-action-bar" style="margin-top: 12px;">
                                <button type="button" id="btn-reset-m6-splice" class="btn btn-sm btn-muted" ${state.cutOrder.length === 0 ? 'disabled' : ''}>
                                    ${lang === 'da' ? 'Nulstil klip' : 'Reset'}
                                </button>
                                <button type="button" id="btn-lock-m6-splice" class="btn btn-primary" ${state.cutOrder.length === 4 ? '' : 'disabled'}>
                                    ${lang === 'da' ? 'SAMMENKLIP FILM 📽️' : 'SPLICE FILM 📽️'}
                                </button>
                            </div>
                        </div>
                    </div>
                ` : `
                    <div class="resolution-box unlocked fade-in" style="margin-top: 12px;">
                        <div class="clue-content">
                            <h4>✓ ${lang === 'da' ? 'DOKUMENTAREN ER FÆRDIGKLIPPET!' : 'DOCUMENTARY SPLICED!'}</h4>
                            <p>${lang === 'da' ? 'Spole-rækkefølge til Thormods 16mm-fremviser:' : 'Spool sequence code for Thormod\'s 16mm projector:'}</p>
                            <div class="secret-box text-center">
                                <strong class="big-code">${mission.expectedProjectorCode}</strong>
                            </div>
                        </div>
                    </div>
                    ${renderEpilogue(mission)}
                `}
            `}
        </div>
    `;
}

function setupSchoolM6(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m6_v9_state', JSON.stringify(state));
        initMission6(container, char, mission, onComplete);
    };

    container.querySelectorAll('.safelight-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.selectedLamp = btn.getAttribute('data-lamp-id');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('.darkroom-tray-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tid = btn.getAttribute('data-tray-id');
            if (!state.trayQueue.includes(tid)) {
                state.trayQueue.push(tid);
                saveAndRefresh();
            }
        });
    });

    const clearTrays = container.querySelector('#btn-clear-trays');
    if (clearTrays) {
        clearTrays.addEventListener('click', () => {
            state.trayQueue = [];
            saveAndRefresh();
        });
    }

    const runBtn = container.querySelector('#btn-run-m6-bath');
    if (runBtn) {
        runBtn.addEventListener('click', () => {
            const lampOk = state.selectedLamp === mission.correctLamp;
            const traysOk = state.trayQueue.length === mission.correctTraySequence.length &&
                state.trayQueue.every((id, idx) => id === mission.correctTraySequence[idx]);

            if (lampOk && traysOk) {
                state.stripsDeveloped = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FILMEN TOG SKADE! Enten slørede loftlyset den pankromatiske film, eller også var kemikaliernes rækkefølge forkert! Karrene nulstilles."
                    : "FILM FOGGED OR RUINED! Wrong safelight filter or wrong chemical bath order! Resetting baths.");
                state.trayQueue = [];
                saveAndRefresh();
            }
        });
    }

    const projBtn = container.querySelector('#btn-start-m6-proj');
    if (projBtn) {
        projBtn.addEventListener('click', () => {
            const raw = (container.querySelector('#m6-reel-order-input').value || '').trim();
            if (raw === mission.expectedProjectorCode) {
                state.filmProjected = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert 4-cifret spolekode i fremviseren."
                    : "Incorrect 4-digit spool code in projector.");
            }
        });
    }

    if (state.filmProjected) {
        onComplete();
    }
}

function setupResistanceM6(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m6_v9_state', JSON.stringify(state));
        initMission6(container, char, mission, onComplete);
    };

    const unlockBenchBtn = container.querySelector('#btn-unlock-bench');
    if (unlockBenchBtn) {
        unlockBenchBtn.addEventListener('click', () => {
            const val = container.querySelector('#m6-leader-input').value;
            if (matchesCode(val, mission.validLeaderCodes)) {
                state.benchUnlocked = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Ukendt arkivkode – fremkald rullerne i mørkekammeret først."
                    : "Unknown leader code — develop the reels in the darkroom first.");
            }
        });
    }

    container.querySelectorAll('.btn-splice').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-strip-id');
            if (!state.cutOrder.includes(id) && state.cutOrder.length < 4) {
                state.cutOrder.push(id);
                saveAndRefresh();
            }
        });
    });

    const resetBtn = container.querySelector('#btn-reset-m6-splice');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            state.cutOrder = [];
            saveAndRefresh();
        });
    }

    const lockBtn = container.querySelector('#btn-lock-m6-splice');
    if (lockBtn) {
        lockBtn.addEventListener('click', () => {
            const ok = state.cutOrder.length === 4 && state.cutOrder.every((id, i) => id === mission.correctFilmOrder[i]);
            if (ok) {
                state.splicingDone = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Klipperækkefølgen stemmer ikke med drejebogens forløb."
                    : "Spool sequence does not match the storyboard timeline.");
                state.cutOrder = [];
                saveAndRefresh();
            }
        });
    }

    if (state.splicingDone) {
        onComplete();
    }
}
