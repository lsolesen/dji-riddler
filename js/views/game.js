// js/views/game.js
import { updateState, resetGameStorage, showNotice, renderLangSwitcher, bindLangSwitcher } from '../app.js';
import { characters, missions } from '../data/index.js';
import { t, pick } from '../i18n.js';
import { initMission1 } from './missions/mission-1.js';
import { initMission2 } from './missions/mission-2.js';
import { initMission3 } from './missions/mission-3.js';
import { initMission4 } from './missions/mission-4.js';
import { initMission5 } from './missions/mission-5.js';
import { initMission6 } from './missions/mission-6.js';

const missionViews = {
    1: initMission1,
    2: initMission2,
    3: initMission3,
    4: initMission4,
    5: initMission5,
    6: initMission6
};

export function showMission(container, chapter, role) {
    const char = characters[role] || characters['thormod'];
    const mission = missions[chapter];
    const hintsList = pick(mission.hints) || [];

    container.innerHTML = `
        <div class="scene-container fade-in">
            <header class="game-header">
                <div class="avatar-badge clickable ${char.team.toLowerCase()}" id="avatar-badge-btn" title="${t('switchIdentityTitle')}">
                    <div class="avatar-circle">
                        <img src="${char.avatar}" alt="${char.name}" class="avatar-crop ${char.id}">
                    </div>
                    <div class="avatar-meta">
                        <span class="avatar-name">${char.name}</span>
                        <span class="avatar-role">${pick(char.title)}</span>
                    </div>
                </div>

                <div class="header-right-controls">
                    ${renderLangSwitcher()}
                    <div class="chapter-stamp">${t('missionBadge')} ${chapter}/6</div>
                </div>
            </header>

            <div class="mission-hero-card">
                <div class="mission-banner">
                    <img src="${mission.banner}" alt="${pick(mission.title)}" class="mission-img">
                </div>
                <div class="briefing-box collapsible" id="briefing-card">
                    <div class="briefing-header-row">
                        <div>
                            <span class="mission-period">${pick(mission.period)}</span>
                            <h2>${pick(mission.title)}</h2>
                        </div>
                        <button type="button" id="btn-hint-open" class="btn btn-sm btn-hint">${t('hintBtnLabel')}</button>
                    </div>
                    <p class="briefing-desc" id="briefing-desc-text">${pick(mission.desc)}</p>
                </div>
            </div>

            <div id="mission-content-mount"></div>

            <div class="action-bar sticky-mobile-next" id="next-action-bar" style="display: none;">
                <button id="next-mission-btn" class="btn btn-primary btn-large" style="width: 100%;">
                    ${chapter === 6 ? t('finishGameBtn') : t('nextMissionBtn')}
                </button>
            </div>
        </div>

        <!-- Skift rolle / Nulstil spil modal -->
        <div id="role-modal-overlay" class="modal-overlay" style="display: none;">
            <div class="modal-card">
                <div class="modal-header">
                    <h3>${t('switchIdentityTitle')}</h3>
                    <button id="close-modal-btn" class="modal-close-btn">&times;</button>
                </div>
                <p class="modal-intro">${t('switchIdentityIntro')}</p>
                <div class="modal-roles-list">
                    <div class="modal-role-card ${char.id === 'thormod' ? 'active-role' : ''} skole" data-track-id="thormod">
                        <div class="avatar-circle">
                            <img src="${characters.thormod.avatar}" alt="Thormod" class="avatar-crop thormod">
                        </div>
                        <div class="modal-role-meta">
                            <div class="modal-role-name">${characters.thormod.name}</div>
                            <div class="modal-role-title">${pick(characters.thormod.title)}</div>
                        </div>
                        ${char.id === 'thormod' ? `<span class="current-label">${t('activeNow')}</span>` : `<button class="btn btn-sm">${t('selectRoleBtn')}</button>`}
                    </div>

                    <div class="modal-role-card ${char.id === 'eisfelt' ? 'active-role' : ''} modstand" data-track-id="eisfelt">
                        <div class="avatar-circle">
                            <img src="${characters.eisfelt.avatar}" alt="Eisfeldt" class="avatar-crop eisfelt">
                        </div>
                        <div class="modal-role-meta">
                            <div class="modal-role-name">${characters.eisfelt.name}</div>
                            <div class="modal-role-title">${pick(characters.eisfelt.title)}</div>
                        </div>
                        ${char.id === 'eisfelt' ? `<span class="current-label">${t('activeNow')}</span>` : `<button class="btn btn-sm">${t('selectRoleBtn')}</button>`}
                    </div>
                </div>
                <div class="modal-reset-footer">
                    <button id="btn-reset-game" class="btn btn-danger-outline btn-sm">${t('resetGameBtn')}</button>
                </div>
            </div>
        </div>

        <!-- Hint modal fra Svend Aage Thomsen -->
        <div id="hint-modal-overlay" class="modal-overlay" style="display: none;">
            <div class="modal-card">
                <div class="modal-header">
                    <h3>${t('hintModalTitle')}</h3>
                    <button id="close-hint-btn" class="modal-close-btn">&times;</button>
                </div>
                <div class="hint-steps-box">
                    <div class="hint-item">
                        <button id="btn-reveal-hint-1" class="btn btn-sm btn-primary">${t('hintStep1Btn')}</button>
                        <p id="hint-text-1" class="hint-revealed-text" style="display: none;">${hintsList[0] || ''}</p>
                    </div>
                    ${hintsList[1] ? `
                        <div class="hint-item" style="margin-top: 12px;">
                            <button id="btn-reveal-hint-2" class="btn btn-sm btn-muted">${t('hintStep2Btn')}</button>
                            <p id="hint-text-2" class="hint-revealed-text" style="display: none;">${hintsList[1]}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    bindLangSwitcher(container);

    // Role & Reset Modal
    const modal = container.querySelector('#role-modal-overlay');
    const badgeBtn = container.querySelector('#avatar-badge-btn');
    const closeBtn = container.querySelector('#close-modal-btn');
    const resetBtn = container.querySelector('#btn-reset-game');

    badgeBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

    container.querySelectorAll('.modal-role-card').forEach(card => {
        card.addEventListener('click', () => {
            const trackId = card.getAttribute('data-track-id');
            if (trackId !== role) {
                const newChar = characters[trackId];
                updateState({ role: newChar.id, team: newChar.team });
            } else {
                modal.style.display = 'none';
            }
        });
    });

    resetBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        resetGameStorage();
    });

    // Hint Modal
    const hintModal = container.querySelector('#hint-modal-overlay');
    const openHintBtn = container.querySelector('#btn-hint-open');
    const closeHintBtn = container.querySelector('#close-hint-btn');
    openHintBtn.addEventListener('click', () => { hintModal.style.display = 'flex'; });
    closeHintBtn.addEventListener('click', () => { hintModal.style.display = 'none'; });
    hintModal.addEventListener('click', (e) => { if (e.target === hintModal) hintModal.style.display = 'none'; });

    const h1Btn = container.querySelector('#btn-reveal-hint-1');
    const h1Txt = container.querySelector('#hint-text-1');
    if (h1Btn && h1Txt) {
        h1Btn.addEventListener('click', () => { h1Txt.style.display = 'block'; h1Btn.style.display = 'none'; });
    }
    const h2Btn = container.querySelector('#btn-reveal-hint-2');
    const h2Txt = container.querySelector('#hint-text-2');
    if (h2Btn && h2Txt) {
        h2Btn.addEventListener('click', () => { h2Txt.style.display = 'block'; h2Btn.style.display = 'none'; });
    }

    const missionMount = container.querySelector('#mission-content-mount');
    const nextBar = container.querySelector('#next-action-bar');
    const nextBtn = container.querySelector('#next-mission-btn');

    const onMissionComplete = () => {
        nextBar.style.display = 'flex';
        nextBtn.onclick = () => {
            if (chapter === 6) {
                showNotice(t('victoryToast'), 'success');
                resetGameStorage();
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                updateState({ chapter: chapter + 1 });
            }
        };
    };

    const loadMissionView = missionViews[chapter];
    if (loadMissionView) {
        loadMissionView(missionMount, char, mission, onMissionComplete);
    }
}
