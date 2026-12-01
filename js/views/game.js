// js/views/game.js
import {
    updateState,
    resetGameStorage,
    showNotice,
    setLanguage,
    gameState,
    formatDuration,
    stopGameTimer,
    getCurrentElapsedMs,
    getPureElapsedMs,
    getPenaltyMs,
    unlockHelpEntry,
    isHelpUnlocked,
    PENALTY_HINT_SEC,
    PENALTY_SOLUTION_SEC
} from '../app.js';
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

let liveTimerIntervalId = null;
let penaltyFlashTimeoutId = null;
let penaltyListenerBound = false;
let pendingModalPenaltyFlash = null;

function triggerLiveTimerPenaltyFlash(deltaLabel) {
    const pill = document.getElementById('live-timer-pill');
    const txt = document.getElementById('live-timer-text');
    const pop = document.getElementById('live-penalty-pop');

    if (txt) {
        txt.textContent = formatDuration(getCurrentElapsedMs());
    }
    if (!pill) return;

    pill.classList.remove('is-penalty-flash');
    // Force reflow so rapid consecutive penalties restart the red shake/flash animation cleanly
    void pill.offsetWidth;
    pill.classList.add('is-penalty-flash');

    if (pop && deltaLabel) {
        pop.textContent = deltaLabel;
        pop.classList.add('is-visible');
    }

    if (penaltyFlashTimeoutId) {
        clearTimeout(penaltyFlashTimeoutId);
    }
    penaltyFlashTimeoutId = setTimeout(() => {
        pill.classList.remove('is-penalty-flash');
        if (pop) pop.classList.remove('is-visible');
    }, 1600);
}

function ensurePenaltyListener() {
    if (penaltyListenerBound) return;
    penaltyListenerBound = true;
    window.addEventListener('vih-time-penalty', (e) => {
        const deltaLabel = (e.detail && e.detail.deltaLabel) || '+1:00';
        const modal = document.getElementById('role-modal-overlay');
        if (modal && modal.style.display === 'flex') {
            pendingModalPenaltyFlash = deltaLabel;
        }
        triggerLiveTimerPenaltyFlash(deltaLabel);
    });
}

function startLiveHeaderClock() {
    if (liveTimerIntervalId) {
        clearInterval(liveTimerIntervalId);
        liveTimerIntervalId = null;
    }
    liveTimerIntervalId = setInterval(() => {
        const txt = document.getElementById('live-timer-text');
        if (!txt) {
            clearInterval(liveTimerIntervalId);
            liveTimerIntervalId = null;
            return;
        }
        txt.textContent = formatDuration(getCurrentElapsedMs());
    }, 1000);
}

function renderHelpSectionsHtml(helpList) {
    return helpList.map((sec, idx) => {
        const k1 = `${sec.id}_h1`;
        const k2 = `${sec.id}_h2`;
        const ks = `${sec.id}_sol`;
        const u1 = isHelpUnlocked(k1);
        const u2 = isHelpUnlocked(k2);
        const us = isHelpUnlocked(ks);

        return `
            <div class="help-step-card" data-help-step="${sec.id}" style="${idx > 0 ? 'margin-top: 10px;' : ''}">
                <div class="help-step-title">${sec.title}</div>

                <!-- Trin 1: 1. vink (+1:00) -->
                <div class="help-tier-block">
                    <button type="button"
                        class="calm-sub-btn help-unlock-btn"
                        data-help-key="${k1}"
                        data-help-kind="hint"
                        style="${u1 ? 'display: none;' : ''}">
                        ${t('hintStep1CostBtn')}
                    </button>
                    <p class="hint-revealed-text" data-help-text="${k1}" style="${u1 ? 'display: block;' : 'display: none;'}">
                        <strong>1.</strong> ${sec.hint1}
                    </p>
                </div>

                <!-- Trin 2: 2. vink (+1:00 ekstra, låst indtil 1. vink er åbnet) -->
                <div class="help-tier-block">
                    <button type="button"
                        class="calm-sub-btn help-unlock-btn ${u1 ? '' : 'is-locked-help'}"
                        data-help-key="${k2}"
                        data-help-kind="hint"
                        data-tier2-btn="${sec.id}"
                        ${u1 ? '' : 'disabled'}
                        style="${u2 ? 'display: none;' : ''}">
                        ${u1 ? t('hintStep2CostBtn') : t('hintStep2LockedBtn')}
                    </button>
                    <p class="hint-revealed-text" data-help-text="${k2}" style="${u2 ? 'display: block;' : 'display: none;'}">
                        <strong>2.</strong> ${sec.hint2}
                    </p>
                </div>

                <!-- Trin 3: Løsning (+3:00 ekstra, låst indtil 2. vink er åbnet) -->
                <div class="help-tier-block">
                    <button type="button"
                        class="calm-sub-btn calm-solution-btn help-unlock-btn ${u2 ? '' : 'is-locked-help'}"
                        data-help-key="${ks}"
                        data-help-kind="solution"
                        data-sol-btn="${sec.id}"
                        ${u2 ? '' : 'disabled'}
                        style="${us ? 'display: none;' : ''}">
                        ${u2 ? t('solutionCostBtn') : t('solutionLockedBtn')}
                    </button>
                    <p class="hint-revealed-text solution-revealed-text" data-help-text="${ks}" style="${us ? 'display: block;' : 'display: none;'}">
                        <strong>✓</strong> ${sec.solution}
                    </p>
                </div>
            </div>
        `;
    }).join('');
}

