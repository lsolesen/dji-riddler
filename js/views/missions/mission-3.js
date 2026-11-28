// js/views/missions/mission-3.js
import { showNotice } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission3(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m3_v4_state') || JSON.stringify({
        selectedPipes: [],
        pipesCleared: false,
        latches: [...missionData.initialLatches],
        clicksUsed: 0,
        hatchOpen: false,
        depotConfirmed: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolPipesAndHatch(missionData, state) : renderResistanceForestAndBlueprint(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM3(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM3(container, char, missionData, state, onComplete);
    }
}

function renderSchoolPipesAndHatch(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            <!-- FASE 1: De 5 cementrør i Nørreskoven -->
            <div class="phase-card ${state.pipesCleared ? 'phase-solved' : ''}">
                <div class="phase-title-bar">
                    <strong>${lang === 'da' ? 'TRIN 1: TØM DE 2 SIKRE CEMENTRØR I NØRRESKOVEN' : 'STEP 1: EMPTY THE 2 SAFE CONCRETE PIPES'}</strong>
                    ${state.pipesCleared ? `<span class="badge-ok">✓ ${lang === 'da' ? 'TØMT USET' : 'CLEARED'}</span>` : ''}
                </div>

                ${!state.pipesCleared ? `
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
                        <button type="button" id="btn-confirm-pipes" class="btn btn-primary" ${state.selectedPipes.length === 2 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'HEJS SPRÆNGSTOF OP FRA DE 2 RØR' : 'HOIST EXPLOSIVES FROM SELECTED 2 PIPES'}
                        </button>
                    </div>
                ` : `
                    <p class="solved-note">✓ ${lang === 'da'
                        ? 'Sprængstoffet er hejst op fra de tørre cementrør uden at tyskerne ved Skovridergården opdagede noget!'
                        : 'Explosives hoisted silently from the dry concrete pipes clear of the German trucks!'}</p>
                `}
            </div>

            <!-- FASE 2: De 4 koblede messingrigler under Ross' seng -->
            <div class="phase-card ${state.pipesCleared ? '' : 'locked-phase'}" style="margin-top: 16px;">
                <div class="phase-title-bar">
                    <strong>🛏️ ${lang === 'da' ? 'TRIN 2: GULVLEMMEN UNDER JENS ROSS SØRENSENS SENG' : 'STEP 2: FLOOR HATCH BENEATH ROSS SØRENSEN\'S BED'}</strong>
                    ${state.pipesCleared && !state.hatchOpen ? `
                        <span class="noise-meter">${lang === 'da' ? 'Støj-klik:' : 'Noise clicks:'} <strong>${state.clicksUsed}/${mission.maxSilentClicks}</strong></span>
                    ` : ''}
                </div>

                ${state.pipesCleared ? `
                    <p class="small-instrux">${lang === 'da'
                        ? 'Lærer Ross Sørensen sover lige ovenover! Hvert greb er forbundet med nabofjedre (spørg Eisfeldt!). Få alle 4 rigler til at stå på <strong>ÅBEN</strong> inden for højst 3 klik:'
                        : 'Teacher Ross Sørensen is fast asleep right above! Each latch flips linked neighbors (ask Eisfeldt!). Set all 4 latches to <strong>OPEN</strong> within 3 clicks:'}</p>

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
                    ` : ''}

                    <div class="resolution-box ${state.hatchOpen ? 'unlocked' : 'locked'}" style="margin-top: 14px;">
                        ${state.hatchOpen ? `
                            <div class="clue-content fade-in">
                                <h4>✓ ${lang === 'da' ? 'LYDLØST KLIK – GULVBRÆDDERNE LØFTES OP!' : 'SILENT CLICK — THE FLOORBOARDS LIFT!'}</h4>
                                <p>${lang === 'da'
                                    ? 'Ross sover uforstyrret videre på sprængstoffet! På kridtsedlen til overskudslageret under halmen står gårdens navn:'
                                    : 'Ross sleeps soundly right atop the explosives! Chalked on the overflow note for the straw barn is the farm\'s name:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">${pick(mission.revealedDepotWord)}</strong>
                                </div>
                                <p class="room-shout">📢 ${lang === 'da'
                                    ? `Fortæl Eisfeldt gårdnavnet <strong>${pick(mission.revealedDepotWord)}</strong> for at afslutte depotflytningen!`
                                    : `Give Eisfeldt the farm name <strong>${pick(mission.revealedDepotWord)}</strong> to finalize the depot log!`}</p>
                            </div>
                        ` : `
                            <p class="puzzle-hint">⚠️ ${lang === 'da'
                                ? 'Fortæl Eisfeldt hvilke rigler der er LÅST og ÅBEN lige nu, så han kan regne de 2 lydløse tryk ud.'
                                : 'Tell Eisfeldt which latches are currently LOCKED and OPEN so he can deduce the 2 silent clicks.'}</p>
                        `}
                    </div>
                ` : `
                    <div class="locked-phase-msg">🔒 ${lang === 'da' ? 'Hent først sprængstoffet fra de sikre tørre rør i Trin 1.' : 'Retrieve the explosives from the safe dry pipes in Step 1 first.'}</div>
                `}
            </div>
        </div>
    `;
}

function renderResistanceForestAndBlueprint(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            <div class="dossiers-list">
                <span class="calc-box-title">🌲 ${lang === 'da' ? 'PATRULJERAPPORT FOR NØRRESKOVEN:' : 'NØRRESKOVEN PATROL INTEL:'}</span>
                ${mission.loftingNotes.map(n => `
                    <div class="officer-dossier-card">
                        <div class="officer-header"><strong>${pick(n.place)}</strong></div>
                        <p class="officer-intel">${pick(n.note)}</p>
                    </div>
                `).join('')}
            </div>

            <div class="hydraulics-calc-box" style="margin-top: 16px;">
                <span class="calc-box-title">📐 ${lang === 'da' ? 'SVEND AAGE THOMSENS TEGNING (UNDER ROSS\' SENG):' : 'PRINCIPAL THOMSEN\'S SPRING BLUEPRINT (ROSS\'S BED):'}</span>
                <p class="small-instrux" style="margin-bottom: 8px;">${lang === 'da'
                    ? 'Når man skubber til en rigle, skifter den mellem LÅST og ÅBEN på præcis disse forbundne beslag:'
                    : 'Pushing a latch flips LOCKED ↔ OPEN simultaneously on these connected brackets:'}</p>
                <div class="rules-list-compact">
                    ${mission.blueprintRules.map(r => `
                        <div class="calc-row">
                            <strong>${r.latch}:</strong> <span>${pick(r.effect)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="safe-container" style="margin-top: 16px;">
                <div class="safe-header">
                    <h4>🌾 ${lang === 'da' ? 'KVITTERING FOR RESERVE-DEPOTET UNDER HALMEN' : 'CONFIRM OVERFLOW STRAW-BARN DEPOT'}</h4>
                    <p>${lang === 'da'
                        ? 'Indtast navnet på den gård ved skolen, som Thormod finder på sedlen i det hemmelige rum:'
                        : 'Enter the name of the school farm Thormod finds inside the hidden floor cavity:'}</p>
                </div>

                ${!state.depotConfirmed ? `
                    <div class="safe-keypad">
                        <input type="text" id="m3-farm-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'GÅRDENS NAVN...' : 'FARM NAME...'}" class="safe-input" style="width: 230px;">
                        <button type="button" id="btn-confirm-m3" class="btn btn-primary">${lang === 'da' ? 'REGISTRÉR DEPOT' : 'LOG DEPOT'}</button>
                    </div>
                ` : `
                    <div class="safe-opened-box fade-in">
                        <div class="stamp-reveal">
                            <span class="stamp-title">${lang === 'da' ? 'BEGGE DEPOTER SIKRET:' : 'BOTH DEPOTS SECURED:'}</span>
                            <div class="big-stamp" style="color: #4ade80; border-color: #4ade80;">ROSS & NØRREMARKSGÅRDEN</div>
                        </div>
                    </div>
                `}
            </div>
        </div>
    `;
}

function setupSchoolM3(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m3_v4_state', JSON.stringify(state));
        initMission3(container, char, mission, onComplete);
    };

    container.querySelectorAll('.pipe-select-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pid = btn.getAttribute('data-pipe-id');
            if (state.selectedPipes.includes(pid)) {
                state.selectedPipes = state.selectedPipes.filter(x => x !== pid);
            } else if (state.selectedPipes.length < 2) {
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
            if (sorted.length === 2 && sorted[0] === target[0] && sorted[1] === target[1]) {
                state.pipesCleared = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "TYSKE VAGTER I NÆRHEDEN! Et af de valgte rør ligger ved Skovridergården, Helligkildevej eller ammunitionsdepotet!"
                    : "GERMAN SENTRIES NEARBY! One of the chosen pipes is right by German trucks or their ammo dump!");
                state.selectedPipes = [];
                saveAndRefresh();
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
                showNotice(lang === 'da'
                    ? "KNIRK! Sengen gav sig over 3 gange, og Ross Sørensen vendte sig i søvne! Fjedrene nulstilles – brug Eisfeldts tegning."
                    : "CREAK! Too many clicks nearly woke Ross Sørensen! Resetting springs — calculate the exact 2 clicks with Eisfeldt.");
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
    const confirmBtn = container.querySelector('#btn-confirm-m3');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            const input = container.querySelector('#m3-farm-input');
            if (matchesCode(input.value, mission.validPasscodes)) {
                state.depotConfirmed = true;
                localStorage.setItem('vih_m3_v4_state', JSON.stringify(state));
                initMission3(container, char, mission, onComplete);
            } else {
                showNotice(lang === 'da'
                    ? "Forkert gårdnavn! Thormod ser navnet nede i hulrummet, når alle 4 rigler under sengen er åbnet."
                    : "Wrong farm name! Thormod sees the name inside the cavity once all 4 latches under Ross's bed are open.");
                input.value = '';
            }
        });
    }

    if (state.depotConfirmed) {
        onComplete();
    }
}
