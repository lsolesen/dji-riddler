// js/views/missions/mission-6.js
import { penalizeWrongGuess, stopGameTimer, updateState } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

const DEFAULT_M6_STATE = {
    schema: 3,
    selectedLamp: null,
    trayQueue: [],
    stripsDeveloped: false,
    benchUnlocked: false,
    cutOrder: [],
    splicingDone: false,
    filmProjected: false
};

function loadM6State() {
    try {
        const raw = JSON.parse(localStorage.getItem('vih_m6_v9_state') || 'null');
        if (!raw || raw.schema !== 3) {
            return JSON.parse(JSON.stringify(DEFAULT_M6_STATE));
        }
        return {
            ...JSON.parse(JSON.stringify(DEFAULT_M6_STATE)),
            ...raw,
            trayQueue: Array.isArray(raw.trayQueue) ? raw.trayQueue : [],
            cutOrder: Array.isArray(raw.cutOrder) ? raw.cutOrder : []
        };
    } catch {
        return JSON.parse(JSON.stringify(DEFAULT_M6_STATE));
    }
}

export function initMission6(container, char, missionData, onComplete) {
    let state = loadM6State();

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole'
                ? renderSchoolDarkroom(missionData, state)
                : renderResistanceEditor(missionData, state)}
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

// 16mm film-rude som SVG-fallback (vises kun hvis JPEG-filen ikke findes)
function render16mmFallbackSvg(sceneKind) {
    if (sceneKind === 'winter_woods') {
        return `
            <svg viewBox="0 0 240 132" class="film-frame-svg" aria-hidden="true">
                <rect width="240" height="132" fill="#2c3336"/>
                <rect y="84" width="240" height="48" fill="#cbd5e1"/>
                <line x1="38" y1="86" x2="26" y2="18" stroke="#1e2426" stroke-width="4.5"/>
                <line x1="202" y1="86" x2="216" y2="14" stroke="#1e2426" stroke-width="4.5"/>
                <ellipse cx="122" cy="96" rx="44" ry="12" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
                <rect x="108" y="54" width="28" height="24" rx="3" fill="#785536" stroke="#1e1b18" stroke-width="1.5"/>
                <line x1="122" y1="54" x2="122" y2="18" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="3,2"/>
            </svg>
        `;
    }
    if (sceneKind === 'april8_van') {
        return `
            <svg viewBox="0 0 240 132" class="film-frame-svg" aria-hidden="true">
                <rect width="240" height="132" fill="#181c20"/>
                <path d="M 12 92 L 12 36 L 95 36 L 95 66 L 148 66 L 148 92 Z" fill="#3b2f28" stroke="#0f1113" stroke-width="2"/>
                <rect x="120" y="64" width="96" height="36" rx="4" fill="#475569" stroke="#e2e8f0" stroke-width="1.5"/>
                <circle cx="144" cy="102" r="8" fill="#0f172a"/>
                <circle cx="192" cy="102" r="8" fill="#0f172a"/>
                <rect x="64" y="82" width="44" height="14" rx="2" fill="#926c43" stroke="#1e1b18" stroke-width="1.3"/>
            </svg>
        `;
    }
    if (sceneKind === 'may3_street') {
        return `
            <svg viewBox="0 0 240 132" class="film-frame-svg" aria-hidden="true">
                <rect width="240" height="132" fill="#46423b"/>
                <rect y="88" width="240" height="44" fill="#2d2a25"/>
                <path d="M 0 0 L 28 0 L 18 132 L 0 132 Z" fill="#8c8475" opacity="0.82"/>
                <path d="M 212 0 L 240 0 L 240 132 L 222 132 Z" fill="#8c8475" opacity="0.82"/>
                <circle cx="88" cy="54" r="7" fill="#d6c7b2"/>
                <rect x="81" y="62" width="14" height="26" rx="2" fill="#3f4e42"/>
                <circle cx="118" cy="52" r="7" fill="#d6c7b2"/>
                <rect x="111" y="60" width="14" height="28" rx="2" fill="#4b443a"/>
                <circle cx="148" cy="55" r="7" fill="#d6c7b2"/>
                <rect x="141" y="63" width="14" height="25" rx="2" fill="#35424d"/>
            </svg>
        `;
    }
    return `
        <svg viewBox="0 0 240 132" class="film-frame-svg" aria-hidden="true">
            <rect width="240" height="132" fill="#384856"/>
            <rect y="84" width="240" height="48" fill="#292d30"/>
            <path d="M 48 92 L 62 66 L 166 66 L 194 80 L 194 94 L 48 94 Z" fill="#6b7280" stroke="#111827" stroke-width="1.6"/>
            <circle cx="78" cy="96" r="10" fill="#111827" stroke="#cbd5e1" stroke-width="1.5"/>
            <circle cx="166" cy="96" r="10" fill="#111827" stroke="#cbd5e1" stroke-width="1.5"/>
            <line x1="176" y1="66" x2="176" y2="28" stroke="#f8fafc" stroke-width="2"/>
            <polygon points="176,28 214,37 176,46" fill="#dc2626"/>
        </svg>
    `;
}

