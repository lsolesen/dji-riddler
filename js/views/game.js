// js/views/game.js
import { updateState, resetGameStorage, showNotice, setLanguage, gameState, formatDuration, stopGameTimer, getCurrentElapsedMs } from '../app.js';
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
    const curLang = gameState.lang || 'da';

    container.innerHTML = `
        <div class="scene-container fade-in">
            <div class="hero-bleed-wrap">
                <img src="${mission.banner}" alt="${pick(mission.title)}" class="hero-bleed-img">
                <div class="hero-top-gradient"></div>
                <div class="hero-overlay-bar">
                    <button type="button" class="overlay-player-chip" id="avatar-badge-btn" title="${t('playerMenuTitle')}">
                        <span class="overlay-avatar">
                            <img src="${char.avatar}" alt="${char.name}" class="avatar-crop ${char.id}">
                        </span>
                        <span class="overlay-player-name">${char.name}</span>
                        <span class="overlay-caret">▾</span>
                    </button>

                    <span class="overlay-mission-pill">${chapter} / 6</span>
                </div>
                <span class="banner-period-tag">${pick(mission.period)}</span>
            </div>

            <div class="briefing-box compact-briefing" id="briefing-card">
                <h2>${pick(mission.title)}</h2>
                <p class="briefing-desc" id="briefing-desc-text">${pick(mission.desc)}</p>
            </div>

            <div id="mission-content-mount"></div>

            <div class="action-bar sticky-mobile-next" id="next-action-bar" style="display: none;">
                <button id="next-mission-btn" class="btn btn-primary btn-large" style="width: 100%;">
                    ${chapter === 6 ? t('finishGameBtn') : t('nextMissionBtn')}
                </button>
            </div>
        </div>

        <!-- Rolig, stilren Spillermenu -->
        <div id="role-modal-overlay" class="modal-overlay" style="display: none;">
            <div class="modal-card calm-menu-card">
                <div class="calm-menu-header">
                    <h3>${t('playerMenuTitle')}</h3>
                    <button id="close-modal-btn" class="calm-close-btn" aria-label="${t('closeBtn')}">&times;</button>
                </div>

                <div class="calm-menu-section">
                    <span class="calm-label">${t('switchRoleHeading')}</span>
                    <div class="calm-roles-stack">
                        <button type="button" class="calm-role-row ${char.id === 'thormod' ? 'is-active' : ''}" data-track-id="thormod">
                            <span class="calm-role-avatar">
                                <img src="${characters.thormod.avatar}" alt="Thormod" class="avatar-crop thormod">
                            </span>
                            <span class="calm-role-info">
                                <strong>${characters.thormod.name}</strong>
                                <small>${pick(characters.thormod.title)}</small>
                            </span>
                            ${char.id === 'thormod'
                                ? `<span class="calm-active-pill">✓ ${t('activeNow')}</span>`
                                : `<span class="calm-switch-pill">${t('selectRoleBtn')}</span>`}
                        </button>

                        <button type="button" class="calm-role-row ${char.id === 'eisfelt' ? 'is-active' : ''}" data-track-id="eisfelt">
                            <span class="calm-role-avatar">
                                <img src="${characters.eisfelt.avatar}" alt="Eisfeldt" class="avatar-crop eisfelt">
                            </span>
                            <span class="calm-role-info">
                                <strong>${characters.eisfelt.name}</strong>
                                <small>${pick(characters.eisfelt.title)}</small>
                            </span>
                            ${char.id === 'eisfelt'
                                ? `<span class="calm-active-pill">✓ ${t('activeNow')}</span>`
                                : `<span class="calm-switch-pill">${t('selectRoleBtn')}</span>`}
                        </button>
                    </div>
                </div>

                <div class="calm-menu-section">
                    <button type="button" id="btn-toggle-hints-drawer" class="calm-accordion-trigger">
                        <span>${t('hintBtnLabel')}</span>
                        <span id="hint-chevron">▾</span>
                    </button>
                    <div id="menu-hints-drawer" class="calm-hints-drawer" style="display: none;">
                        <div class="hint-item">
                            <button type="button" id="btn-reveal-hint-1" class="calm-sub-btn">${t('hintStep1Btn')}</button>
                            <p id="hint-text-1" class="hint-revealed-text" style="display: none;">${hintsList[0] || ''}</p>
                        </div>
                        ${hintsList[1] ? `
                            <div class="hint-item" style="margin-top: 8px;">
                                <button type="button" id="btn-reveal-hint-2" class="calm-sub-btn">${t('hintStep2Btn')}</button>
                                <p id="hint-text-2" class="hint-revealed-text" style="display: none;">${hintsList[1]}</p>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <div class="calm-menu-footer">
                    <div class="calm-lang-links">
                        <span>${curLang === 'da' ? 'Sprog:' : 'Lang:'}</span>
                        <button type="button" class="calm-text-link ${curLang === 'da' ? 'current' : ''}" data-menu-lang="da">Dansk</button>
                        <span>/</span>
                        <button type="button" class="calm-text-link ${curLang === 'en' ? 'current' : ''}" data-menu-lang="en">English</button>
                    </div>
                    <button type="button" id="btn-reset-game" class="calm-reset-link">${t('resetGameBtn')}</button>
                </div>
            </div>
        </div>
    `;

    const modal = container.querySelector('#role-modal-overlay');
    const badgeBtn = container.querySelector('#avatar-badge-btn');
    const closeBtn = container.querySelector('#close-modal-btn');
    const resetBtn = container.querySelector('#btn-reset-game');

    badgeBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

    const toggleHintsBtn = container.querySelector('#btn-toggle-hints-drawer');
    const hintsDrawer = container.querySelector('#menu-hints-drawer');
    const hintChevron = container.querySelector('#hint-chevron');
    if (toggleHintsBtn && hintsDrawer) {
        toggleHintsBtn.addEventListener('click', () => {
            const open = hintsDrawer.style.display === 'block';
            hintsDrawer.style.display = open ? 'none' : 'block';
            if (hintChevron) hintChevron.textContent = open ? '▾' : '▴';
        });
    }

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

    container.querySelectorAll('.calm-role-row').forEach(card => {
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

    container.querySelectorAll('[data-menu-lang]').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.getAttribute('data-menu-lang'));
        });
    });

    resetBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        resetGameStorage(0);
    });

    const missionMount = container.querySelector('#mission-content-mount');
    const nextBar = container.querySelector('#next-action-bar');
    const nextBtn = container.querySelector('#next-mission-btn');

    const onMissionComplete = () => {
        if (chapter === 6) {
            stopGameTimer();
            const finalStr = formatDuration(getCurrentElapsedMs());
            if (!container.querySelector('#final-time-summary-banner')) {
                const banner = document.createElement('div');
                banner.id = 'final-time-summary-banner';
                banner.className = 'final-time-banner fade-in';
                banner.innerHTML = `
                    <span class="final-time-eyebrow">⏱ ${t('finalTimeHeading')}</span>
                    <strong class="final-time-value">${finalStr}</strong>
                    <small>${t('finalTimeSub')}</small>
                `;
                nextBar.parentNode.insertBefore(banner, nextBar);
            }
        }
        nextBar.style.display = 'flex';
        nextBtn.onclick = () => {
            if (chapter === 6) {
                showNotice(t('victoryToast'), 'success');
                resetGameStorage(0);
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
