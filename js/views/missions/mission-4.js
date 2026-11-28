// js/views/missions/mission-4.js
import { showNotice } from '../../app.js';
import { getLang, pick } from '../../i18n.js';

export function initMission4(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m4_v4_state') || JSON.stringify({
        selectedRoutes: { 1: null, 2: null, 3: null },
        routeCleared: false,
        manifestVerified: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Modstand' ? renderAmbulanceView(missionData, state) : renderSchoolUnloadView(missionData, state)}
        </div>
    `;

    setupM4Interactions(container, char, missionData, state, onComplete);
}

function renderRouteSection(mission, state, isModstand) {
    const lang = getLang();
    return `
        <div class="phase-card ${state.routeCleared ? 'phase-solved' : ''}">
            <div class="phase-title-bar">
                <strong>🚑 ${lang === 'da' ? 'TRIN 1: RUTEN GENNEM VEJLE & NØRRESKOVEN' : 'STEP 1: ROUTE THROUGH VEJLE & NØRRESKOVEN'}</strong>
                ${state.routeCleared ? `<span class="badge-ok">✓ ${lang === 'da' ? 'ANKOMMET' : 'ARRIVED'}</span>` : ''}
            </div>

            ${!state.routeCleared ? `
                <p class="small-instrux">${isModstand
                    ? (lang === 'da' ? 'Du sidder bag rattet og ser vejens tilstand. Kryds med Thormods patrulje-meldinger og vælg de 3 sikre etaper:' : 'You are behind the wheel seeing road conditions. Cross-check with Thormod\'s patrol intel and pick the 3 safe stages:')
                    : (lang === 'da' ? 'Du holder udkig ved skolen og ser de tyske patruljer. Kryds med Eisfeldts vejforhold i ambulancen og vælg de 3 sikre etaper:' : 'You are on lookout spotting German patrols. Cross-check with Eisfeldt\'s road conditions and pick the 3 safe stages:')}</p>

                <div class="stages-grid">
                    ${mission.routes.map(r => {
                        const list = isModstand ? r.resistanceChoices : r.schoolIntel;
                        return `
                            <div class="stage-card">
                                <span class="stage-tag">${pick(r.title)}</span>
                                <div class="stage-options">
                                    ${list.map(c => `
                                        <button type="button" class="route-btn ${state.selectedRoutes[r.stage] === c.id ? 'active' : ''}"
                                            data-stage="${r.stage}" data-choice="${c.id}">
                                            <strong>${pick(c.name)}</strong>
                                            <small class="route-neutral-note">
                                                ${pick(isModstand ? c.note : c.status)}
                                            </small>
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <div style="margin-top: 12px; text-align: right;">
                    <button type="button" id="btn-confirm-route" class="btn btn-primary">
                        ${lang === 'da' ? 'KØR DEN VALGTE RUTE ➔' : 'DRIVE SELECTED ROUTE ➔'}
                    </button>
                </div>
            ` : `
                <p class="solved-note">✓ ${lang === 'da'
                    ? 'Ambulancen svinger ind bag det lave murstenshus Jomsborg – kun 5 minutter før Gestapo når det gamle depot i Vejle!'
                    : 'The ambulance pulls up behind single-story Jomsborg — just 5 minutes before the Gestapo hits the town cache!'}</p>
            `}
        </div>
    `;
}

function renderAmbulanceView(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${renderRouteSection(mission, state, true)}

            <div class="phase-card ${state.routeCleared ? '' : 'locked-phase'}" style="margin-top: 16px;">
                <div class="phase-title-bar">
                    <strong>📦 ${lang === 'da' ? 'TRIN 2: LYNSORTERING AF DE 3 KASSER (5 MIN!)' : 'STEP 2: RAPID UNLOAD OF THE 3 CRATES (5 MINS!)'}</strong>
                </div>

                ${state.routeCleared ? `
                    <p class="small-instrux">${lang === 'da'
                        ? 'Læs kravene til Kasse 1, 2 og 3 op for Thormod. Han finder det rigtige depot-ciffer til hver kasse hos Svend Aage Thomsen. Indtast den 3-cifrede depotkode i rækkefølgen Kasse 1–2–3:'
                        : 'Read the storage needs for Crates 1, 2, and 3 to Thormod. Enter the 3-digit depot code matching Crate 1–2–3:'}</p>

                    <div class="dossiers-list">
                        ${mission.ambulanceCrates.map(cr => `
                            <div class="officer-dossier-card">
                                <strong>${pick(cr.title)}</strong>
                                <p class="officer-intel" style="margin: 4px 0 0;">${pick(cr.detail)}</p>
                            </div>
                        `).join('')}
                    </div>

                    ${!state.manifestVerified ? `
                        <div class="safe-keypad" style="margin-top: 14px;">
                            <input type="text" inputmode="numeric" pattern="[0-9]*" id="m4-code-input" maxlength="3" placeholder="000" class="safe-input">
                            <button type="button" id="btn-verify-m4" class="btn btn-primary">${lang === 'da' ? 'GEM LASTEN VÆK' : 'STOW CARGO'}</button>
                        </div>
                    ` : `
                        <div class="approved-banner fade-in" style="margin-top: 14px;">
                            ✓ ${lang === 'da'
                                ? 'VÅBEN & RADIOSENDER SIKRET! Radiosenderen gemmes tørt væk, indtil kapitulationen kommer.'
                                : 'WEAPONS & TRANSMITTER SECURED! The radio transmitter is locked safely away until capitulation.'}
                        </div>
                    `}
                ` : `
                    <div class="locked-phase-msg">🔒 ${lang === 'da' ? 'Navigér først ambulancen sikkert frem til Jomsborg.' : 'Navigate the ambulance safely to Jomsborg first.'}</div>
                `}
            </div>
        </div>
    `;
}

function renderSchoolUnloadView(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${renderRouteSection(mission, state, false)}

            <div class="phase-card ${state.routeCleared ? '' : 'locked-phase'}" style="margin-top: 16px;">
                <div class="phase-title-bar">
                    <strong>🏠 ${lang === 'da' ? 'TRIN 2: SKOLENS 4 MULIGE GEMMESTEDER' : 'STEP 2: THE SCHOOL\'S 4 HIDING SPOTS'}</strong>
                </div>

                ${state.routeCleared ? `
                    <p class="small-instrux">${lang === 'da'
                        ? 'Hør Eisfeldts beskrivelse af Kasse 1, Kasse 2 og Kasse 3 fra ambulancen. Match hver kasse med det rigtige gemmested herunder, og tast de 3 depot-cifre i rækkefølge:'
                        : 'Listen to Eisfeldt\'s description of Crates 1, 2, and 3. Match each crate to the proper hiding spot below and enter the 3 depot digits in order:'}</p>

                    <div class="dossiers-list">
                        ${mission.hidingSpots.map(sp => `
                            <div class="officer-dossier-card">
                                <strong>${pick(sp.name)}</strong>
                                <p class="officer-intel" style="margin: 4px 0 0;">${pick(sp.spec)}</p>
                            </div>
                        `).join('')}
                    </div>

                    ${!state.manifestVerified ? `
                        <div class="safe-keypad" style="margin-top: 14px;">
                            <input type="text" inputmode="numeric" pattern="[0-9]*" id="m4-code-input" maxlength="3" placeholder="000" class="safe-input">
                            <button type="button" id="btn-verify-m4" class="btn btn-primary">${lang === 'da' ? ' KVITTÉR MODTAGELSE' : 'CONFIRM RECEIPT'}</button>
                        </div>
                    ` : `
                        <div class="approved-banner fade-in" style="margin-top: 14px;">
                            ✓ ${lang === 'da'
                                ? '5 MINUTTER FØR GESTAPO! Alle våben og radiosenderen er skjult på skolen og Nørremarksgården.'
                                : '5 MINUTES AHEAD OF THE GESTAPO! All weapons and the radio are safely hidden.'}
                        </div>
                    `}
                ` : `
                    <div class="locked-phase-msg">🔒 ${lang === 'da' ? 'Hjælp først ambulancen gennem Vejle og Nørreskoven.' : 'Guide the ambulance safely to Jomsborg first.'}</div>
                `}
            </div>
        </div>
    `;
}

function setupM4Interactions(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m4_v4_state', JSON.stringify(state));
        initMission4(container, char, mission, onComplete);
    };

    container.querySelectorAll('.route-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const stg = btn.getAttribute('data-stage');
            const ch = btn.getAttribute('data-choice');
            state.selectedRoutes[stg] = ch;
            saveAndRefresh();
        });
    });

    const routeBtn = container.querySelector('#btn-confirm-route');
    if (routeBtn) {
        routeBtn.addEventListener('click', () => {
            const ok = mission.routes.every(r => state.selectedRoutes[r.stage] === r.safeChoice);
            if (ok) {
                state.routeCleared = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "SPÆRRET ELLER PATRULJERET VEJ! Sammenlign både vejens farbarhed hos Eisfeldt og tyskernes placering hos Thormod."
                    : "ROAD BLOCKED OR PATROLLED! Cross-check road drivability on Eisfeldt's screen with German patrols on Thormod's screen.");
            }
        });
    }

    const verifyBtn = container.querySelector('#btn-verify-m4');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const val = container.querySelector('#m4-code-input').value.trim();
            if (val === mission.finalManifestCode) {
                state.manifestVerified = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "Forkert depot-fordeling! Tjek hvilken kasse der hører til Nørremarksgårdens halm, Ross' seng og forstanderens skab."
                    : "Wrong depot code! Match Crate 1, Crate 2, and Crate 3 to the right storage spots (avoid the humid sauna!).");
            }
        });
    }

    if (state.manifestVerified) {
        onComplete();
    }
}
