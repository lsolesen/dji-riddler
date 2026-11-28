// js/views/missions/mission-6.js
import { showNotice } from '../../app.js';
import { getLang, pick } from '../../i18n.js';

export function initMission6(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m6_v7_state') || JSON.stringify({
        bathTimer: 12,
        stripsDeveloped: false,
        activeTab: 1,
        cutOrder: [],
        filmProjected: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolDarkroom(missionData, state) : renderResistanceEditor(missionData, state)}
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

function renderSchoolDarkroom(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation darkroom-theme" style="padding: 12px; border-radius: 6px;">
            ${!state.stripsDeveloped ? `
                <div class="darkroom-clue-banner">🎞️ ${pick(mission.darkroomReadings.runtimeNote)}</div>

                <div class="chemical-station-box" style="margin-bottom: 0;">
                    <div class="timer-control-panel">
                        <span class="timer-label">${lang === 'da' ? 'Fremkalderur (Agfa Rodinal):' : 'Developer Timer (Agfa Rodinal):'}</span>
                        <div class="timer-display">${state.bathTimer} ${lang === 'da' ? 'sekunder' : 'seconds'}</div>

                        <div class="timer-btn-row">
                            <button type="button" class="btn btn-sm" id="btn-t-sub">- 1s</button>
                            <button type="button" class="btn btn-sm" id="btn-t-add">+ 1s</button>
                            <button type="button" class="btn btn-primary" id="btn-run-m6-bath">${lang === 'da' ? 'FREMKALD RULLERNE' : 'DEVELOP REELS'}</button>
                        </div>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip darkroom-done-strip">
                    <span>✓ ${lang === 'da' ? '2.800 m Agfa-film fremkaldt fejlfrit (18 sek.)' : '2,800m Agfa film developed flawlessly (18s)'}</span>
                </div>

                ${!state.filmProjected ? `
                    <div class="film-strips-viewer visible fade-in" style="margin-top: 12px; margin-bottom: 0;">
                        <h4>🎞️ ${lang === 'da' ? 'NYFREMKALDTE 16MM-RULLER' : 'DEVELOPED 16MM REELS'}</h4>
                        <div class="strips-grid">
                            ${mission.strips.map(s => `
                                <div class="strip-item-card">
                                    <div class="strip-header">
                                        <span class="strip-tag">${pick(s.label)}</span>
                                        <span class="sprocket-holes">▪ ▪ ▪ ▪</span>
                                    </div>
                                    <p class="strip-visual-desc">»${pick(s.visual)}«</p>
                                </div>
                            `).join('')}
                        </div>

                        <div class="projector-sync-box" style="margin-top: 14px;">
                            <div class="stamp-input-group">
                                <input type="text" id="m6-reel-order-input" maxlength="8" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                    placeholder="${lang === 'da' ? 'RULLERÆKKEFØLGE...' : 'REEL SEQUENCE...'}">
                                <button type="button" id="btn-start-m6-proj" class="btn btn-primary">
                                    ${lang === 'da' ? 'START FREMVISER 📽️' : 'START PROJECTOR 📽️'}
                                </button>
                            </div>
                        </div>
                    </div>
                ` : renderEpilogue(mission)}
            `}
        </div>
    `;
}

function renderResistanceEditor(mission, state) {
    const lang = getLang();
    const tab = state.activeTab || 1;

    return `
        <div class="dossier-workstation">
            ${!state.filmProjected ? `
                <div class="folder-tabs-bar">
                    <button type="button" class="folder-tab-btn ${tab === 1 ? 'active' : ''}" data-m6-tab="1">
                        1. ${lang === 'da' ? 'Agfa-tabel' : 'Agfa Lab Chart'}
                    </button>
                    <button type="button" class="folder-tab-btn ${tab === 2 ? 'active' : ''}" data-m6-tab="2">
                        2. ${lang === 'da' ? 'Drejebog & Klip' : 'Storyboard & Splice'}
                    </button>
                </div>

                ${tab === 1 ? `
                    <div class="folder-tab-pane fade-in">
                        <div class="hydraulics-calc-box" style="margin-top: 4px; margin-bottom: 0;">
                            <span class="calc-box-title">🧪 ${lang === 'da' ? 'AGFA 16MM LABORATORIETABEL:' : 'AGFA 16MM LAB TABLE:'}</span>
                            <table class="vintage-mini-table">
                                <thead>
                                    <tr>
                                        <th>Temp.</th>
                                        <th>${lang === 'da' ? 'Grundtid' : 'Base'}</th>
                                        <th>${lang === 'da' ? 'Filmlængde' : 'Length'}</th>
                                        <th>${lang === 'da' ? 'Genbrug' : 'Re-use'}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${mission.chemTable.map(r => `
                                        <tr>
                                            <td><strong>${r.temp}</strong></td>
                                            <td>${r.baseSec}</td>
                                            <td>${r.lengthAdd}</td>
                                            <td>${r.reuseAdd}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                            <p class="small-instrux" style="margin: 8px 0 0;"><em>${pick(mission.chemNote)}</em></p>
                        </div>
                        <div style="margin-top: 12px; text-align: right;">
                            <button type="button" class="btn btn-sm btn-muted" data-m6-tab="2">
                                ${lang === 'da' ? 'Gå til 2. Drejebog & Klip ➔' : 'Go to 2. Storyboard & Splice ➔'}
                            </button>
                        </div>
                    </div>
                ` : `
                    <div class="folder-tab-pane fade-in">
                        <div class="editing-console-wrapper" style="margin-top: 4px;">
                            <div class="logbook-timeline">
                                <h4>📅 ${lang === 'da' ? 'DREJEBOG TIL FRIHEDSFONDENS FILM:' : 'STORYBOARD FOR THE FREEDOM FUND FILM:'}</h4>
                                <div class="log-entries-list">
                                    ${mission.logbook.map(e => `
                                        <div class="log-entry-item">
                                            <span class="entry-stage">${pick(e.stage)}</span>
                                            <strong class="entry-title">${pick(e.title)}</strong>
                                            <small class="entry-desc">${pick(e.desc)}</small>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="splicing-bench" style="margin-top: 14px;">
                                <h4>${lang === 'da' ? 'KLIPPEBORD:' : 'SPLICING BENCH:'}</h4>
                                <div class="splicing-buttons-grid">
                                    ${mission.strips.map(s => {
                                        const idx = state.cutOrder.indexOf(s.id);
                                        const chosen = idx !== -1;
                                        return `
                                            <button type="button" class="btn btn-splice ${chosen ? 'spliced' : ''}" data-strip-id="${s.id}">
                                                <strong>${pick(s.label)}</strong>
                                                ${chosen ? `<span class="splice-tag">#${idx + 1}</span>` : `<small>+ ${lang === 'da' ? 'Klip ind' : 'Splice'}</small>`}
                                            </button>
                                        `;
                                    }).join('')}
                                </div>

                                <div class="splicing-action-bar" style="margin-top: 12px;">
                                    <button type="button" id="btn-reset-m6-splice" class="btn btn-sm btn-muted" ${state.cutOrder.length === 0 ? 'disabled' : ''}>
                                        ${lang === 'da' ? 'Nulstil klip' : 'Reset'}
                                    </button>
                                    <button type="button" id="btn-lock-m6-splice" class="btn btn-primary" ${state.cutOrder.length === 4 ? '' : 'disabled'}>
                                        ${lang === 'da' ? 'GODKEND KLIPNING 📽️' : 'APPROVE SPLICE 📽️'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `}
            ` : renderEpilogue(mission)}
        </div>
    `;
}

function setupSchoolM6(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m6_v7_state', JSON.stringify(state));
        initMission6(container, char, mission, onComplete);
    };

    const addBtn = container.querySelector('#btn-t-add');
    const subBtn = container.querySelector('#btn-t-sub');
    const runBtn = container.querySelector('#btn-run-m6-bath');

    if (addBtn && subBtn) {
        addBtn.addEventListener('click', () => { if (state.bathTimer < 25) { state.bathTimer += 1; saveAndRefresh(); } });
        subBtn.addEventListener('click', () => { if (state.bathTimer > 8) { state.bathTimer -= 1; saveAndRefresh(); } });
    }

    if (runBtn) {
        runBtn.addEventListener('click', () => {
            if (state.bathTimer === mission.requiredBathSeconds) {
                state.stripsDeveloped = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "Filmen blev over- eller underbelyst i badet – forkert sekundtal."
                    : "Film over- or under-developed — wrong bath duration.");
            }
        });
    }

    const projBtn = container.querySelector('#btn-start-m6-proj');
    if (projBtn) {
        projBtn.addEventListener('click', () => {
            const raw = (container.querySelector('#m6-reel-order-input').value || '').toUpperCase().replace(/[^A-D]/g, '');
            if (raw === mission.expectedReelLetters) {
                state.filmProjected = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "Forkert rullerækkefølge i fremviseren."
                    : "Incorrect reel sequence in projector.");
            }
        });
    }

    if (state.filmProjected) {
        onComplete();
    }
}

function setupResistanceM6(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m6_v7_state', JSON.stringify(state));
        initMission6(container, char, mission, onComplete);
    };

    container.querySelectorAll('[data-m6-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.activeTab = parseInt(btn.getAttribute('data-m6-tab'), 10);
            saveAndRefresh();
        });
    });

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
                state.filmProjected = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "Klipperækkefølgen stemmer ikke med drejebogens forløb."
                    : "Reel sequence does not match the storyboard timeline.");
                state.cutOrder = [];
                saveAndRefresh();
            }
        });
    }

    if (state.filmProjected) {
        onComplete();
    }
}
