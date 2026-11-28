// js/views/intro.js
import { updateState, resetGame, gameState, renderLangSwitcher, bindLangSwitcher } from '../app.js';
import { missions } from '../data/index.js';
import { t, pick } from '../i18n.js';

export function showIntro(container) {
    const introData = missions[0];
    const hasSavedProgress = gameState.role && gameState.chapter >= 1 && gameState.chapter <= 6;

    container.innerHTML = `
        <div class="scene-container fade-in">
            <div class="top-utility-bar">
                <span class="archive-tag">VIH // DJI ARKIV 1944–1945</span>
                ${renderLangSwitcher()}
            </div>

            <header class="vintage-header compact-mobile">
                <h1>${t('appTitle')}</h1>
                <p class="subtitle">${t('appSubtitle')}</p>
            </header>

            <div class="visual-wrapper">
                <img src="./images/intro-school.jpg" alt="Den Jyske Idrætsskole 1944" class="role-chooser-img">
            </div>

            <section class="briefing-box">
                <h2>${pick(introData.title)}</h2>
                <p>${pick(introData.desc)}</p>
                <p class="historical-credit">${pick(introData.subdesc)}</p>
                <div class="secret-box" style="margin-top: 14px;">
                    <strong>${t('coopRuleTitle')}</strong> ${t('coopRuleText')}
                </div>
            </section>

            <div class="action-bar intro-actions">
                ${hasSavedProgress ? `
                    <button id="btn-continue-game" class="btn btn-primary btn-large">${t('continueBtn')}</button>
                ` : ''}
                <button id="btn-start-game" class="btn ${hasSavedProgress ? 'btn-muted' : 'btn-primary'} btn-large">${t('startBtn')}</button>
            </div>
        </div>
    `;

    bindLangSwitcher(container);

    const contBtn = container.querySelector('#btn-continue-game');
    if (contBtn) {
        contBtn.addEventListener('click', () => {
            updateState({ chapter: gameState.chapter });
        });
    }

    container.querySelector('#btn-start-game').addEventListener('click', () => {
        resetGame();
        updateState({ chapter: 1, role: null, team: null });
    });
}
