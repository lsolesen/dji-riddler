// js/views/missions/mission-4.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

const DEFAULT_M4_STATE = {
    schema: 3,
    chosenNodes: [null, null, null], // Eisfeldt: [stage1, stage2, stage3]
    routeCleared: false,
    breakerCut: null,                // Thormod: "b_hall" | "b_farm" | "b_tower"
    lanternPost: null,               // Thormod: "l_front" | "l_back" | "l_track"
    gateOpened: false,
    selectedShipment: "alfa",        // Thormod Trin 2: aktivt valgt sending
    depotAssignments: {              // { d_barn: "alfa", ... }
        d_barn: null,
        d_tools: null,
        d_ski: null,
        d_ross: null,
        d_sauna: null,
        d_cabinet: null
    },
    schoolStowed: false,
    driverSignedOff: false
};

function loadM4State() {
    try {
        const raw = JSON.parse(localStorage.getItem('vih_m4_v9_state') || 'null');
        if (!raw || raw.schema !== 3) {
            return JSON.parse(JSON.stringify(DEFAULT_M4_STATE));
        }
        return {
            ...JSON.parse(JSON.stringify(DEFAULT_M4_STATE)),
            ...raw,
            depotAssignments: {
                ...DEFAULT_M4_STATE.depotAssignments,
                ...(raw.depotAssignments || {})
            }
        };
    } catch {
        return JSON.parse(JSON.stringify(DEFAULT_M4_STATE));
    }
}

