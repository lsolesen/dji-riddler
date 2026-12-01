// js/views/missions/mission-2.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

const DEFAULT_M2_STATE = {
    schema: 3,
    doorUnlocked: false,
    slots: {
        mon_am: null,
        mon_pm: null,
        mon_eve: null,
        tue_am: null,
        tue_pm: null,
        tue_eve: null
    },
    selectedCardId: "pedersen_attack",
    scheduleApproved: false,
    assemblyQueue: [],
    benchVerified: false,
    activeTab: 1,
    batchApproved: false
};

function loadM2State() {
    try {
        const raw = JSON.parse(localStorage.getItem('vih_m2_v12_state') || 'null');
        if (!raw || raw.schema !== 3) {
            return JSON.parse(JSON.stringify(DEFAULT_M2_STATE));
        }
        return {
            ...JSON.parse(JSON.stringify(DEFAULT_M2_STATE)),
            ...raw,
            slots: { ...DEFAULT_M2_STATE.slots, ...(raw.slots || {}) }
        };
    } catch {
        return JSON.parse(JSON.stringify(DEFAULT_M2_STATE));
    }
}

export function initMission2(container, char, missionData, onComplete) {
    let state = loadM2State();

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole'
                ? renderSchoolCourseAndBench(missionData, state)
                : renderResistanceScheduleAndSOE(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM2(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM2(container, char, missionData, state, onComplete);
    }
}

function isBombCorrect(mission, queue) {
    if (queue.length !== mission.correctAssembly.length) return false;
    return queue.every((id, i) => id === mission.correctAssembly[i]);
}

function renderWeatherIconSvg(kind) {
    if (kind === 'sun') {
        return `
            <svg viewBox="0 0 48 36" class="forecast-icon-svg" aria-hidden="true">
                <circle cx="24" cy="18" r="8.5" fill="#f59e0b" stroke="#fde68a" stroke-width="1.4"/>
                <g stroke="#fbbf24" stroke-width="1.7" stroke-linecap="round">
                    <line x1="24" y1="4" x2="24" y2="7.5"/>
                    <line x1="24" y1="28.5" x2="24" y2="32"/>
                    <line x1="10" y1="18" x2="13.5" y2="18"/>
                    <line x1="34.5" y1="18" x2="38" y2="18"/>
                    <line x1="14" y1="8" x2="16.8" y2="10.8"/>
                    <line x1="31.2" y1="25.2" x2="34" y2="28"/>
                    <line x1="34" y1="8" x2="31.2" y2="10.8"/>
                    <line x1="16.8" y1="25.2" x2="14" y2="28"/>
                </g>
            </svg>
        `;
    }
    if (kind === 'sun_cloud') {
        return `
            <svg viewBox="0 0 48 36" class="forecast-icon-svg" aria-hidden="true">
                <circle cx="17" cy="13" r="6.8" fill="#f59e0b"/>
                <path d="M 14 27 Q 14 20 21 20 Q 24 15 30 15 Q 37 15 38 21 Q 43 22 43 27 Q 43 31 38 31 L 18 31 Q 14 31 14 27 Z"
                    fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
            </svg>
        `;
    }
    if (kind === 'night_clear') {
        return `
            <svg viewBox="0 0 48 36" class="forecast-icon-svg" aria-hidden="true">
                <path d="M 27 8 A 10 10 0 1 0 35 24 A 8 8 0 1 1 27 8 Z" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/>
                <circle cx="15" cy="12" r="1.2" fill="#e2e8f0"/>
                <circle cx="36" cy="11" r="1" fill="#e2e8f0"/>
            </svg>
        `;
    }
    if (kind === 'cloud') {
        return `
            <svg viewBox="0 0 48 36" class="forecast-icon-svg" aria-hidden="true">
                <path d="M 10 25 Q 10 17 18 17 Q 21 11 28 11 Q 36 11 37 18 Q 42 19 42 25 Q 42 29 37 29 L 14 29 Q 10 29 10 25 Z"
                    fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
            </svg>
        `;
    }
    return `
        <svg viewBox="0 0 48 36" class="forecast-icon-svg" aria-hidden="true">
            <path d="M 10 18 Q 10 11 18 11 Q 21 6 28 6 Q 36 6 37 12 Q 42 13 42 18 Q 42 22 37 22 L 14 22 Q 10 22 10 18 Z"
                fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.1"/>
            <g stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round">
                <line x1="17" y1="25" x2="14.5" y2="31.5"/>
                <line x1="24" y1="25" x2="21.5" y2="31.5"/>
                <line x1="31" y1="25" x2="28.5" y2="31.5"/>
            </g>
        </svg>
    `;
}

function renderWeatherForecastStrip(mission) {
    const lang = getLang();
    return `
        <div class="forecast-board">
            <div class="forecast-board-header">
                <span>⛅ ${lang === 'da' ? 'VEJRMELDING • MANDAG & TIRSDAG' : 'WEATHER REPORT • MONDAY & TUESDAY'}</span>
            </div>
            <div class="forecast-cards-grid-6">
                ${mission.weatherForecast.map(item => `
                    <div class="forecast-mini-card">
                        <div class="forecast-time">${pick(item.timeLabel)}</div>
                        <div class="forecast-icon-wrap">${renderWeatherIconSvg(item.weatherKind)}</div>
                        <div class="forecast-temp">${item.tempText}</div>
                        <div class="forecast-precip">${item.precipText}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderStaffAvailabilityBoard(mission) {
    const lang = getLang();
    return `
        <div class="staff-availability-card">
            <div class="box-sub-header" style="margin-bottom: 6px;">
                <span>📋 ${lang === 'da' ? 'KONTORETS UNDERVISER- & BANEOVERSIGT:' : 'OFFICE INSTRUCTOR & PITCH NOTES:'}</span>
            </div>
            <div class="staff-rule-banner">
                ${pick(mission.facilityRule)}
            </div>
            <div class="staff-avail-list">
                ${mission.staffAvailability.map(s => `
                    <div class="staff-avail-row">
                        <span class="staff-avail-who">
                            <strong>${s.name}</strong>
                            <small>(${pick(s.role)})</small>
                        </span>
                        <span class="staff-avail-when">${pick(s.when)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderSchoolCourseAndBench(mission, state) {
    const lang = getLang();
    const availableParts = mission.components.filter(c => !state.assemblyQueue.includes(c.id));

    return `
        <div class="dossier-workstation">
            ${renderWeatherForecastStrip(mission)}

            ${!state.doorUnlocked ? `
                ${renderStaffAvailabilityBoard(mission)}

                <div class="phase-card" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>🚪 ${lang === 'da' ? 'JOMSBORGS YDERDØR' : 'JOMSBORG OUTER DOOR'}</strong>
                    </div>
                    <p class="small-instrux" style="margin: 0 0 8px;">${lang === 'da'
                        ? 'Indtast adgangsordet, når Eisfeldt har lagt håndboldkursets skema på plads:'
                        : 'Enter the passcode once Eisfeldt has completed the handball course timetable:'}</p>
                    <div class="stamp-input-group">
                        <input type="text" id="m2-door-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'KODEORD VED DØREN...' : 'DOOR PASSCODE...'}">
                        <button type="button" id="btn-unlock-jomsborg" class="btn btn-primary">${lang === 'da' ? 'LUK OP' : 'ENTER'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip" style="margin-top: 10px;">
                    <span>✓ ${lang === 'da'
                        ? `Yderdøren på Jomsborg er låst op (»${pick(mission.doorPasscodeDisplay)}«)`
                        : `Jomsborg outer door unlocked ('${pick(mission.doorPasscodeDisplay)}')`}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>💣 ${lang === 'da' ? 'ARBEJDSBÆNKEN PÅ JOMSBORG' : 'JOMSBORG WORKBENCH'}</strong>
                        ${!state.benchVerified ? `
                            <button type="button" id="btn-reset-m2-bench" class="btn btn-sm btn-muted" ${state.assemblyQueue.length === 0 ? 'disabled' : ''}>
                                ${lang === 'da' ? 'Tøm bænken' : 'Clear bench'}
                            </button>
                        ` : ''}
                    </div>

                    <div class="open-bench-tray">
                        ${state.assemblyQueue.length === 0 ? `
                            <span class="slot-placeholder">${lang === 'da' ? 'Arbejdsbænken er tom' : 'Workbench is empty'}</span>
                        ` : state.assemblyQueue.map((partId, idx) => {
                            const part = mission.components.find(c => c.id === partId);
                            return `
                                <span class="bench-step-chip">
                                    <strong>${idx + 1}.</strong> ${part.icon} ${pick(part.name)}
                                </span>
                            `;
                        }).join('')}
                    </div>

                    ${!state.benchVerified ? `
                        <div class="parts-tap-grid" style="margin-top: 12px;">
                            ${availableParts.map(c => `
                                <button type="button" class="part-tap-card" data-part-id="${c.id}">
                                    <span class="part-big-icon">${c.icon}</span>
                                    <div class="part-tap-text">
                                        <strong>${pick(c.name)}</strong>
                                        <small>${pick(c.spec)}</small>
                                    </div>
                                </button>
                            `).join('')}
                        </div>

                        <div style="margin-top: 12px; text-align: right;">
                            <button type="button" id="btn-verify-m2-bench" class="btn btn-primary" ${state.assemblyQueue.length > 0 ? '' : 'disabled'}>
                                ${lang === 'da' ? 'AFPRØV APTERING ➔' : 'VERIFY ASSEMBLY ➔'}
                            </button>
                        </div>
                    ` : `
                        <div class="resolution-box unlocked fade-in" style="margin-top: 14px;">
                            <div class="clue-content">
                                <h4>✓ ${lang === 'da' ? 'LADNINGEN ER KLAR TIL NATTENS AKTION' : 'CHARGE READY FOR TONIGHT'}</h4>
                                <p>${lang === 'da' ? 'Indbrændt mærke i bunden af ammunitionskassen:' : 'Burned mark inside the ammunition crate:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">${mission.batchStampCode}</strong>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function renderScheduleBuilderTab(mission, state) {
    const lang = getLang();
    const placedIds = Object.values(state.slots).filter(Boolean);
    const filledCount = placedIds.length;
    const activeCard = mission.courseCards.find(c => c.id === state.selectedCardId) || mission.courseCards[0];

    if (state.scheduleApproved) {
        return `
            <div class="approved-schedule-card fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <strong style="font-family: 'Special Elite', monospace; color: #86efac;">
                        ✓ ${lang === 'da' ? 'HÅNDBOLDKURSETS SKEMA ER LAGT' : 'HANDBALL COURSE SCHEDULE LOCKED'}
                    </strong>
                    <button type="button" id="btn-reopen-m2-schedule" class="btn btn-sm btn-muted">
                        ${lang === 'da' ? 'Se brikker' : 'View cards'}
                    </button>
                </div>
                <p style="font-size: 0.82rem; color: #d6cfc0; margin: 8px 0 0; line-height: 1.4;">
                    ${lang === 'da'
                        ? 'Skovturene tirsdag eftermiddag og aften regner væk – Dencker tager maskinpistolen indendørs om eftermiddagen, og tirsdag aften samles gruppen på Jomsborg til »Bekæmpelse af Græshopper og Skadedyr«.'
                        : 'Tuesday afternoon and evening forest sessions are rained out — Dencker runs submachine-gun drills indoors in the afternoon, and Tuesday night gathers at Jomsborg under "Control of Grasshoppers and Pests".'}
                </p>
                <div class="approved-passcode-strip">
                    <small style="font-family: 'Special Elite', monospace; color: #cbd5e1; font-size: 0.72rem;">
                        ${lang === 'da' ? 'LEKTIONSKODER I RÆKKEFØLGE (DØRVAGTENS LØSEN):' : 'LESSON CODES IN ORDER (DOOR PASSCODE):'}
                    </small>
                    <span class="approved-passcode-word">${pick(mission.doorPasscodeDisplay)}</span>
                </div>
                <div style="margin-top: 10px; text-align: right;">
                    <button type="button" class="btn btn-primary btn-sm" data-m2-tab="2">
                        ${lang === 'da' ? 'Gå til 2. Sabotageforskrifter ➔' : 'Go to 2. Sabotage Manual ➔'}
                    </button>
                </div>
            </div>
        `;
    }

    return `
        <div class="schedule-box">
            <span class="calc-box-title">🗂️ ${lang === 'da'
                ? '8 FORSLAG TIL LEKTIONER (2 MÅ UDGÅ PGA. VEJR):'
                : '8 PROPOSED LESSONS (2 RAINED OUT):'}</span>
            <p class="small-instrux" style="margin: 4px 0 8px;">${lang === 'da'
                ? 'Vælg en lektionsbrik og klik den ind på det rette tidsrum i 2-dagesskemaet ud fra Thormods vejrudsigt og lærerliste:'
                : 'Select a lesson card and tap its time slot in the 2-day schedule using Thormod\'s forecast and instructor notes:'}</p>

            <div class="course-pool-grid">
                ${mission.courseCards.map(card => {
                    const isSelected = state.selectedCardId === card.id;
                    const placedSlotKey = Object.keys(state.slots).find(k => state.slots[k] === card.id);
                    const placedSlotObj = placedSlotKey ? mission.scheduleSlots.find(s => s.slotId === placedSlotKey) : null;
                    return `
                        <button type="button"
                            class="course-module-card ${isSelected ? 'is-selected' : ''} ${placedSlotKey ? 'is-placed' : ''}"
                            data-card-id="${card.id}">
                            <span class="module-letter-tag">${pick(card.letter)}</span>
                            <span class="course-module-body">
                                <span class="course-module-title">${pick(card.title)}</span>
                                <span class="course-module-meta">${card.instructor}</span>
                                <span class="course-module-venue ${card.venueType === 'outdoor' ? 'is-outdoor' : 'is-indoor'}">${pick(card.venueLabel)}</span>
                            </span>
                            ${placedSlotObj ? `<span class="course-placed-pill">✓</span>` : ''}
                        </button>
                    `;
                }).join('')}
            </div>

            <div class="slots-assignment-box" style="margin-top: 12px;">
                <div class="box-sub-header">
                    <span>🗓️ ${lang === 'da' ? 'KURSUSSKEMA • MANDAG & TIRSDAG (6 TIDER):' : 'TIMETABLE • MONDAY & TUESDAY (6 SLOTS):'}</span>
                </div>

                <div class="timetable-grid-6">
                    ${mission.scheduleSlots.map(slot => {
                        const chosenId = state.slots[slot.slotId];
                        const chosenCard = mission.courseCards.find(c => c.id === chosenId);
                        return `
                            <div class="timetable-slot-box ${chosenCard ? 'filled' : ''} ${activeCard ? 'ready-drop' : ''}"
                                data-slot-id="${slot.slotId}">
                                <div class="timetable-slot-head">
                                    <span class="timetable-slot-label">${pick(slot.label)}</span>
                                    ${chosenCard ? `<button type="button" class="timetable-slot-clear" data-clear-slot="${slot.slotId}" aria-label="Fjern">&times;</button>` : ''}
                                </div>
                                <div class="timetable-slot-content">
                                    ${chosenCard ? `
                                        <span class="timetable-placed-title">[${pick(chosenCard.letter)}] ${pick(chosenCard.title)}</span>
                                        <span class="timetable-placed-sub">${chosenCard.instructor.split('•')[0].trim()}</span>
                                    ` : `
                                        <span class="timetable-empty-hint">${activeCard
                                            ? (lang === 'da' ? `+ Sæt [${pick(activeCard.letter)}] ind` : `+ Place [${pick(activeCard.letter)}]`)
                                            : (lang === 'da' ? 'Ledig tid' : 'Empty slot')}</span>
                                    `}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <div style="margin-top: 12px; display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap;">
                    <button type="button" id="btn-clear-m2-schedule" class="btn btn-sm btn-muted" ${filledCount > 0 ? '' : 'disabled'}>
                        ${lang === 'da' ? 'Ryd skema' : 'Clear all'}
                    </button>
                    <button type="button" id="btn-verify-m2-schedule" class="btn btn-primary" ${filledCount === 6 ? '' : 'disabled'}>
                        ${lang === 'da' ? 'GODKEND KURSUSPLAN ➔' : 'APPROVE TIMETABLE ➔'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderResistanceScheduleAndSOE(mission, state) {
    const lang = getLang();
    const tab = state.activeTab || 1;

    return `
        <div class="dossier-workstation">
            <div class="folder-tabs-bar">
                <button type="button" class="folder-tab-btn ${tab === 1 ? 'active' : ''}" data-m2-tab="1">
                    1. ${lang === 'da' ? 'Håndboldkurset' : 'Handball Course'}
                </button>
                <button type="button" class="folder-tab-btn ${tab === 2 ? 'active' : ''}" data-m2-tab="2">
                    2. ${lang === 'da' ? 'Sabotageforskrifter' : 'Sabotage Manual'}
                </button>
            </div>

            ${tab === 1 ? `
                <div class="folder-tab-pane fade-in">
                    ${renderScheduleBuilderTab(mission, state)}
                </div>
            ` : `
                <div class="folder-tab-pane fade-in">
                    <div class="manual-rules-list" style="margin-top: 4px;">
                        <span class="calc-box-title">📖 ${lang === 'da' ? 'DENCKERS SABOTAGEFORSKRIFTER:' : 'DENCKER\'S SABOTAGE MANUAL:'}</span>
                        ${mission.soeRules.map(r => `
                            <div class="manual-rule-card">
                                <div class="rule-title">${pick(r.title)}</div>
                                <p class="rule-text">${pick(r.text)}</p>
                            </div>
                        `).join('')}
                    </div>

                    <div class="safe-container">
                        <div class="safe-header">
                            <h4>📻 ${lang === 'da' ? 'KVITTERING FOR NATTENS LADNING' : 'AUTHORIZE TONIGHT\'S CHARGE'}</h4>
                            <p>${lang === 'da'
                                ? 'Indtast sabotagegruppens kodenavn fra ammunitionskassen på Jomsborg:'
                                : 'Enter the sabotage group codename from the ammunition crate at Jomsborg:'}</p>
                        </div>

                        ${!state.batchApproved ? `
                            <div class="safe-keypad">
                                <input type="text" id="m2-batch-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                    placeholder="${lang === 'da' ? 'KODENAVN...' : 'CODENAME...'}" class="safe-input safe-input-word">
                                <button type="button" id="btn-approve-m2" class="btn btn-primary">${lang === 'da' ? 'GODKEND' : 'AUTHORIZE'}</button>
                            </div>
                        ` : `
                            <div class="safe-opened-box fade-in">
                                <div class="stamp-reveal">
                                    <span class="stamp-title">${lang === 'da' ? 'GODKENDT AF DENCKER:' : 'APPROVED BY DENCKER:'}</span>
                                    <div class="big-stamp" style="color: #4ade80; border-color: #4ade80;">»RADISERNE« KLAR</div>
                                </div>
                            </div>
                        `}
                    </div>
                </div>
            `}
        </div>
    `;
}

function setupSchoolM2(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m2_v12_state', JSON.stringify(state));
        initMission2(container, char, mission, onComplete);
    };

    const unlockBtn = container.querySelector('#btn-unlock-jomsborg');
    if (unlockBtn) {
        unlockBtn.addEventListener('click', () => {
            const val = container.querySelector('#m2-door-input').value;
            if (matchesCode(val, mission.validCourseWords)) {
                state.doorUnlocked = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert adgangsord ved døren – løs kursusskemaet hos Eisfeldt ud fra vejr og lærerliste."
                    : "Wrong door passcode — solve Eisfeldt's course timetable using the forecast and instructor list.");
            }
        });
    }

    const resetBench = container.querySelector('#btn-reset-m2-bench');
    if (resetBench) {
        resetBench.addEventListener('click', () => {
            state.assemblyQueue = [];
            saveAndRefresh();
        });
    }

    container.querySelectorAll('.part-tap-card').forEach(card => {
        card.addEventListener('click', () => {
            const partId = card.getAttribute('data-part-id');
            if (!state.assemblyQueue.includes(partId)) {
                state.assemblyQueue.push(partId);
                saveAndRefresh();
            }
        });
    });

    const verifyBenchBtn = container.querySelector('#btn-verify-m2-bench');
    if (verifyBenchBtn) {
        verifyBenchBtn.addEventListener('click', () => {
            if (isBombCorrect(mission, state.assemblyQueue)) {
                state.benchVerified = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FARLIG ELLER UGYLDIG SAMLING! Ladningen svigter eller sprænger for tidligt – bænken nulstilles."
                    : "UNSAFE OR INVALID ASSEMBLY! The charge misfires or detonates prematurely — resetting bench.");
                state.assemblyQueue = [];
                saveAndRefresh();
            }
        });
    }

    if (state.benchVerified) {
        onComplete();
    }
}

function setupResistanceM2(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m2_v12_state', JSON.stringify(state));
        initMission2(container, char, mission, onComplete);
    };

    container.querySelectorAll('[data-m2-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.activeTab = parseInt(btn.getAttribute('data-m2-tab'), 10);
            saveAndRefresh();
        });
    });

    container.querySelectorAll('.course-module-card').forEach(cardBtn => {
        cardBtn.addEventListener('click', () => {
            state.selectedCardId = cardBtn.getAttribute('data-card-id');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-clear-slot]').forEach(clearBtn => {
        clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const slotId = clearBtn.getAttribute('data-clear-slot');
            state.slots[slotId] = null;
            saveAndRefresh();
        });
    });

    container.querySelectorAll('.timetable-slot-box').forEach(slotEl => {
        slotEl.addEventListener('click', () => {
            if (state.scheduleApproved) return;
            const slotId = slotEl.getAttribute('data-slot-id');
            const cardId = state.selectedCardId;
            if (!cardId) return;

            const existingSlot = Object.keys(state.slots).find(k => state.slots[k] === cardId);
            if (existingSlot) state.slots[existingSlot] = null;
            state.slots[slotId] = cardId;

            // Auto-vælg næste uplacerede kort så det er hurtigt at lægge skemaet på mobil
            const placedAfter = Object.values(state.slots).filter(Boolean);
            const nextUnplaced = mission.courseCards.find(c => !placedAfter.includes(c.id));
            if (nextUnplaced) {
                state.selectedCardId = nextUnplaced.id;
            }
            saveAndRefresh();
        });
    });

    const clearAllBtn = container.querySelector('#btn-clear-m2-schedule');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            state.slots = { ...DEFAULT_M2_STATE.slots };
            saveAndRefresh();
        });
    }

    const reopenBtn = container.querySelector('#btn-reopen-m2-schedule');
    if (reopenBtn) {
        reopenBtn.addEventListener('click', () => {
            state.scheduleApproved = false;
            saveAndRefresh();
        });
    }

    const verifyScheduleBtn = container.querySelector('#btn-verify-m2-schedule');
    if (verifyScheduleBtn) {
        verifyScheduleBtn.addEventListener('click', () => {
            let rightCount = 0;
            mission.scheduleSlots.forEach(s => {
                if (state.slots[s.slotId] === s.expectedCard) rightCount++;
            });
            if (rightCount === mission.scheduleSlots.length) {
                state.scheduleApproved = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? `Skemaet går ikke op endnu (${rightCount} af 6 tider passer). Tjek nedbør (0 mm til udendørs) og undervisernes tider hos Thormod!`
                    : `Schedule conflict (${rightCount} of 6 slots match). Check precipitation (0 mm for outdoor) and Thormod's instructor times!`);
            }
        });
    }

    const approveBtn = container.querySelector('#btn-approve-m2');
    if (approveBtn) {
        approveBtn.addEventListener('click', () => {
            const input = container.querySelector('#m2-batch-input');
            if (matchesCode(input.value, mission.validBatchCodes)) {
                state.batchApproved = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert kodenavn."
                    : "Wrong codename.");
                input.value = '';
            }
        });
    }

    if (state.batchApproved) {
        onComplete();
    }
}
