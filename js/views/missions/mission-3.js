// js/views/missions/mission-3.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission3(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m3_v9_state') || JSON.stringify({
        selectedPipes: [],
        pipesCleared: false,
        cratesReceived: false,
        latches: [...missionData.initialLatches],
        clicksUsed: 0,
        hatchOpen: false,
        depotConfirmed: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolTerrainAndHatch(missionData, state) : renderResistancePipesAndBlueprint(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM3(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM3(container, char, missionData, state, onComplete);
    }
}

function renderSchoolTerrainAndHatch(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.cratesReceived ? `
                <div class="dossiers-list">
                    <span class="calc-box-title">🌲 ${lang === 'da' ? 'LOKALKENDSKAB TIL NØRRESKOVEN (THORMOD & LØFTING):' : 'LOCAL TERRAIN INTEL FOR NØRRESKOVEN:'}</span>
                    ${mission.loftingNotes.map(n => `
                        <div class="officer-dossier-card">
                            <div class="officer-header"><strong>${pick(n.place)}</strong></div>
                            <p class="officer-intel">${pick(n.note)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="phase-card" style="margin-top: 14px;">
                    <div class="phase-title-bar">
                        <strong>📦 ${lang === 'da' ? 'MODTAGELSE VED BAGDØREN PÅ JOMSBORG' : 'BACK-DOOR HANDOFF AT JOMSBORG'}</strong>
                    </div>
                    <div class="stamp-input-group">
                        <input type="text" id="m3-crate-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'STEMPEL PÅ OPHEJSTE KASSER...' : 'STAMP ON HOISTED CRATES...'}">
                        <button type="button" id="btn-receive-crates" class="btn btn-primary">${lang === 'da' ? 'TAG IMOD' : 'RECEIVE'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da' ? 'Kasserne (Sten Mk II) er båret lydløst ind på Jomsborg' : 'Crates (Sten Mk II) carried silently into Jomsborg'}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>🛏️ ${lang === 'da' ? 'GULVLEMMEN UNDER JENS ROSS SØRENSENS SENG' : 'FLOOR HATCH BENEATH ROSS SØRENSEN\'S BED'}</strong>
                        ${!state.hatchOpen ? `
                            <span class="noise-meter">${lang === 'da' ? 'Støj:' : 'Noise:'} <strong>${state.clicksUsed}/${mission.maxSilentClicks}</strong></span>
                        ` : ''}
                    </div>

                    <div class="latches-grid">
                        ${mission.latches.map((l, idx) => {
                            const isOpen = state.latches[idx];
                            return `
                                <button type="button" class="latch-card-btn ${isOpen ? 'open' : 'shut'}" data-latch-idx="${idx}" ${state.hatchOpen ? 'disabled' : ''}>
                                    <span class="latch-letter">${pick(l.name)}</span>
                                    <span class="latch-state-pill">${isOpen ? (lang === 'da' ? '🔓 ÅBEN' : '🔓 OPEN') : (lang === 'da' ? '🔒 LÅST' : '🔒 LOCKED')}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    ${!state.hatchOpen ? `
                        <div style="margin-top: 10px; text-align: right;">
                            <button type="button" id="btn-reset-latches" class="btn btn-sm btn-muted">${lang === 'da' ? '↺ Nulstil rigler' : '↺ Reset latches'}</button>
                        </div>
                    ` : `
                        <div class="resolution-box unlocked fade-in" style="margin-top: 14px;">
                            <div class="clue-content">
                                <h4>✓ ${lang === 'da' ? 'GULVBRÆDDERNE LØFTES LYDLØST' : 'THE FLOORBOARDS LIFT SILENTLY'}</h4>
                                <p>${lang === 'da'
                                    ? 'Kridtseddel i bjælkelaget med navnet på reserve-depotet under halmen:'
                                    : 'Chalk note inside the joists naming the overflow straw depot:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">${pick(mission.revealedDepotWord)}</strong>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function renderResistancePipesAndBlueprint(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.pipesCleared ? `
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>🕳️ ${lang === 'da' ? 'NATPATRULJE VED CEMENTRØRENE I NØRRESKOVEN' : 'NIGHT SQUAD AT THE CONCRETE PIPES'}</strong>
                    </div>

                    <div class="pipes-grid">
                        ${mission.pipes.map(p => {
                            const active = state.selectedPipes.includes(p.id);
                            return `
                                <button type="button" class="pipe-select-btn ${active ? 'active' : ''}" data-pipe-id="${p.id}">
                                    <strong>🕳️ ${pick(p.label)}</strong>
                                    <small>${pick(p.location)}</small>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div style="margin-top: 12px; text-align: right;">
                        <button type="button" id="btn-confirm-pipes" class="btn btn-primary" ${state.selectedPipes.length > 0 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'HEJS SPRÆNGSTOF OP ➔' : 'HOIST EXPLOSIVES ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Rør tømt — Kassestempel til Thormod ved bagdøren: ${mission.crateStampReveal}`
                        : `Pipes cleared — Crate stamp for Thormod: ${mission.crateStampReveal}`}</span>
                </div>

                <div class="hydraulics-calc-box fade-in" style="margin-top: 12px;">
                    <span class="calc-box-title">📐 ${lang === 'da' ? 'THOMSENS FJEDERSKITSE (SENGENS BUND):' : 'THOMSEN\'S SPRING BLUEPRINT (BED FRAME):'}</span>
                    <div class="rules-list-compact">
                        ${mission.blueprintRules.map(r => `
                            <div class="calc-row">
                                <strong>${r.latch}:</strong> <span>${pick(r.effect)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="safe-container fade-in" style="margin-top: 14px;">
                    <div class="safe-header">
                        <h4>🌾 ${lang === 'da' ? 'REGISTRERING AF RESERVEDEPOT' : 'LOG OVERFLOW DEPOT'}</h4>
                        <p>${lang === 'da'
                            ? 'Indtast navnet på gården fra sedlen i bjælkelaget:'
                            : 'Enter the farm name found inside the floor joists:'}</p>
                    </div>

                    ${!state.depotConfirmed ? `
                        <div class="safe-keypad">
                            <input type="text" id="m3-farm-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                placeholder="${lang === 'da' ? 'STEDNAVN...' : 'LOCATION NAME...'}" class="safe-input safe-input-word">
                            <button type="button" id="btn-confirm-m3" class="btn btn-primary">${lang === 'da' ? 'REGISTRÉR' : 'CONFIRM'}</button>
                        </div>
                    ` : `
                        <div class="safe-opened-box fade-in">
                            <div class="stamp-reveal">
                                <span class="stamp-title">${lang === 'da' ? 'DEPOTER SIKRET:' : 'DEPOTS SECURED:'}</span>
                                <div class="big-stamp" style="color: #4ade80; border-color: #4ade80;">ROSS & NØRREMARKSGÅRDEN</div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function setupSchoolM3(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m3_v9_state', JSON.stringify(state));
        initMission3(container, char, mission, onComplete);
    };

    const receiveBtn = container.querySelector('#btn-receive-crates');
    if (receiveBtn) {
        receiveBtn.addEventListener('click', () => {
            const val = container.querySelector('#m3-crate-input').value;
            if (matchesCode(val, mission.validCrateStamps)) {
                state.cratesReceived = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Ukendt kassestempel."
                    : "Unrecognized crate stamp.");
            }
        });
    }

    container.querySelectorAll('.latch-card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-latch-idx'), 10);
            const latchDef = mission.latches[idx];
            latchDef.toggles.forEach(tIdx => {
                state.latches[tIdx] = !state.latches[tIdx];
            });
            state.clicksUsed += 1;

            if (state.latches.every(Boolean)) {
                state.hatchOpen = true;
            } else if (state.clicksUsed >= mission.maxSilentClicks) {
                penalizeWrongGuess(lang === 'da'
                    ? "KNIRK! Sengen gav sig for mange gange, og Ross Sørensen rørte på sig i søvne! Riglerne nulstilles."
                    : "CREAK! Too many clicks disturbed Ross Sørensen! Resetting latches.");
                state.latches = [...mission.initialLatches];
                state.clicksUsed = 0;
            }
            saveAndRefresh();
        });
    });

    const resetLatchesBtn = container.querySelector('#btn-reset-latches');
    if (resetLatchesBtn) {
        resetLatchesBtn.addEventListener('click', () => {
            state.latches = [...mission.initialLatches];
            state.clicksUsed = 0;
            saveAndRefresh();
        });
    }

    if (state.hatchOpen) {
        onComplete();
    }
}

function setupResistanceM3(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m3_v9_state', JSON.stringify(state));
        initMission3(container, char, mission, onComplete);
    };

    container.querySelectorAll('.pipe-select-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pid = btn.getAttribute('data-pipe-id');
            if (state.selectedPipes.includes(pid)) {
                state.selectedPipes = state.selectedPipes.filter(x => x !== pid);
            } else {
                state.selectedPipes.push(pid);
            }
            saveAndRefresh();
        });
    });

    const confirmPipesBtn = container.querySelector('#btn-confirm-pipes');
    if (confirmPipesBtn) {
        confirmPipesBtn.addEventListener('click', () => {
            const sorted = [...state.selectedPipes].sort();
            const target = [...mission.correctPipes].sort();
            const exact = sorted.length === target.length && sorted.every((val, i) => val === target[i]);
            if (exact) {
                state.pipesCleared = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FEJLSLAGEN AFHENTNING! Enten krydsede I tyske poster, ramte et oversvømmet rør, eller lod et aktivt hoveddepot ligge tilbage!"
                    : "RETRIEVAL FAILED! Either you crossed German posts, hit a flooded pipe, or left an active depot behind!");
                state.selectedPipes = [];
                saveAndRefresh();
            }
        });
    }

    const confirmBtn = container.querySelector('#btn-confirm-m3');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            const input = container.querySelector('#m3-farm-input');
            if (matchesCode(input.value, mission.validPasscodes)) {
                state.depotConfirmed = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert stednavn."
                    : "Incorrect location name.");
                input.value = '';
            }
        });
    }

    if (state.depotConfirmed) {
        onComplete();
    }
}