export function initMission4(container, char, missionData, onComplete) {
    let state = loadM4State();

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Modstand'
                ? renderAmbulanceDriverView(missionData, state)
                : renderSchoolLookoutView(missionData, state)}
        </div>
    `;

    if (char.team === 'Modstand') {
        setupDriverM4(container, char, missionData, state, onComplete);
    } else {
        setupLookoutM4(container, char, missionData, state, onComplete);
    }
}

function hasRoadEdge(mission, idA, idB) {
    return mission.roadEdges.some(([a, b]) => (a === idA && b === idB) || (a === idB && b === idA));
}

// ==================== EISFELDT TRIN 1: MØRKLAGT KØREKORT (SVG) ====================
function renderInteractiveRoadMap(mission, state) {
    const lang = getLang();
    const startNode = mission.mapNodes[0];
    const s1 = mission.mapNodes.find(n => n.id === state.chosenNodes[0]);
    const s2 = mission.mapNodes.find(n => n.id === state.chosenNodes[1]);
    const s3 = mission.mapNodes.find(n => n.id === state.chosenNodes[2]);

    const nodeById = {};
    mission.mapNodes.forEach(n => { nodeById[n.id] = n; });

    const bgRoads = mission.roadEdges.map(([fromId, toId]) => {
        const a = nodeById[fromId];
        const b = nodeById[toId];
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#6c6658" stroke-width="2.2" stroke-dasharray="5,4" opacity="0.72"/>`;
    }).join('');

    let activeLine = `M ${startNode.x} ${startNode.y}`;
    if (s1) activeLine += ` L ${s1.x} ${s1.y}`;
    if (s1 && s2 && hasRoadEdge(mission, s1.id, s2.id)) activeLine += ` L ${s2.x} ${s2.y}`;
    if (s1 && s2 && s3 && hasRoadEdge(mission, s1.id, s2.id) && hasRoadEdge(mission, s2.id, s3.id)) {
        activeLine += ` L ${s3.x} ${s3.y}`;
    }

    const allThreeValid = Boolean(
        s1 && s2 && s3 &&
        hasRoadEdge(mission, s1.id, s2.id) &&
        hasRoadEdge(mission, s2.id, s3.id)
    );

    return `
        <div class="phase-card">
            <div class="phase-title-bar">
                <strong>🗺️ ${lang === 'da' ? 'MØRKLAGT KØREKORT: VEJLE ➔ JOMSBORG' : 'DARKENED ROAD MAP: VEJLE ➔ JOMSBORG'}</strong>
                ${(s1 || s2 || s3) ? `<button type="button" id="btn-clear-map" class="btn btn-sm btn-muted">${lang === 'da' ? 'Ryd rute' : 'Reset'}</button>` : ''}
            </div>

            <div class="m4-vehicle-strip">
                <span>🚑 <strong>FORD V8:</strong> ${mission.ambulanceSpecs.weight} • ${mission.ambulanceSpecs.width}</span>
                <small>${pick(mission.ambulanceSpecs.clearanceNote)}</small>
            </div>

            <div class="tactical-map-frame m4-night-map">
                <svg viewBox="0 0 580 336" class="tactical-map-svg" aria-label="Darkened road map">
                    <defs>
                        <linearGradient id="nightMapBg" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stop-color="#25282c"/>
                            <stop offset="100%" stop-color="#1b1e22"/>
                        </linearGradient>
                    </defs>

                    <!-- Mørklagt nattekort over Vejle Ådal, Fjord & Nørreskoven -->
                    <rect width="580" height="336" fill="url(#nightMapBg)"/>
                    <!-- Nørreskoven mod nordøst -->
                    <path d="M 255 0 L 580 0 L 580 225 L 295 195 Z" fill="#223127" opacity="0.75"/>
                    <text x="415" y="22" fill="#86a88e" font-size="10" font-family="monospace" font-weight="bold" letter-spacing="1.2">NØRRESKOVEN</text>
                    <!-- Vejle Å & Vejle Fjord mod syd -->
                    <path d="M 0 182 Q 145 168 258 228 T 580 322" fill="none" stroke="#364f66" stroke-width="12" opacity="0.78"/>
                    <text x="16" y="318" fill="#94a3b8" font-size="9.5" font-family="monospace">↑ NORD</text>

                    <!-- Forgrenet vejnet -->
                    ${bgRoads}

                    <!-- Aktiv optegnet rute -->
                    ${s1 ? `<path d="${activeLine}" fill="none" stroke="#f59e0b" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}

                    <!-- Startpunkt: Vejle Bydepot -->
                    <circle cx="${startNode.x}" cy="${startNode.y}" r="9" fill="#f59e0b" stroke="#141413" stroke-width="2"/>
                    <text x="${startNode.x}" y="${startNode.y + 23}" text-anchor="middle" fill="#f8fafc" font-size="9.2" font-weight="bold" font-family="monospace">${pick(startNode.label)}</text>

                    <!-- Klikbare vejpunkter -->
                    ${mission.mapNodes.filter(n => !n.isStart).map(n => {
                        const isPicked = state.chosenNodes.includes(n.id);
                        let reachable = true;
                        if (n.stage === 2 && s1 && !hasRoadEdge(mission, s1.id, n.id)) reachable = false;
                        if (n.stage === 3 && s2 && !hasRoadEdge(mission, s2.id, n.id)) reachable = false;

                        return `
                            <g class="map-node-group ${isPicked ? 'picked' : ''}" data-node-id="${n.id}" data-node-stage="${n.stage}"
                                style="cursor: ${reachable ? 'pointer' : 'not-allowed'}; opacity: ${reachable ? '1' : '0.42'};">
                                <rect x="${n.x - 55}" y="${n.y - 22}" width="110" height="43" rx="5"
                                    fill="${isPicked ? '#365314' : '#f5f0e1'}"
                                    stroke="${isPicked ? '#a3e635' : '#474339'}" stroke-width="2"/>
                                <text x="${n.x}" y="${n.y - 5}" text-anchor="middle"
                                    fill="${isPicked ? '#f7fee7' : '#1c1b18'}" font-size="9.2" font-weight="bold" font-family="monospace">${pick(n.tag)}</text>
                                <text x="${n.x}" y="${n.y + 10}" text-anchor="middle"
                                    fill="${isPicked ? '#d9f99d' : '#575246'}" font-size="8.2" font-family="Georgia, serif">${pick(n.sign)}</text>
                            </g>
                        `;
                    }).join('')}
                </svg>
            </div>

            <div style="margin-top: 11px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
                <span style="font-size: 0.82rem; color: #4a463d;">
                    ${allThreeValid
                        ? `<strong>${pick(s1.tag)} ➔ ${pick(s2.tag)} ➔ ${pick(s3.tag)}</strong>`
                        : (lang === 'da' ? 'Vælg en sammenhængende rute i 3 etaper uden om spærringer og patruljer' : 'Select a connected 3-stage route clear of roadblocks and patrols')}
                </span>
                <button type="button" id="btn-drive-map" class="btn btn-primary" ${allThreeValid ? '' : 'disabled'}>
                    ${lang === 'da' ? 'KØR MOD JOMSBORG ➔' : 'DRIVE TO JOMSBORG ➔'}
                </button>
            </div>
        </div>
    `;
}

// ==================== EISFELDT TRIN 2: VISUELT LASTRUM I FORD V8 (SVG) ====================
function renderAmbulanceCargoSvg(mission) {
    const lang = getLang();
    return `
        <div class="v8-cargo-frame">
            <svg viewBox="0 0 460 218" class="v8-cargo-svg" role="img" aria-label="Ford V8 Ambulance Cargo Bay">
                <defs>
                    <linearGradient id="v8Steel" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#2c3238"/>
                        <stop offset="100%" stop-color="#191d21"/>
                    </linearGradient>
                </defs>
                <rect width="460" height="218" rx="6" fill="url(#v8Steel)" stroke="#4b5563" stroke-width="2"/>
                <!-- Ambulance bagdørs-ramme -->
                <rect x="14" y="12" width="432" height="194" rx="4" fill="#14171a" stroke="#64748b" stroke-width="1.4"/>
                <text x="230" y="28" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="bold" font-family="monospace" letter-spacing="1">
                    ${lang === 'da' ? 'FORD V8 LASTRUM (ÅBNE BAGDØRE • KL. 21:24)' : 'FORD V8 CARGO BAY (REAR DOORS OPEN • 21:24)'}
                </text>

                <!-- SENDING ALFA: Lange trækasser til venstre/bund -->
                <g>
                    <rect x="24" y="40" width="252" height="72" rx="3" fill="#5c4328" stroke="#c8a97e" stroke-width="1.5"/>
                    <line x1="24" y1="64" x2="276" y2="64" stroke="#3b2916" stroke-width="1.2"/>
                    <line x1="24" y1="88" x2="276" y2="88" stroke="#3b2916" stroke-width="1.2"/>
                    <rect x="32" y="46" width="52" height="15" rx="2" fill="#1e1b18"/>
                    <text x="58" y="57" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="bold" font-family="monospace">ALFA</text>
                    <text x="92" y="57" fill="#fef3c7" font-size="9.5" font-weight="bold" font-family="monospace">
                        ${lang === 'da' ? '14 VÅBENKASSER' : '14 RIFLE CRATES'}
                    </text>
                    <text x="34" y="79" fill="#f8fafc" font-size="9" font-family="monospace">3,4 m³ • L: 145 cm</text>
                    <text x="34" y="102" fill="#e2e8f0" font-size="8.3" font-family="Georgia, serif">
                        ${lang === 'da' ? 'Tåler frost (-10°C) • Kræver tør plads' : 'Frost-proof (-10°C) • Dry storage'}
                    </text>
                </g>

                <!-- SENDING BETA: Tændmidler & fulminat nederst tv. -->
                <g>
                    <rect x="24" y="122" width="252" height="74" rx="3" fill="#4a2c24" stroke="#fca5a5" stroke-width="1.5"/>
                    <rect x="32" y="129" width="52" height="15" rx="2" fill="#291212"/>
                    <text x="58" y="140" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-weight="bold" font-family="monospace">BETA</text>
                    <text x="92" y="140" fill="#fee2e2" font-size="9.5" font-weight="bold" font-family="monospace">
                        ${lang === 'da' ? '4 KASSER FULMINAT' : '4 CRATES FULMINATE'}
                    </text>
                    <text x="34" y="162" fill="#f8fafc" font-size="9" font-family="monospace">0,5 m³ • L: 60 cm • 15–20°C</text>
                    <text x="34" y="183" fill="#fecaca" font-size="8.3" font-family="Georgia, serif">
                        ${lang === 'da' ? 'Tåler IKKE nattefrost eller vanddamp!' : 'NO frost and ZERO steam humidity!'}
                    </text>
                </g>

                <!-- SENDING GAMMA: Kortbølge-radiosender til højre -->
                <g>
                    <rect x="288" y="40" width="146" height="156" rx="4" fill="#26333d" stroke="#7dd3fc" stroke-width="1.5"/>
                    <rect x="298" y="48" width="60" height="15" rx="2" fill="#0f172a"/>
                    <text x="328" y="59" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-weight="bold" font-family="monospace">GAMMA</text>
                    <!-- Lille radioskive & gløderør-ikoner -->
                    <circle cx="332" cy="96" r="14" fill="#0f172a" stroke="#94a3b8" stroke-width="1.3"/>
                    <line x1="332" y1="96" x2="340" y2="87" stroke="#fde047" stroke-width="1.5"/>
                    <rect x="364" y="82" width="12" height="24" rx="5" fill="#1e293b" stroke="#fbbf24" stroke-width="1.1"/>
                    <rect x="384" y="82" width="12" height="24" rx="5" fill="#1e293b" stroke="#fbbf24" stroke-width="1.1"/>

                    <text x="298" y="130" fill="#e0f2fe" font-size="9.2" font-weight="bold" font-family="monospace">
                        ${lang === 'da' ? 'RADIOSENDER' : 'TRANSMITTER'}
                    </text>
                    <text x="298" y="147" fill="#f8fafc" font-size="8.6" font-family="monospace">0,08 m³ • Dybde 48 cm</text>
                    <text x="298" y="167" fill="#bae6fd" font-size="8.1" font-family="Georgia, serif">
                        ${lang === 'da' ? 'Skrøbelige gløderør:' : 'Fragile vacuum tubes:'}
                    </text>
                    <text x="298" y="182" fill="#bae6fd" font-size="8.1" font-weight="bold" font-family="Georgia, serif">
                        ${lang === 'da' ? 'Kræver støvtæt skab!' : 'Dust-tight cabinet only!'}
                    </text>
                </g>
            </svg>
        </div>
    `;
}

// ==================== THORMOD TRIN 1: SPEJDERKORT (SVG) + AKTIVT MØRKLÆGNINGSPANEL ====================
function renderScoutPatrolMapSvg() {
    const lang = getLang();
    return `
        <div class="scout-map-frame">
            <svg viewBox="0 0 540 248" class="scout-map-svg" role="img" aria-label="Spejderkort fra udkigsposterne">
                <rect width="540" height="248" rx="5" fill="#f2ebd9" stroke="#5b5344" stroke-width="2"/>
                <!-- Nørreskoven & Vejle Å på Thormods papirkort -->
                <path d="M 235 0 L 540 0 L 540 165 L 275 142 Z" fill="#dce3d1"/>
                <path d="M 0 138 Q 135 125 245 174 T 540 238" fill="none" stroke="#9bb2c2" stroke-width="9" opacity="0.7"/>

                <text x="14" y="20" fill="#3a3328" font-size="9.5" font-weight="bold" font-family="monospace" letter-spacing="0.7">
                    ${lang === 'da' ? 'UDKIGSKORT KL. 21:15 • TYSKE POSTER & LYSLINJER' : 'SCOUT MAP 21:15 • GERMAN POSTS & LIGHT CONES'}
                </text>

                <!-- 1. Tysk projektør på den sydøstlige asfaltbakke langs fjorden -->
                <polygon points="158,214 232,188 232,238" fill="#ef4444" opacity="0.26"/>
                <circle cx="155" cy="214" r="7" fill="#991b1b"/>
                <text x="152" y="234" text-anchor="middle" fill="#7f1d1d" font-size="8.4" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? '✕ GESTAPO-PROJEKTØR (Sydøst-bakke)' : '✕ SEARCHLIGHT (SE Asphalt Hill)'}
                </text>

                <!-- Nordlig stenbro fri -->
                <circle cx="155" cy="64" r="6" fill="#2f5e35"/>
                <text x="155" y="49" text-anchor="middle" fill="#1e3f22" font-size="8.4" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? '✓ MØRKLAGT STENBRO (Nord)' : '✓ DARK STONE BRIDGE (North)'}
                </text>
                <!-- Midterste træspang ubevogtet -->
                <circle cx="164" cy="140" r="5" fill="#57534e"/>
                <text x="164" y="127" text-anchor="middle" fill="#44403c" font-size="8" font-family="monospace">
                    ${lang === 'da' ? 'Træspang ubevogtet' : 'Timber bridge unguarded'}
                </text>

                <!-- 2. Tysk konvoj spærrer den midterste skovvej -->
                <rect x="278" y="114" width="72" height="22" rx="3" fill="#7f1d1d"/>
                <text x="314" y="128" text-anchor="middle" fill="#fee2e2" font-size="8" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? '✕ KONVOJ SPÆRRER' : '✕ TRUCK CONVOY'}
                </text>

                <!-- Rask Nielsens gård mod sydøst (gårdlygten lyser på markvejen!) -->
                <circle cx="318" cy="202" r="16" fill="#f59e0b" opacity="0.32"/>
                <rect x="311" y="195" width="14" height="14" rx="2" fill="#b45309"/>
                <text x="318" y="227" text-anchor="middle" fill="#78350f" font-size="8.2" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? '💡 NØRREMARKSGÅRDENS LYGTE TÆNDT!' : '💡 FARMYARD LAMP STILL ON!'}
                </text>

                <!-- 3. Motorcykelpatrulje ved Hovedporten mod nordøst -->
                <circle cx="458" cy="56" r="7" fill="#991b1b"/>
                <text x="452" y="41" text-anchor="middle" fill="#7f1d1d" font-size="8.3" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? '✕ PATRULJE VED PORT' : '✕ FRONT GATE PATROL'}
                </text>

                <!-- Skolens bygninger & indkørsler i skjul -->
                <rect x="442" y="116" width="76" height="40" rx="3" fill="#3c372e"/>
                <text x="480" y="135" text-anchor="middle" fill="#f5efe0" font-size="8.5" font-weight="bold" font-family="monospace">JOMSBORG</text>
                <text x="480" y="148" text-anchor="middle" fill="#d6cfc0" font-size="7.5" font-family="monospace">
                    ${lang === 'da' ? 'Sæt grøn lygte ved valgt spor' : 'Set green lantern at arrival'}
                </text>
            </svg>
        </div>
    `;
}

function renderAmbulanceDriverView(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.routeCleared ? `
                ${renderInteractiveRoadMap(mission, state)}
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Rute valgt ad Markvejen til Bagsporet — Vognens nummerplade: ${mission.plateCode}`
                        : `Route set via Farm Lane to Rear Track — Vehicle license plate: ${mission.plateCode}`}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>🚑 ${lang === 'da' ? 'AFLÆSNING FRA FORD V8-LASTRUMMET' : 'UNLOADING THE FORD V8 CARGO BAY'}</strong>
                    </div>

                    ${renderAmbulanceCargoSvg(mission)}

                    <div class="safe-container" style="margin-top: 14px;">
                        <div class="safe-header">
                            <h4>📝 ${lang === 'da' ? 'KONTAKTMAND FOR NØRREMARKSGÅRDENS HALMDEPOT' : 'CONTACT FOR NØRREMARKSGÅRDEN STRAW DEPOT'}</h4>
                            <p>${lang === 'da'
                                ? 'Indtast navnet på den kommende medforstander (pr. 1. maj) fra depot-følgesedlen, når lastrummet er tømt:'
                                : 'Enter the incoming co-principal\'s name (as of May 1) from the depot slip once the cargo is stowed:'}</p>
                        </div>
                        ${!state.driverSignedOff ? `
                            <div class="safe-keypad">
                                <input type="text" id="m4-receipt-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                    placeholder="${lang === 'da' ? 'KONTAKTNAVN...' : 'CONTACT NAME...'}" class="safe-input safe-input-word">
                                <button type="button" id="btn-driver-signoff" class="btn btn-primary">${lang === 'da' ? 'SEND VOGN RETUR' : 'DISPATCH VAN'}</button>
                            </div>
                        ` : `
                            <div class="safe-opened-box fade-in">
                                <div class="stamp-reveal">
                                    <span class="stamp-title">${lang === 'da' ? 'HALMDEPOT SIKRET HOS:' : 'STRAW DEPOT SECURED WITH:'}</span>
                                    <div class="big-stamp" style="color: #86efac; border-color: #86efac;">RASK NIELSEN</div>
                                </div>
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

    if (!state.gateOpened) {
        return `
            <div class="dossier-workstation">
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>🔭 ${lang === 'da' ? 'UDKIGSPOST & MØRKLÆGNING VED SKOLEN' : 'SCHOOL LOOKOUT & BLACKOUT PANEL'}</strong>
                    </div>

                    ${renderScoutPatrolMapSvg()}

                    <div class="blackout-controls-box">
                        <div class="blackout-group">
                            <span class="blackout-group-label">1. ${lang === 'da'
                                ? 'SLUK UDENDØRS LYSKREDS PÅ AMBULANCENS VEJ:'
                                : 'CUT OUTDOOR LIGHT CIRCUIT ON AMBULANCE ROUTE:'}</span>
                            <div class="blackout-btn-grid">
                                ${mission.blackoutBreakers.map(b => {
                                    const active = state.breakerCut === b.id;
                                    return `
                                        <button type="button" class="blackout-switch-btn ${active ? 'is-cut' : ''}" data-breaker-id="${b.id}">
                                            <strong>${active ? '🔌 SLUKKET: ' : '💡 '}${pick(b.label)}</strong>
                                            <small>${pick(b.sub)}</small>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>

                        <div class="blackout-group" style="margin-top: 10px;">
                            <span class="blackout-group-label">2. ${lang === 'da'
                                ? 'PLACÉR GRØN SKÆRMLYGTE VED ANKOMSTPUNKTET:'
                                : 'PLACE GREEN HOODED LANTERN AT ARRIVAL POINT:'}</span>
                            <div class="lantern-btn-row">
                                ${mission.lanternPosts.map(lp => {
                                    const active = state.lanternPost === lp.id;
                                    return `
                                        <button type="button" class="lantern-choice-btn ${active ? 'is-lit' : ''}" data-lantern-id="${lp.id}">
                                            ${active ? '🟢 ' : '⚪ '}${pick(lp.label)}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>

                        <div class="blackout-group" style="margin-top: 11px;">
                            <span class="blackout-group-label">3. ${lang === 'da'
                                ? 'LUK VOGNEN IND PÅ DEN ANKOMNE AMBULANCES NUMMERPLADE:'
                                : 'ADMIT VEHICLE USING THE ARRIVING AMBULANCE LICENSE PLATE:'}</span>
                            <div class="stamp-input-group">
                                <input type="text" id="m4-plate-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                    placeholder="${lang === 'da' ? 'NUMMERPLADE (FX V 0000)...' : 'LICENSE PLATE...'}">
                                <button type="button" id="btn-open-m4-gate" class="btn btn-primary">${lang === 'da' ? 'LUK IND' : 'ADMIT'}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ==================== THORMOD TRIN 2: VISUEL 5-MINUTTERS DEPOT-FORDELING ====================
    const placedShipments = Object.values(state.depotAssignments).filter(Boolean);
    const activeShipObj = mission.shipments.find(s => s.id === state.selectedShipment) || mission.shipments[0];

    return `
        <div class="dossier-workstation">
            <div class="step-done-strip">
                <span>✓ ${lang === 'da'
                    ? 'Gårdlygten slukket & grøn lygte sat ved Bagsporet — Ambulance V 4192 holder klar!'
                    : 'Farm lamp cut & green lantern at Rear Track — Ambulance V 4192 ready!'}</span>
            </div>

            <div class="phase-card fade-in" style="margin-top: 12px;">
                <div class="phase-title-bar">
                    <strong>🏠 ${lang === 'da' ? 'SKOLENS 6 GEMMESTEDER (5 MIN. FØR GESTAPO)' : '6 SCHOOL HIDING SPOTS (5 MINS BEFORE GESTAPO)'}</strong>
                    ${!state.schoolStowed ? `
                        <button type="button" id="btn-clear-m4-depots" class="btn btn-sm btn-muted" ${placedShipments.length === 0 ? 'disabled' : ''}>
                            ${lang === 'da' ? 'Ryd' : 'Clear'}
                        </button>
                    ` : ''}
                </div>

                ${!state.schoolStowed ? `
                    <p class="small-instrux" style="margin: 0 0 8px;">
                        ${lang === 'da'
                            ? 'Vælg en sending og klik den ind i det eneste depot, der overholder både længde, rumfang, temperatur og tæthed fra ambulancens lastrum:'
                            : 'Select a shipment and tap the only depot matching its length, volume, temperature, and dust/steam limits from the ambulance cargo bay:'}
                    </p>

                    <div class="shipment-selector-bar">
                        ${mission.shipments.map(sh => {
                            const isSelected = state.selectedShipment === sh.id;
                            const isPlaced = placedShipments.includes(sh.id);
                            return `
                                <button type="button"
                                    class="shipment-pill-btn ${isSelected ? 'is-selected' : ''} ${isPlaced ? 'is-placed' : ''}"
                                    data-ship-id="${sh.id}">
                                    <strong>📦 ${sh.badge}</strong>
                                    <span>${isPlaced ? '✓ Placeret' : (lang === 'da' ? 'Vælg' : 'Select')}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    <div class="depot-blueprint-grid">
                        ${mission.depotCards.map(dep => {
                            const assignedId = state.depotAssignments[dep.id];
                            const assignedShip = assignedId ? mission.shipments.find(s => s.id === assignedId) : null;
                            return `
                                <div class="depot-map-tile ${assignedShip ? 'has-cargo' : ''}" data-depot-id="${dep.id}">
                                    <div class="depot-tile-top">
                                        <strong class="depot-tile-name">${pick(dep.name)}</strong>
                                        ${assignedShip
                                            ? `<button type="button" class="room-tile-clear" data-clear-depot="${dep.id}" aria-label="Fjern">&times;</button>`
                                            : `<span class="depot-zone-tag">${pick(dep.zone)}</span>`}
                                    </div>
                                    <div class="depot-metrics-line">${pick(dep.metrics)}</div>
                                    <div class="depot-slot-footer">
                                        ${assignedShip
                                            ? `<span class="depot-assigned-badge">📦 ${pick(assignedShip.shortLabel)}</span>`
                                            : `<span class="depot-drop-prompt">+ ${lang === 'da' ? `Læg ${activeShipObj.badge} her` : `Place ${activeShipObj.badge}`}</span>`}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <div style="margin-top: 12px; text-align: right;">
                        <button type="button" id="btn-verify-m4" class="btn btn-primary" ${placedShipments.length === 3 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'LÅS ALLE DEPOTER ➔' : 'LOCK ALL DEPOTS ➔'}
                        </button>
                    </div>
                ` : `
                    <div class="resolution-box unlocked fade-in" style="margin-top: 10px;">
                        <div class="clue-content">
                            <h4>✓ ${lang === 'da' ? 'HELE LASTEN ER SKJULT PÅ UNDER 5 MINUTTER!' : 'ENTIRE CARGO CONCEALED IN UNDER 5 MINUTES!'}</h4>
                            <p>${lang === 'da' ? 'Følgeseddel for halmdepotet (kommende medforstander på Nørremarksgården pr. 1. maj):' : 'Depot slip for the straw cache (incoming co-principal at Nørremarksgården as of May 1):'}</p>
                            <div class="secret-box text-center">
                                <strong class="big-code">${mission.receiptSignoff}</strong>
                            </div>
                        </div>
                    </div>
                `}
            </div>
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

            if (stg === 1 && state.chosenNodes[0] && !hasRoadEdge(mission, state.chosenNodes[0], id)) {
                return;
            }
            if (stg === 2 && state.chosenNodes[1] && !hasRoadEdge(mission, state.chosenNodes[1], id)) {
                return;
            }

            state.chosenNodes[stg] = id;
            // Nulstil efterfølgende led hvis de ikke længere har vejforbindelse
            if (stg === 0 && state.chosenNodes[1] && !hasRoadEdge(mission, id, state.chosenNodes[1])) {
                state.chosenNodes[1] = null;
                state.chosenNodes[2] = null;
            }
            if (stg <= 1 && state.chosenNodes[1] && state.chosenNodes[2] && !hasRoadEdge(mission, state.chosenNodes[1], state.chosenNodes[2])) {
                state.chosenNodes[2] = null;
            }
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
                    ? "RUTEN ER SPÆRRET ELLER UFARBAR! Ambulancen mødte enten patruljer, en for svag bro, en smal hulvej eller bløde slagger – ruten nulstilles."
                    : "ROUTE BLOCKED OR IMPASSABLE! Hit a patrol, weak bridge, narrow lane, or soft cinders — resetting map.");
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
                    ? "Ukendt navn på depot-følgesedlen."
                    : "Unrecognized name on the depot slip.");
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

    container.querySelectorAll('[data-breaker-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.breakerCut = btn.getAttribute('data-breaker-id');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-lantern-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.lanternPost = btn.getAttribute('data-lantern-id');
            saveAndRefresh();
        });
    });

    const gateBtn = container.querySelector('#btn-open-m4-gate');
    if (gateBtn) {
        gateBtn.addEventListener('click', () => {
            const val = container.querySelector('#m4-plate-input').value;
            const plateOk = matchesCode(val, mission.validPlateCodes);
            const breakerOk = state.breakerCut === mission.expectedBreaker;
            const lanternOk = state.lanternPost === mission.expectedLantern;

            if (plateOk && breakerOk && lanternOk) {
                state.gateOpened = true;
                saveAndRefresh();
            } else if (!plateOk) {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert nummerplade ved bagdøren."
                    : "Incorrect license plate at the rear entrance.");
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FARLIG INDKØRSEL! Enten lyser gårdlygten stadig på ambulancens vej, eller skærmlygten står ved et forkert indkørselsspor!"
                    : "UNSAFE ARRIVAL! Either the farmyard lamp still exposes the route, or the green lantern is at the wrong entrance!");
            }
        });
    }

    container.querySelectorAll('[data-ship-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.selectedShipment = btn.getAttribute('data-ship-id');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-clear-depot]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const depId = btn.getAttribute('data-clear-depot');
            state.depotAssignments[depId] = null;
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-depot-id]').forEach(tile => {
        tile.addEventListener('click', () => {
            const depId = tile.getAttribute('data-depot-id');
            const shipId = state.selectedShipment;
            if (!shipId) return;

            // Fjern sendingen fra eventuelt tidligere depot
            Object.keys(state.depotAssignments).forEach(k => {
                if (state.depotAssignments[k] === shipId) {
                    state.depotAssignments[k] = null;
                }
            });
            state.depotAssignments[depId] = shipId;

            // Auto-vælg næste uplacerede sending så det glider hurtigt på mobil
            const placedAfter = Object.values(state.depotAssignments).filter(Boolean);
            const nextUnplaced = mission.shipments.find(s => !placedAfter.includes(s.id));
            if (nextUnplaced) {
                state.selectedShipment = nextUnplaced.id;
            }
            saveAndRefresh();
        });
    });

    const clearDepotsBtn = container.querySelector('#btn-clear-m4-depots');
    if (clearDepotsBtn) {
        clearDepotsBtn.addEventListener('click', () => {
            state.depotAssignments = { ...DEFAULT_M4_STATE.depotAssignments };
            saveAndRefresh();
        });
    }

    const verifyBtn = container.querySelector('#btn-verify-m4');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const allMatch = mission.depotCards.every(dep =>
                (state.depotAssignments[dep.id] || null) === dep.expectedShipment
            );
            if (allMatch) {
                state.schoolStowed = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FEJL I DEPOTFORDELINGEN! En sending kan enten ikke komme ind ad lugen, fylder for meget, eller tager skade af frost, damp eller halmstøv!"
                    : "DEPOT MISMATCH! At least one shipment won't fit through the hatch, exceeds volume, or suffers frost, steam, or dust damage!");
            }
        });
    }

    if (state.schoolStowed) {
        onComplete();
    }
}
