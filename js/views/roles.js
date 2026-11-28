// js/views/roles.js
import { updateState, renderLangSwitcher, bindLangSwitcher } from '../app.js';
import { characters } from '../data/characters.js';
import { t, pick, getLang } from '../i18n.js';

export function showRoleChooser(container) {
    const lang = getLang();
    const clickPrompt = lang === 'da'
        ? 'Tryk direkte på din person på billedet – eller vælg nedenfor:'
        : 'Tap your character directly on the illustration — or choose below:';

    container.innerHTML = `
        <div class="scene-container fade-in">
            <div class="top-utility-bar">
                <span class="archive-tag">VIH // DJI 1944–1945</span>
                ${renderLangSwitcher()}
            </div>

            <header class="vintage-header compact-mobile">
                <h2>${t('choosePerspective')}</h2>
                <p>${clickPrompt}</p>
            </header>

            <div class="interactive-role-banner">
                <img src="./images/role-chooser.jpg" alt="Thormod Petersen & Willy Eisfeldt" class="role-base-img">
                <div class="role-split-hotspots">
                    <button type="button" class="portrait-half-hotspot left-half" data-choose-role="thormod" aria-label="Thormod Petersen">
                        <span class="hotspot-name-pill skole-pill">Thormod Petersen ➔</span>
                    </button>
                    <button type="button" class="portrait-half-hotspot right-half" data-choose-role="eisfelt" aria-label="Willy Eisfeldt">
                        <span class="hotspot-name-pill modstand-pill">Willy Eisfeldt ➔</span>
                    </button>
                </div>
            </div>

            <div class="clean-roles-grid">
                <div class="clean-role-card skole-track" data-choose-role="thormod">
                    <div class="clean-role-head">
                        <h3>${characters.thormod.name}</h3>
                        <span class="clean-role-sub">${pick(characters.thormod.title)}</span>
                    </div>
                    <p class="clean-role-text">${pick(characters.thormod.description)}</p>
                    <button type="button" class="btn btn-primary btn-choose-track" data-choose-role="thormod">
                        ${t('playAsThormod')}
                    </button>
                </div>

                <div class="clean-role-card modstand-track" data-choose-role="eisfelt">
                    <div class="clean-role-head">
                        <h3>${characters.eisfelt.name}</h3>
                        <span class="clean-role-sub">${pick(characters.eisfelt.title)}</span>
                    </div>
                    <p class="clean-role-text">${pick(characters.eisfelt.description)}</p>
                    <button type="button" class="btn btn-primary btn-choose-track" data-choose-role="eisfelt">
                        ${t('playAsEisfeldt')}
                    </button>
                </div>
            </div>

            <div class="action-bar" style="justify-content: center; margin-top: 14px;">
                <button id="back-btn" class="btn btn-muted">${t('backToStart')}</button>
            </div>
        </div>
    `;

    bindLangSwitcher(container);

    const selectRole = (trackId) => {
        const chosen = characters[trackId];
        if (!chosen) return;
        updateState({
            role: chosen.id,
            team: chosen.team,
            chapter: 1
        });
    };

    container.querySelectorAll('[data-choose-role]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            selectRole(el.getAttribute('data-choose-role'));
        });
    });

    container.querySelector('#back-btn').addEventListener('click', () => {
        updateState({ chapter: 0, role: null, team: null });
    });
}