// 16mm perforeret filmstump på Thormods skærm (viser JPEG-billedet fra ./images/film/)
function renderFilmStripCard(mission, strip) {
    const dir = (mission.filmStillsDir || './images/film').replace(/\/+$/, '');
    const imgSrc = `${dir}/${strip.jpgFile}`;

    return `
        <div class="strip-16mm-card">
            <div class="sprocket-row top">
                <span>▪</span><span>▪</span><span>▪</span><span>▪</span><span>▪</span><span>▪</span>
            </div>
            <div class="strip-16mm-inner">
                <div class="strip-16mm-meta">
                    <span class="strip-16mm-badge">${pick(strip.label)}</span>
                    <span class="strip-16mm-cue">16mm • #${strip.digit}</span>
                </div>
                <div class="film-still-media">
                    <img src="${imgSrc}"
                        alt="${pick(strip.label)}"
                        class="film-still-jpg"
                        onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';">
                    <div class="film-still-fallback" style="display: none;">
                        ${render16mmFallbackSvg(strip.sceneKind)}
                    </div>
                </div>
                <p class="strip-16mm-caption">${pick(strip.caption)}</p>
            </div>
            <div class="sprocket-row bottom">
                <span>▪</span><span>▪</span><span>▪</span><span>▪</span><span>▪</span><span>▪</span>
            </div>
        </div>
    `;
}

// ==================== THORMOD (SKOLE): MØRKEKAMMER + DE 4 FILMSTUMPER + FREMVISER ====================
function renderSchoolDarkroom(mission, state) {
    const lang = getLang();
    const lampThemeClass = state.selectedLamp ? `safelight-${state.selectedLamp}` : '';
    const availableTrays = mission.trays.filter(t => !state.trayQueue.includes(t.id));

    return `
        <div class="dossier-workstation darkroom-theme ${lampThemeClass}" style="padding: 12px; border-radius: 6px;">
            ${!state.stripsDeveloped ? `
                <div class="darkroom-clue-banner">🎞️ ${pick(mission.canisterLabel)}</div>

                <div class="chemical-station-box" style="margin-bottom: 0;">
                    <span class="station-title">💡 ${lang === 'da' ? '1. TÆND SIKKERHEDSLYS I MØRKEKAMMERET:' : '1. SWITCH ON DARKROOM SAFELIGHT:'}</span>
                    <div class="safelight-selector-row">
                        ${mission.lamps.map(l => `
                            <button type="button"
                                class="safelight-btn ${state.selectedLamp === l.id ? 'active' : ''}"
                                data-lamp-id="${l.id}">
                                ${pick(l.label)}
                            </button>
                        `).join('')}
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; margin: 13px 0 8px;">
                        <span class="station-title" style="margin: 0;">🧪 ${lang === 'da' ? '2. FREMKALDERBADE (RÆKKEFØLGE):' : '2. CHEMICAL BATHS (SEQUENCE):'}</span>
                        ${state.trayQueue.length > 0 ? `
                            <button type="button" id="btn-clear-trays" class="btn btn-sm btn-muted">${lang === 'da' ? 'Nulstil' : 'Reset'}</button>
                        ` : ''}
                    </div>

                    <div class="open-bench-tray darkroom-queue-tray">
                        ${state.trayQueue.length === 0
                            ? `<span style="color: #cbd5e1; font-size: 0.78rem;">${lang === 'da' ? 'Ingen kar i rækkefølgen endnu' : 'No baths queued yet'}</span>`
                            : state.trayQueue.map((tid, idx) => {
                                const tr = mission.trays.find(x => x.id === tid);
                                return `<span class="bench-step-chip"><strong>${idx + 1}.</strong> Kar ${tr.codeShort} • ${pick(tr.name)}</span>`;
                            }).join('')}
                    </div>

                    <div class="parts-tap-grid" style="margin-top: 10px;">
                        ${availableTrays.map(tr => `
                            <button type="button" class="part-tap-card darkroom-tray-btn" data-tray-id="${tr.id}">
                                <div class="part-tap-text">
                                    <strong>Kar ${tr.codeShort}: ${pick(tr.name)}</strong>
                                    <small>${pick(tr.roleHint)}</small>
                                </div>
                            </button>
                        `).join('')}
                    </div>

                    <div style="margin-top: 13px; text-align: right;">
                        <button type="button" id="btn-run-m6-bath" class="btn btn-primary" ${(state.selectedLamp && state.trayQueue.length > 0) ? '' : 'disabled'}>
                            ${lang === 'da' ? 'FREMKALD 16MM-RULLERNE ➔' : 'DEVELOP 16MM REELS ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip darkroom-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Rullerne er fremkaldt! Meld startstrimlens arkivkode til Eisfeldt: ${mission.leaderUnlockCode}`
                        : `Reels developed! Give leader code to Eisfeldt: ${mission.leaderUnlockCode}`}</span>
                </div>

                ${!state.filmProjected ? `
                    <div class="film-strips-viewer visible fade-in" style="margin-top: 12px; margin-bottom: 0;">
                        <h4>🎞️ ${lang === 'da' ? 'DE 4 FREMKALDTE 16MM-FILMSTUMPER (BESKRIV DEM FOR EISFELDT)' : 'THE 4 DEVELOPED 16MM FILM STRIPS (DESCRIBE THEM TO EISFELDT)'}</h4>
                        <div class="strips-16mm-grid">
                            ${mission.strips.map(s => renderFilmStripCard(mission, s)).join('')}
                        </div>

                        <div class="projector-sync-box" style="margin-top: 14px;">
                            <p class="small-instrux" style="color: #fecaca; margin-bottom: 6px;">${lang === 'da'
                                ? 'Indtast den 4-cifrede rækkefølge fra Eisfeldts færdige klippebord:'
                                : 'Enter the 4-digit sequence from Eisfeldt and his finished splicing bench:'}</p>
                            <div class="safe-keypad">
                                <input type="text" inputmode="numeric" pattern="[0-9]*" id="m6-reel-order-input" maxlength="4" placeholder="0000" class="safe-input">
                                <button type="button" id="btn-start-m6-proj" class="btn btn-primary">
                                    ${lang === 'da' ? 'STOP TIDEN & AFSPIL FILMEN 📽️' : 'STOP CLOCK & PLAY FILM 📽️'}
                                </button>
                            </div>
                        </div>
                    </div>
                ` : `
                    <div class="resolution-box unlocked fade-in" style="margin-top: 12px;">
                        <div class="clue-content text-center">
                            <h4>✓ ${lang === 'da' ? '16MM-FREMVISEREN ER KLAR!' : '16MM PROJECTOR READY!'}</h4>
                            <button type="button" id="btn-open-finale-m6" class="btn btn-primary btn-large" style="margin-top: 8px;">
                                ${lang === 'da' ? 'AFSPIL »FLÆSKESTEGEN« 📽️' : 'PLAY "FLÆSKESTEGEN" 📽️'}
                            </button>
                        </div>
                    </div>
                `}
            `}
        </div>
    `;
}

