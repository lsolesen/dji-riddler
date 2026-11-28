// js/views/missions/mission-2.js
import { showNotice } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission2(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m2_v7_state') || JSON.stringify({
        doorUnlocked: false,
        assemblyQueue: [],
        benchVerified: false,
        activeTab: 1,
        batchApproved: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolCourseAndBench(missionData, state) : renderResistanceScheduleAndSOE(missionData, state)}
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

function renderSchoolCourseAndBench(mission, state) {
    const lang = getLang();
    const availableParts = mission.components.filter(c => !state.assemblyQueue.includes(c.id));

    return `
        <div class="dossier-workstation">
            <div class="weather-clue-banner">${pick(mission.weatherObservation)}</div>

            ${!state.doorUnlocked ? `
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>🚪 ${lang === 'da' ? 'JOMSBORGS YDERDØR' : 'JOMSBORG OUTER DOOR'}</strong>
                    </div>
                    <div class="stamp-input-group">
                        <input type="text" id="m2-door-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'DØRVAGTENS ADGANGSORD...' : 'DOOR PASSCODE...'}">
                        <button type="button" id="btn-unlock-jomsborg" class="btn btn-primary">${lang === 'da' ? 'LUK OP' : 'ENTER'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da' ? 'Yderdøren på Jomsborg er låst op (»Græshopper«)' : 'Jomsborg outer door unlocked (\'Grasshoppers\')'}</span>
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

function renderResistanceScheduleAndSOE(mission, state) {
    const lang = getLang();
    const tab = state.activeTab || 1;

    return `
        <div class="dossier-workstation">
            <div class="folder-tabs-bar">
                <button type="button" class="folder-tab-btn ${tab === 1 ? 'active' : ''}" data-m2-tab="1">
                    1. ${lang === 'da' ? 'Kursusplan' : 'Course Schedule'}
                </button>
                <button type="button" class="folder-tab-btn ${tab === 2 ? 'active' : ''}" data-m2-tab="2">
                    2. ${lang === 'da' ? 'Sabotageforskrifter' : 'Sabotage Manual'}
                </button>
            </div>

            ${tab === 1 ? `
                <div class="folder-tab-pane fade-in">
                    <div class="schedule-box">
                        <span class="calc-box-title">📅 ${lang === 'da' ? 'KURSUSPLAN FOR DÆKKURSET:' : 'COVER COURSE SCHEDULE:'}</span>
                        <div class="schedule-cards">
                            ${mission.coverSchedule.map(row => `
                                <div class="schedule-row-card">
                                    <strong>${pick(row.condition)}</strong>
                                    <div>${pick(row.subject)}</div>
                                </div>
                            `).join('')}
                        </div>
                        <p class="small-instrux" style="margin: 8px 0 0;"><em>${pick(mission.scheduleNote)}</em></p>
                    </div>
                    <div style="margin-top: 12px; text-align: right;">
                        <button type="button" class="btn btn-sm btn-muted" data-m2-tab="2">
                            ${lang === 'da' ? 'Gå til 2. Sabotageforskrifter ➔' : 'Go to 2. Sabotage Manual ➔'}
                        </button>
                    </div>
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
        localStorage.setItem('vih_m2_v7_state', JSON.stringify(state));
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
                showNotice(lang === 'da'
                    ? "Forkert adgangsord ved døren."
                    : "Wrong door passcode.");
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
                showNotice(lang === 'da'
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
        localStorage.setItem('vih_m2_v7_state', JSON.stringify(state));
        initMission2(container, char, mission, onComplete);
    };

    container.querySelectorAll('[data-m2-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.activeTab = parseInt(btn.getAttribute('data-m2-tab'), 10);
            saveAndRefresh();
        });
    });

    const approveBtn = container.querySelector('#btn-approve-m2');
    if (approveBtn) {
        approveBtn.addEventListener('click', () => {
            const input = container.querySelector('#m2-batch-input');
            if (matchesCode(input.value, mission.validBatchCodes)) {
                state.batchApproved = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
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
