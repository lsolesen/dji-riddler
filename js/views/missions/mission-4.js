// js/views/missions/mission-4.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission4(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m4_v9_state') || JSON.stringify({
        chosenNodes: [null, null, null], // [stage1, stage2, stage3]
        routeCleared: false,
        gateOpened: false,
        schoolStowed: false,
        driverSignedOff: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Modstand' ? renderAmbulanceDriverView(missionData, state) : renderSchoolLookoutView(missionData, state)}
        </div>
    `;

    if (char.team === 'Modstand') {
        setupDriverM4(container, char, missionData, state, onComplete);
    } else {
        setupLookoutM4(container, char, missionData, state, onComplete);
    }
}

function renderInteractiveRoadMap(mission, state) {
    const lang = getLang();
    const s1 = mission.mapNodes.find(n => n.id === state.chosenNodes[0]);
    const s2 = mission.mapNodes.find(n => n.id === state.chosenNodes[1]);
    const s3 = mission.mapNodes.find(n => n.id === state.chosenNodes[2]);
    const startNode = mission.mapNodes[0];

    // Tegn valgt rutelinje dynamisk på kortet
    let activeLine = `M ${startNode.x} ${startNode.y}`;
    if (s1) activeLine += ` L ${s1.x} ${s1.y}`;
    if (s1 && s2) activeLine += ` L ${s2.x} ${s2.y}`;
    if (s1 && s2 && s3) activeLine += ` L ${s3.x} ${s3.y}`;

    const stage1Nodes = mission.mapNodes.filter(n => n.stage === 1);
    const stage2Nodes = mission.mapNodes.filter(n => n.stage === 2);
    const stage3Nodes = mission.mapNodes.filter(n => n.stage === 3);

    let bgRoads = '';
    stage1Nodes.forEach(a => {
        bgRoads += `<line x1="${startNode.x}" y1="${startNode.y}" x2="${a.x}" y2="${a.y}" stroke="#8c826d" stroke-width="2.2" stroke-dasharray="5,4"/>`;
        stage2Nodes.forEach(b => {
            if (Math.abs(a.y - b.y) < 130) {
                bgRoads += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#8c826d" stroke-width="2.2" stroke-dasharray="5,4"/>`;
            }
        });
    });
    // Sikr at n1_north også har vej ned til n2_east!
    bgRoads += `<line x1="175" y1="95" x2="335" y2="255" stroke="#8c826d" stroke-width="2.2" stroke-dasharray="5,4"/>`;
    stage2Nodes.forEach(b => {
        stage3Nodes.forEach(c => {
            bgRoads += `<line x1="${b.x}" y1="${b.y}" x2="${c.x}" y2="${c.y}" stroke="#8c826d" stroke-width="2.2" stroke-dasharray="5,4"/>`;
        });
    });

    const allThreePicked = Boolean(s1 && s2 && s3);

    return `
        <div class="phase-card">
            <div class="phase-title-bar">
                <strong>🗺️ ${lang === 'da' ? 'MØRKLAGT KØREKORT: VEJLE ➔ JOMSBORG' : 'DARKENED ROAD MAP: VEJLE ➔ JOMSBORG'}</strong>
                ${(s1 || s2 || s3) ? `<button type="button" id="btn-clear-map" class="btn btn-sm btn-muted">${lang === 'da' ? 'Nulstil kort' : 'Reset map'}</button>` : ''}
            </div>

            <div class="tactical-map-frame">
                <svg viewBox="0 0 575 330" class="tactical-map-svg" aria-label="Road map">
                    <!-- Baggrund: Skov mod nordøst, Vejle Å i midten og Fjord mod sydøst -->
                    <rect width="575" height="330" fill="#e8e1cc"/>
                    <path d="M 270 0 L 575 0 L 575 215 L 310 190 Z" fill="#d5decb" opacity="0.7"/>
                    <text x="415" y="24" fill="#4f6349" font-size="11" font-family="monospace" font-weight="bold">NØRRESKOVEN</text>
                    <path d="M 0 195 Q 150 175 260 225 T 575 315" fill="none" stroke="#9ab3c4" stroke-width="10" opacity="0.65"/>
                    <text x="16" y="295" fill="#5e5748" font-size="11" font-family="monospace">↑ NORD</text>

                    <!-- Vejnet -->
                    ${bgRoads}

                    <!-- Aktiv optegnet rute -->
                    ${s1 ? `<path d="${activeLine}" fill="none" stroke="#8a241c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}

                    <!-- Startpunkt: Vejle Bydepot -->
                    <circle cx="${startNode.x}" cy="${startNode.y}" r="9" fill="#23221f"/>
                    <text x="${startNode.x - 42}" y="${startNode.y + 24}" fill="#23221f" font-size="10" font-weight="bold" font-family="monospace">${pick(startNode.label)}</text>

                    <!-- Klikbare vejpunkter -->
                    ${mission.mapNodes.filter(n => !n.isStart).map(n => {
                        const isPicked = state.chosenNodes.includes(n.id);
                        return `
                            <g class="map-node-group ${isPicked ? 'picked' : ''}" data-node-id="${n.id}" data-node-stage="${n.stage}" style="cursor: pointer;">
                                <rect x="${n.x - 52}" y="${n.y - 22}" width="104" height="42" rx="5"
                                    fill="${isPicked ? '#2f4f30' : '#fcfaf2'}"
                                    stroke="${isPicked ? '#182b19' : '#3b3a36'}" stroke-width="2"/>
                                <text x="${n.x}" y="${n.y - 5}" text-anchor="middle"
                                    fill="${isPicked ? '#ffffff' : '#1c1b18'}" font-size="9.5" font-weight="bold" font-family="monospace">${n.tag}</text>
                                <text x="${n.x}" y="${n.y + 10}" text-anchor="middle"
                                    fill="${isPicked ? '#d9f2d9' : '#575246'}" font-size="8.3" font-family="Georgia, serif">${pick(n.sign)}</text>
                            </g>
                        `;
                    }).join('')}
                </svg>
            </div>

            <div style="margin-top: 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
                <span style="font-size: 0.84rem; color: #4a463d;">
                    ${allThreePicked
                        ? `<strong>${s1.tag} ➔ ${s2.tag} ➔ ${s3.tag}</strong>`
                        : (lang === 'da' ? 'Tryk på ét vejpunkt i hver af de 3 kolonner på kortet' : 'Tap one waypoint in each of the 3 map columns')}
                </span>
                <button type="button" id="btn-drive-map" class="btn btn-primary" ${allThreePicked ? '' : 'disabled'}>
                    ${lang === 'da' ? 'START AMBULANCEN ➔' : 'DRIVE ROUTE ➔'}
                </button>
            </div>
        </div>
    `;
}

function renderAmbulanceDriverView(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.routeCleared ? `
                <div class="weather-clue-banner">
                    🚑 ${lang === 'da'
                        ? 'FORD V8 AMBULANCE: Totalvægt m. last: <strong>2,9 tons</strong> • Bredde over skærme: <strong>1,95 m</strong>'
                        : 'FORD V8 AMBULANCE: Loaded weight: <strong>2.9 tons</strong> • Total width: <strong>1.95 m</strong>'}
                </div>
                ${renderInteractiveRoadMap(mission, state)}
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Ankommet bag Jomsborg! Meld vognens nummerplade til Thormod: ${mission.plateCode}`
                        : `Arrived behind Jomsborg! Give Thormod the license plate: ${mission.plateCode}`}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>📦 ${lang === 'da' ? 'FRAGTSEDLEN BAGI AMBULANCEN' : 'CARGO MANIFEST IN AMBULANCE'}</strong>
                    </div>

                    <div class="dossiers-list">
                        ${mission.ambulanceCrates.map(cr => `
                            <div class="officer-dossier-card">
                                <strong>${pick(cr.title)}</strong>
                                <p class="officer-intel" style="margin: 4px 0 0;">${pick(cr.detail)}</p>
                            </div>
                        `).join('')}
                    </div>

                    <div class="safe-container" style="margin-top: 14px;">
                        <div class="safe-header">
                            <h4>📝 ${lang === 'da' ? 'KVITTERING FOR MODTAGET DEPOT' : 'DEPOT HANDOFF RECEIPT'}</h4>
                            <p>${lang === 'da'
                                ? 'Indtast navnet på den medforstander, der kvitterer for kasserne på Thormods skærm:'
                                : 'Enter the co-principal\'s name revealed on Thormod\'s receipt:'}</p>
                        </div>
                        ${!state.driverSignedOff ? `
                            <div class="safe-keypad">
                                <input type="text" id="m4-receipt-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                    placeholder="${lang === 'da' ? 'KVITTERINGSNAVN...' : 'RECEIPT NAME...'}" class="safe-input safe-input-word">
                                <button type="button" id="btn-driver-signoff" class="btn btn-primary">${lang === 'da' ? 'AFSLUT KØRSEL' : 'FINISH RUN'}</button>
                            </div>
                        ` : `
                            <div class="approved-banner fade-in">
                                ✓ ${lang === 'da' ? 'AMBULANCEN ER TØMT OG SENDT RETUR I TIDE!' : 'AMBULANCE UNLOADED AND DISPATCHED IN TIME!'}
                            </div>
                        `}
                    </div>
                </div>
            `}
        </div>
    `;
}

function renderSchoolLookoutView(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.gateOpened ? `
                <div class="dossiers-list">
                    <span class="calc-box-title">🔭 ${lang === 'da' ? 'SPEJDERMELDINGER FRA VEJLE & SKOVBRYNET:' : 'LOOKOUT REPORTS FROM VEJLE & FOREST EDGE:'}</span>
                    ${mission.lookoutReports.map(r => `
                        <div class="officer-dossier-card">
                            <div class="officer-header"><strong>${pick(r.area)}</strong></div>
                            <p class="officer-intel">${pick(r.report)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="phase-card" style="margin-top: 14px;">
                    <div class="phase-title-bar">
                        <strong>🔦 ${lang === 'da' ? 'BAGDØREN VED JOMSBORG' : 'JOMSBORG BACK GATE'}</strong>
                    </div>
                    <div class="stamp-input-group">
                        <input type="text" id="m4-plate-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'ANKOMMEN VOGNS NUMMERPLADE...' : 'ARRIVING VEHICLE PLATE...'}">
                        <button type="button" id="btn-open-m4-gate" class="btn btn-primary">${lang === 'da' ? 'LUK IND' : 'OPEN GATE'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? 'Ambulance V 4192 lukket ind bag Jomsborg – 5 min. før Gestapo!'
                        : 'Ambulance V 4192 admitted behind Jomsborg — 5 mins ahead of Gestapo!'}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>🏠 ${lang === 'da' ? 'SKOLENS MULIGE GEMMESTEDER' : 'AVAILABLE SCHOOL HIDING SPOTS'}</strong>
                    </div>

                    <div class="dossiers-list">
                        ${mission.hidingSpots.map(sp => `
                            <div class="officer-dossier-card">
                                <strong>${pick(sp.name)}</strong>
                                <p class="officer-intel" style="margin: 4px 0 0;">${pick(sp.spec)}</p>
                            </div>
                        `).join('')}
                    </div>

                    ${!state.schoolStowed ? `
                        <p class="small-instrux" style="margin-top: 12px;">${lang === 'da'
                            ? 'Indtast de 3 depot-cifre i rækkefølgen Alfa – Beta – Gamma:'
                            : 'Enter the 3 depot digits in order Alpha – Beta – Gamma:'}</p>
                        <div class="safe-keypad">
                            <input type="text" inputmode="numeric" pattern="[0-9]*" id="m4-code-input" maxlength="3" placeholder="000" class="safe-input">
                            <button type="button" id="btn-verify-m4" class="btn btn-primary">${lang === 'da' ? 'FORDEL KASSERNE' : 'STOW CRATES'}</button>
                        </div>
                    ` : `
                        <div class="resolution-box unlocked fade-in" style="margin-top: 14px;">
                            <div class="clue-content">
                                <h4>✓ ${lang === 'da' ? 'ALLE VÅBEN & RADIOSENDER ER SKJULT!' : 'ALL WEAPONS & TRANSMITTER CONCEALED!'}</h4>
                                <p>${lang === 'da' ? 'Underskrift på modtagelseskvitteringen til ambulanceføreren:' : 'Signature on the handoff receipt for the ambulance driver:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">${mission.receiptSignoff}</strong>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function setupDriverM4(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m4_v9_state', JSON.stringify(state));
        initMission4(container, char, mission, onComplete);
    };

    container.querySelectorAll('.map-node-group').forEach(g => {
        g.addEventListener('click', () => {
            const id = g.getAttribute('data-node-id');
            const stg = parseInt(g.getAttribute('data-node-stage'), 10) - 1;
            state.chosenNodes[stg] = id;
            saveAndRefresh();
        });
    });

    const clearMapBtn = container.querySelector('#btn-clear-map');
    if (clearMapBtn) {
        clearMapBtn.addEventListener('click', () => {
            state.chosenNodes = [null, null, null];
            saveAndRefresh();
        });
    }

    const driveBtn = container.querySelector('#btn-drive-map');
    if (driveBtn) {
        driveBtn.addEventListener('click', () => {
            const ok = mission.correctPath.every((id, idx) => state.chosenNodes[idx] === id);
            if (ok) {
                state.routeCleared = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "RUTEN ER SPÆRRET ELLER UFARBAR! Ambulancen mødte enten patruljer, en for svag bro eller en for smal vej – ruten nulstilles."
                    : "ROUTE BLOCKED OR IMPASSABLE! Hit a patrol, weak bridge, or narrow wall — resetting map.");
                state.chosenNodes = [null, null, null];
                saveAndRefresh();
            }
        });
    }

    const signBtn = container.querySelector('#btn-driver-signoff');
    if (signBtn) {
        signBtn.addEventListener('click', () => {
            const val = container.querySelector('#m4-receipt-input').value;
            if (matchesCode(val, mission.validReceiptWords)) {
                state.driverSignedOff = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Ukendt kvitteringsnavn."
                    : "Unrecognized receipt name.");
            }
        });
    }

    if (state.driverSignedOff) {
        onComplete();
    }
}

function setupLookoutM4(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m4_v9_state', JSON.stringify(state));
        initMission4(container, char, mission, onComplete);
    };

    const gateBtn = container.querySelector('#btn-open-m4-gate');
    if (gateBtn) {
        gateBtn.addEventListener('click', () => {
            const val = container.querySelector('#m4-plate-input').value;
            if (matchesCode(val, mission.validPlateCodes)) {
                state.gateOpened = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert nummerplade ved bagdøren."
                    : "Incorrect license plate at the back gate.");
            }
        });
    }

    const verifyBtn = container.querySelector('#btn-verify-m4');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const val = container.querySelector('#m4-code-input').value.trim();
            if (val === mission.finalManifestCode) {
                state.schoolStowed = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Ugyldig depotfordeling – udstyret tager skade eller kan ikke være der."
                    : "Invalid depot assignment — equipment won't fit or will be damaged.");
            }
        });
    }

    if (state.schoolStowed) {
        onComplete();
    }
}