// ==================== EISFELDT (MODSTAND): AGFA-TAVLE + DREJEBOG & KLIPPEBORD ====================
function renderResistanceEditor(mission, state) {
    const lang = getLang();

    return `
        <div class="dossier-workstation">
            ${!state.benchUnlocked ? `
                <div class="m6-agfa-board">
                    <div class="m6-agfa-board-head">
                        <span>🧪 ${lang === 'da' ? 'AGFA MØRKEKAMMER-TAVLE (GUIDE THORMOD I MØRKET)' : 'AGFA DARKROOM BOARD (GUIDE THORMOD IN THE DARKROOM)'}</span>
                    </div>
                    <div class="m6-agfa-cards">
                        ${mission.agfaWallChart.map(row => `
                            <div class="m6-agfa-card ${row.badge === 'FARE' ? 'is-hazard' : ''}">
                                <span class="m6-agfa-badge">${row.badge}</span>
                                <strong>${pick(row.title)}</strong>
                                <small>${pick(row.rule)}</small>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="phase-card" style="margin-top: 14px;">
                    <div class="phase-title-bar">
                        <strong>✂️ ${lang === 'da' ? 'LÅS KLIPPEBORDET OP' : 'UNLOCK SPLICING BENCH'}</strong>
                    </div>
                    <p class="small-instrux" style="margin: 0 0 8px;">${lang === 'da'
                        ? 'Indtast arkivkoden fra startstrimlen, når Thormod har fremkaldt rullerne:'
                        : 'Enter the leader archive code once Thormod finishes developing the reels:'}</p>
                    <div class="stamp-input-group">
                        <input type="text" id="m6-leader-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'ARKIVKODE FRA STARTSTRIMLEN...' : 'LEADER ARCHIVE CODE...'}">
                        <button type="button" id="btn-unlock-bench" class="btn btn-primary">${lang === 'da' ? 'ÅBN KLIPPEBORD' : 'OPEN BENCH'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da' ? 'Startstrimmel godkendt (Agfa 28) — klippebordet er klar!' : 'Leader verified (Agfa 28) — splicing bench ready!'}</span>
                </div>

                ${!state.splicingDone ? `
                    <div class="editing-console-wrapper fade-in" style="margin-top: 12px;">
                        <div class="logbook-timeline">
                            <h4>📅 ${lang === 'da' ? 'DREJEBOG TIL FRIHEDSFONDENS FILM (AKT 1–4):' : 'STORYBOARD FOR THE FREEDOM FUND FILM (ACTS 1–4):'}</h4>
                            <div class="m6-timeline-strip">
                                ${mission.timelineActs.map(t => `
                                    <div class="m6-era-pill">
                                        <span class="era-num">AKT ${t.act}</span>
                                        <strong>${pick(t.era)}</strong>
                                        <small>${pick(t.cue)}</small>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="splicing-bench" style="margin-top: 14px;">
                            <h4>✂️ ${lang === 'da' ? 'KLIP DE 4 SPOLER SAMMEN (SPØRG THORMOD HVAD BILLEDERNE VISER):' : 'SPLICE THE 4 SPOOLS (ASK THORMOD WHAT EACH FILM STRIP SHOWS):'}</h4>
                            <div class="splicing-buttons-grid">
                                ${mission.strips.map(s => {
                                    const idx = state.cutOrder.indexOf(s.id);
                                    const chosen = idx !== -1;
                                    return `
                                        <button type="button" class="btn btn-splice ${chosen ? 'spliced' : ''}" data-strip-id="${s.id}">
                                            <strong>🎞️ ${pick(s.label)}</strong>
                                            ${chosen
                                                ? `<span class="splice-tag">Akt ${idx + 1}</span>`
                                                : `<small>+ ${lang === 'da' ? 'Klip ind som næste akt' : 'Splice as next act'}</small>`}
                                        </button>
                                    `;
                                }).join('')}
                            </div>

                            <div class="splicing-action-bar" style="margin-top: 12px;">
                                <button type="button" id="btn-reset-m6-splice" class="btn btn-sm btn-muted" ${state.cutOrder.length === 0 ? 'disabled' : ''}>
                                    ${lang === 'da' ? 'Nulstil klip' : 'Reset'}
                                </button>
                                <button type="button" id="btn-lock-m6-splice" class="btn btn-primary" ${state.cutOrder.length === 4 ? '' : 'disabled'}>
                                    ${lang === 'da' ? 'STOP TIDEN & AFSPIL FILMEN 📽️' : 'STOP CLOCK & PLAY FILM 📽️'}
                                </button>
                            </div>
                        </div>
                    </div>
                ` : `
                    <div class="resolution-box unlocked fade-in" style="margin-top: 12px;">
                        <div class="clue-content">
                            <h4>✓ ${lang === 'da' ? 'DOKUMENTAREN ER FÆRDIGKLIPPET!' : 'DOCUMENTARY SPLICED!'}</h4>
                            <p>${lang === 'da' ? 'Giv denne 4-cifrede spolekode til Thormods 16mm-fremviser:' : 'Give this 4-digit spool code to Thormod for the 16mm projector:'}</p>
                            <div class="secret-box text-center">
                                <strong class="big-code">${mission.expectedProjectorCode}</strong>
                            </div>
                            <div style="text-align: center; margin-top: 10px;">
                                <button type="button" id="btn-open-finale-m6" class="btn btn-primary btn-large">
                                    ${lang === 'da' ? 'AFSPIL »FLÆSKESTEGEN« 📽️' : 'PLAY "FLÆSKESTEGEN" 📽️'}
                                </button>
                            </div>
                        </div>
                    </div>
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
                localStorage.setItem('vih_m6_v9_state', JSON.stringify(state));
                stopGameTimer();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                updateState({ chapter: 7 });
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert 4-cifret spolekode i fremviseren."
                    : "Incorrect 4-digit spool code in projector.");
            }
        });
    }

    const openFinBtn = container.querySelector('#btn-open-finale-m6');
    if (openFinBtn) {
        openFinBtn.addEventListener('click', () => {
            stopGameTimer();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            updateState({ chapter: 7 });
        });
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
                localStorage.setItem('vih_m6_v9_state', JSON.stringify(state));
                stopGameTimer();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                updateState({ chapter: 7 });
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Klipperækkefølgen stemmer ikke med tidslinjen fra vinteren 1944 til efter befrielsen."
                    : "Strip order does not match the timeline from winter 1944 to post-liberation.");
                state.cutOrder = [];
                saveAndRefresh();
            }
        });
    }

    const openFinBtn = container.querySelector('#btn-open-finale-m6');
    if (openFinBtn) {
        openFinBtn.addEventListener('click', () => {
            stopGameTimer();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            updateState({ chapter: 7 });
        });
    }
}