export function showMission(container, chapter, role) {
    ensurePenaltyListener();

    const char = characters[role] || characters['thormod'];
    const mission = missions[chapter];
    const helpList = pick(mission.helpSections) || [];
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

                    <div class="overlay-right-pills">
                        <span class="overlay-timer-pill" id="live-timer-pill">
                            <span class="timer-icon-glyph">⏱</span>
                            <span id="live-timer-text">${formatDuration(getCurrentElapsedMs())}</span>
                            <span id="live-penalty-pop" class="live-penalty-pop" aria-hidden="true"></span>
                        </span>
                        <span class="overlay-mission-pill">${chapter} / 6</span>
                    </div>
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
                        <div class="penalty-rule-caption">${t('penaltyRuleNote')}</div>
                        ${renderHelpSectionsHtml(helpList)}
                    </div>
                </div>

                <div class="calm-menu-footer">
                    <div class="calm-lang-links">
                        <button type="button" class="calm-text-link ${curLang === 'da' ? 'current' : ''}" data-menu-lang="da">Dansk</button>
                        <span>/</span>
                        <button type="button" class="calm-text-link ${curLang === 'en' ? 'current' : ''}" data-menu-lang="en">English</button>
                    </div>
                    <button type="button" id="btn-reset-game" class="calm-reset-link">${t('resetGameBtn')}</button>
                </div>
            </div>
        </div>
    `;

    startLiveHeaderClock();

    const modal = container.querySelector('#role-modal-overlay');
    const badgeBtn = container.querySelector('#avatar-badge-btn');
    const closeBtn = container.querySelector('#close-modal-btn');
    const resetBtn = container.querySelector('#btn-reset-game');

    const closeModal = () => {
        modal.style.display = 'none';
        if (pendingModalPenaltyFlash) {
            const label = pendingModalPenaltyFlash;
            pendingModalPenaltyFlash = null;
            setTimeout(() => triggerLiveTimerPenaltyFlash(label), 80);
        }
    };

    badgeBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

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

    container.querySelectorAll('.help-unlock-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            const key = btn.getAttribute('data-help-key');
            const kind = btn.getAttribute('data-help-kind');
            const costSec = kind === 'solution' ? PENALTY_SOLUTION_SEC : PENALTY_HINT_SEC;
            const addedNow = unlockHelpEntry(key, costSec, kind);

            btn.style.display = 'none';
            const txtEl = container.querySelector(`[data-help-text="${key}"]`);
            if (txtEl) txtEl.style.display = 'block';

            const stepCard = btn.closest('.help-step-card');
            if (stepCard) {
                const stepId = stepCard.getAttribute('data-help-step');
                if (key.endsWith('_h1')) {
                    const t2Btn = stepCard.querySelector(`[data-tier2-btn="${stepId}"]`);
                    if (t2Btn) {
                        t2Btn.disabled = false;
                        t2Btn.classList.remove('is-locked-help');
                        t2Btn.textContent = t('hintStep2CostBtn');
                    }
                } else if (key.endsWith('_h2')) {
                    const solBtn = stepCard.querySelector(`[data-sol-btn="${stepId}"]`);
                    if (solBtn) {
                        solBtn.disabled = false;
                        solBtn.classList.remove('is-locked-help');
                        solBtn.textContent = t('solutionCostBtn');
                    }
                }
            }

            if (addedNow) {
                showNotice(kind === 'solution' ? t('solutionAddedToast') : t('hintAddedToast'), 'error');
            }
        });
    });

    container.querySelectorAll('.calm-role-row').forEach(card => {
        card.addEventListener('click', () => {
            const trackId = card.getAttribute('data-track-id');
            if (trackId !== role) {
                const newChar = characters[trackId];
                updateState({ role: newChar.id, team: newChar.team });
            } else {
                closeModal();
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
            const totalStr = formatDuration(getCurrentElapsedMs());
            const pureStr = formatDuration(getPureElapsedMs());
            const penMs = getPenaltyMs();
            const penStr = formatDuration(penMs);
            const wrongCnt = gameState.wrongCount || 0;
            const helpCnt = gameState.hintsUsedCount || 0;
            const isFlawless = wrongCnt === 0 && helpCnt === 0 && penMs === 0;

            const topClock = container.querySelector('#live-timer-text');
            if (topClock) topClock.textContent = totalStr;

            if (!container.querySelector('#final-time-summary-banner')) {
                const banner = document.createElement('div');
                banner.id = 'final-time-summary-banner';
                banner.className = 'final-time-banner fade-in';
                banner.innerHTML = `
                    <span class="final-time-eyebrow">⏱ ${t('finalTimeHeading')}</span>
                    <strong class="final-time-value">${totalStr}</strong>
                    ${isFlawless ? `
                        <div class="flawless-run-badge">${t('flawlessBadgeText')}</div>
                    ` : `
                        <div class="final-time-breakdown">
                            <span>${t('finalPureTimeLabel')}: <strong>${pureStr}</strong></span>
                            <span>•</span>
                            <span>${t('finalWrongCountLabel')}: <strong>${wrongCnt}</strong></span>
                            <span>•</span>
                            <span>${t('finalHelpCountLabel')}: <strong>${helpCnt}</strong></span>
                            <span>•</span>
                            <span>${t('finalPenaltyTimeLabel')}: <strong class="penalty-stat-accent">+${penStr}</strong></span>
                        </div>
                    `}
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
