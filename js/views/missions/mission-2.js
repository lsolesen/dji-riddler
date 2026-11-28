// js/views/missions/mission-2.js
import { showNotice } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission2(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m2_v4_state') || JSON.stringify({
        doorUnlocked: false,
        assemblyQueue: [],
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
    const bombReady = isBombCorrect(mission, state.assemblyQueue);
    const availableParts = mission.components.filter(c => !state.assemblyQueue.includes(c.id));

    return `
        <div class="dossier-workstation">
            <div class="weather-clue-banner">${pick(mission.weatherObservation)}</div>

            <div class="phase-card ${state.doorUnlocked ? 'phase-solved' : ''}">
                <div class="phase-title-bar">
                    <strong>${lang === 'da' ? 'TRIN 1: ADGANGSORD VED JOMSBORGS DØR' : 'STEP 1: PASSCODE AT JOMSBORG\'S DOOR'}</strong>
                    ${state.doorUnlocked ? `<span class="badge-ok">✓ ${lang === 'da' ? 'ÅBNET' : 'UNLOCKED'}</span>` : ''}
                </div>
                ${!state.doorUnlocked ? `
                    <p class="small-instrux">${lang === 'da'
                        ? 'Oplys ugedag og vejr til Eisfeldt, og få dagens hemmelige adgangsord:'
                        : 'Report the day and weather to Eisfeldt to get today\'s secret door passcode:'}</p>
                    <div class="stamp-input-group">
                        <input type="text" id="m2-door-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'ADGANGSORD...' : 'PASSCODE...'}">
                        <button type="button" id="btn-unlock-jomsborg" class="btn btn-primary">${lang === 'da' ? 'LUK OP' : 'ENTER'}</button>
                    </div>
                ` : `
                    <p class="solved-note">✓ ${lang === 'da'
                        ? '»Bekæmpelse af Græshopper og andre Skadedyr« – døren til kurset på Jomsborg er åben!'
                        : '\'Eradication of Grasshoppers and Other Pests\' — Jomsborg\'s door is open!'}</p>
                `}
            </div>

            <div class="phase-card ${state.doorUnlocked ? '' : 'locked-phase'}" style="margin-top: 16px;">
                <div class="phase-title-bar">
                    <strong>💣 ${lang === 'da' ? 'TRIN 2: APTERING PÅ ARBEJDSBÆNKEN' : 'STEP 2: WORKBENCH CHARGE ASSEMBLY'}</strong>
                    ${state.doorUnlocked ? `<button type="button" id="btn-reset-m2-bench" class="btn btn-sm btn-muted" ${state.assemblyQueue.length === 0 ? 'disabled' : ''}>${lang === 'da' ? 'Tøm bænken' : 'Clear bench'}</button>` : ''}
                </div>

                ${state.doorUnlocked ? `
                    <div class="assembly-slots-row">
                        ${[0, 1, 2, 3].map(idx => {
                            const partId = state.assemblyQueue[idx];
                            const part = mission.components.find(c => c.id === partId);
                            return `
                                <div class="compact-slot ${part ? 'filled' : 'empty'}">
                                    <span class="slot-step-num">${idx + 1}</span>
                                    ${part ? `<span class="slot-icon-name">${part.icon} ${pick(part.name)}</span>` : `<span class="slot-placeholder">${lang === 'da' ? 'Tom' : 'Empty'}</span>`}
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <div class="parts-tap-grid">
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

                    <div class="resolution-box ${bombReady ? 'unlocked' : 'locked'}" style="margin-top: 14px;">
                        ${bombReady ? `
                            <div class="clue-content fade-in">
                                <h4>✓ ${lang === 'da' ? 'LADNINGEN ER KLAR TIL NATTENS AKTION!' : 'CHARGE READY FOR TONIGHT\'S RAID!'}</h4>
                                <p>${lang === 'da' ? 'Indvendigt i ammunitionslåget står øgenavnet på Vejles sabotører indbrændt:' : 'Burned inside the crate lid is the nickname of Vejle\'s saboteurs:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">${mission.batchStampCode}</strong>
                                </div>
                                <p class="room-shout">📢 ${lang === 'da'
                                    ? `Giv kodenavnet <strong>${mission.batchStampCode}</strong> til Eisfeldt for at godkende sendingen!`
                                    : `Report codename <strong>${mission.batchStampCode}</strong> to Eisfeldt to authorize dispatch!`}</p>
                            </div>
                        ` : `
                            <p class="puzzle-hint">⚠️ ${lang === 'da'
                                ? 'Beskriv delenes udseende (og nattens temperatur!) for Eisfeldt og saml 4 dele i eksakt rækkefølge.'
                                : 'Describe the parts (and tonight\'s temperature!) to Eisfeldt and assemble 4 parts in exact order.'}</p>
                        `}
                    </div>
                ` : `
                    <div class="locked-phase-msg">🔒 ${lang === 'da' ? 'Lås først døren til Jomsborg op i Trin 1.' : 'Unlock Jomsborg\'s door in Step 1 first.'}</div>
                `}
            </div>
        </div>
    `;
}

function renderResistanceScheduleAndSOE(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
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

            <div class="manual-rules-list" style="margin-top: 16px;">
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
                        ? 'Når Thormod har samlet bomben fejlfrit, indtaster du gruppenavnet fra ammunitionskassen:'
                        : 'Once Thormod assembles the charge safely, enter the group codename inside the crate:'}</p>
                </div>

                ${!state.batchApproved ? `
                    <div class="safe-keypad">
                        <input type="text" id="m2-batch-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'GRUPPENAVN...' : 'GROUP CODENAME...'}" class="safe-input" style="width: 210px;">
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
    `;
}

function setupSchoolM2(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m2_v4_state', JSON.stringify(state));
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
                    ? "Forkert adgangsord! Tjek både ugedagen OG vejret udenfor mod Eisfeldts kursusplan."
                    : "Wrong passcode! Match BOTH the day of the week AND the weather against Eisfeldt's schedule.");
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
            if (state.assemblyQueue.length < 4 && !state.assemblyQueue.includes(partId)) {
                state.assemblyQueue.push(partId);
                if (state.assemblyQueue.length === 4 && !isBombCorrect(mission, state.assemblyQueue)) {
                    showNotice(lang === 'da'
                        ? "FEJL I APTERINGEN! Tjek både fugtkrav, rækkefølgen af bøjler/hylster og temperatur-korrektionen ved 10°C! Bænken nulstilles."
                        : "ASSEMBLY FAILED! Check moisture resistance, arch/cap sequence, and the 10°C temperature delay! Resetting bench.");
                    state.assemblyQueue = [];
                }
                saveAndRefresh();
            }
        });
    });

    if (isBombCorrect(mission, state.assemblyQueue)) {
        onComplete();
    }
}

function setupResistanceM2(container, char, mission, state, onComplete) {
    const lang = getLang();
    const approveBtn = container.querySelector('#btn-approve-m2');
    if (approveBtn) {
        approveBtn.addEventListener('click', () => {
            const input = container.querySelector('#m2-batch-input');
            if (matchesCode(input.value, mission.validBatchCodes)) {
                state.batchApproved = true;
                localStorage.setItem('vih_m2_v4_state', JSON.stringify(state));
                initMission2(container, char, mission, onComplete);
            } else {
                showNotice(lang === 'da'
                    ? "Forkert kodenavn! Thormod ser navnet i kassen, når de 4 rigtige dele er lagt på bænken."
                    : "Wrong codename! Thormod sees the name inside the crate once all 4 parts are placed correctly.");
                input.value = '';
            }
        });
    }

    if (state.batchApproved) {
        onComplete();
    }
}
