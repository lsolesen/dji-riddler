// js/views/missions/mission-4.js
import { showNotice } from '../../app.js';
import { getLang, pick } from '../../i18n.js';

export function initMission4(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m4_v5_state') || JSON.stringify({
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
                <strong>🚑 ${lang === 'da' ? 'RUTEN GENNEM VEJLE & NØRRESKOVEN' : 'ROUTE THROUGH VEJLE & NØRRESKOVEN'}</strong>
                ${state.routeCleared ? `<span class="badge-ok">✓ ${lang === 'da' ? 'ANKOMMET' : 'ARRIVED'}</span>` : ''}
            </div>

            ${!state.routeCleared ? `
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
                        ${lang === 'da' ? 'KØR VALGT RUTE ➔' : 'DRIVE SELECTED ROUTE ➔'}
                    </button>
                </div>
            ` : `
                <p class="solved-note">✓ ${lang === 'da'
                    ? 'Ambulancen holder skærmet bag Jomsborg – 5 minutter før Gestapo når det gamle gemmested!'
                    : 'The ambulance is parked unseen behind Jomsborg — 5 minutes ahead of the Gestapo!'}</p>
            `}
        </div>
    `;
}

function renderAmbulanceView(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            <div class="weather-clue-banner">
                🚑 ${lang === 'da'
                    ? 'VOGNDATA (FORD V8 AMBULANCE): Totalvægt m. last: <strong>2,9 tons</strong> • Bredde over skærme: <strong>1,95 m</strong>'
                    : 'VEHICLE SPECS (FORD V8 AMBULANCE): Loaded weight: <strong>2.9 tons</strong> • Total width: <strong>1.95 m</strong>'}
            </div>

            ${renderRouteSection(mission, state, true)}

            <div class="phase-card ${state.routeCleared ? '' : 'locked-phase'}" style="margin-top: 16px;">
                <div class="phase-title-bar">
                    <strong>📦 ${lang === 'da' ? 'FRAGTSEDLEN BAGI AMBULANCEN' : 'CARGO MANIFEST IN AMBULANCE'}</strong>
                </div>

                ${state.routeCleared ? `
                    <div class="dossiers-list">
                        ${mission.ambulanceCrates.map(cr => `
                            <div class="officer-dossier-card">
                                <strong>${pick(cr.title)}</strong>
                                <p class="officer-intel" style="margin: 4px 0 0;">${pick(cr.detail)}</p>
                            </div>
                        `).join('')}
                    </div>

                    ${!state.manifestVerified ? `
                        <p class="small-instrux" style="margin-top: 12px;">${lang === 'da'
                            ? 'Depot-cifre i rækkefølgen Alfa – Beta – Gamma:'
                            : 'Depot digits in order Alpha – Beta – Gamma:'}</p>
                        <div class="safe-keypad">
                            <input type="text" inputmode="numeric" pattern="[0-9]*" id="m4-code-input" maxlength="3" placeholder="000" class="safe-input">
                            <button type="button" id="btn-verify-m4" class="btn btn-primary">${lang === 'da' ? 'GEM LASTEN VÆK' : 'STOW CARGO'}</button>
                        </div>
                    ` : `
                        <div class="approved-banner fade-in" style="margin-top: 14px;">
                            ✓ ${lang === 'da'
                                ? 'LASTEN ER FORDELT OG SKJULT!'
                                : 'CARGO DISTRIBUTED AND CONCEALED!'}
                        </div>
                    `}
                ` : `
                    <div class="locked-phase-msg">🔒 ${lang === 'da' ? 'Få først ambulancen frem til Jomsborg.' : 'Reach Jomsborg with the ambulance first.'}</div>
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
                    <strong>🏠 ${lang === 'da' ? 'SKOLENS MULIGE GEMMESTEDER' : 'AVAILABLE SCHOOL HIDING SPOTS'}</strong>
                </div>

                ${state.routeCleared ? `
                    <div class="dossiers-list">
                        ${mission.hidingSpots.map(sp => `
                            <div class="officer-dossier-card">
                                <strong>${pick(sp.name)}</strong>
                                <p class="officer-intel" style="margin: 4px 0 0;">${pick(sp.spec)}</p>
                            </div>
                        `).join('')}
                    </div>

                    ${!state.manifestVerified ? `
                        <p class="small-instrux" style="margin-top: 12px;">${lang === 'da'
                            ? 'Depot-cifre i rækkefølgen Alfa – Beta – Gamma:'
                            : 'Depot digits in order Alpha – Beta – Gamma:'}</p>
                        <div class="safe-keypad">
                            <input type="text" inputmode="numeric" pattern="[0-9]*" id="m4-code-input" maxlength="3" placeholder="000" class="safe-input">
                            <button type="button" id="btn-verify-m4" class="btn btn-primary">${lang === 'da' ? 'KVITTÉR MODTAGELSE' : 'CONFIRM RECEIPT'}</button>
                        </div>
                    ` : `
                        <div class="approved-banner fade-in" style="margin-top: 14px;">
                            ✓ ${lang === 'da'
                                ? '5 MINUTTER FØR GESTAPO – ALT ER GEMT AF VEJEN!'
                                : '5 MINUTES AHEAD OF THE GESTAPO — ALL HIDDEN!'}
                        </div>
                    `}
                ` : `
                    <div class="locked-phase-msg">🔒 ${lang === 'da' ? 'Få først ambulancen frem til Jomsborg.' : 'Reach Jomsborg with the ambulance first.'}</div>
                `}
            </div>
        </div>
    `;
}

function setupM4Interactions(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m4_v5_state', JSON.stringify(state));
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
                    ? "RUTEN MISLYKKEDES! Ambulancen mødte patruljer eller kunne ikke passere forhindringen."
                    : "ROUTE FAILED! The ambulance hit a patrol or physical obstacle.");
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
                    ? "Ugyldig depotfordeling – udstyret tager skade eller kan ikke være der."
                    : "Invalid depot assignment — equipment won't fit or will be damaged.");
            }
        });
    }

    if (state.manifestVerified) {
        onComplete();
    }
}
