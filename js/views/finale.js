// js/views/finale.js
import {
    updateState,
    resetGameStorage,
    showNotice,
    gameState,
    formatDuration,
    stopGameTimer,
    getCurrentElapsedMs,
    getPureElapsedMs,
    getPenaltyMs,
    renderLangSwitcher,
    bindLangSwitcher
} from '../app.js';
import { missions } from '../data/index.js';
import { t, pick, getLang } from '../i18n.js';

export function showFinale(container, role) {
    // Sikr at uret er stoppet, hvis brugeren lander direkte på finalesiden
    if (!gameState.gameFinished) {
        stopGameTimer();
    }

    const mission = missions[6];
    const lang = getLang();

    const totalStr = formatDuration(getCurrentElapsedMs());
    const pureStr = formatDuration(getPureElapsedMs());
    const penMs = getPenaltyMs();
    const penStr = formatDuration(penMs);
    const wrongCnt = gameState.wrongCount || 0;
    const helpCnt = gameState.hintsUsedCount || 0;
    const isFlawless = wrongCnt === 0 && helpCnt === 0 && penMs === 0;
    const showPartnerCode = role === 'eisfelt';

    container.innerHTML = `
        <div class="scene-container finale-scene fade-in">
            <!-- Hero-sektion med MP4-klip fra Svend Aage Thomsens film + automatisk billed-fallback -->
            <div class="hero-bleed-wrap finale-hero-bleed" id="finale-hero-box">
                <video
                    id="finale-film-video"
                    class="finale-hero-video"
                    poster="${mission.banner}"
                    controls
                    playsinline
                    autoplay
                    preload="metadata">
                    <source src="${mission.finaleVideoSrc}" type="video/mp4">
                </video>

                <img
                    id="finale-fallback-img"
                    src="${mission.banner}"
                    alt="${pick(mission.title)}"
                    class="hero-bleed-img finale-fallback-img"
                    style="display: none;">

                <div class="hero-top-gradient finale-top-gradient"></div>

                <div class="hero-overlay-bar">
                    <span class="overlay-glass-pill finale-reel-pill">
                        <span class="finale-rec-dot"></span>
                        ${t('finaleReelBadge')}
                    </span>
                    <div class="overlay-lang-wrap">${renderLangSwitcher()}</div>
                </div>

                ${showPartnerCode ? `
                    <div class="finale-code-overlay has-video-controls" id="finale-code-badge">
                        <span class="finale-code-label">${t('finalePartnerCodeLabel')}</span>
                        <strong class="finale-code-digits">${mission.expectedProjectorCode}</strong>
                    </div>
                ` : ''}
            </div>

            <!-- Kompakt sluttids- & statistikboks trukket helt op under filmen -->
            <div class="final-time-banner finale-compact-stats fade-in">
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
            </div>

            <!-- Epilog & portrætgalleri over de historiske personer -->
            <section class="epilogue-theatre-card finale-epilogue-card fade-in">
                <div class="film-flicker-header">
                    <span class="projector-indicator">● ${lang === 'da'
                        ? '2.800 METER FILM FOR FRIHEDSFONDEN • 1945'
                        : '2,800 METERS OF FILM FOR THE FREEDOM FUND • 1945'}</span>
                </div>

                <div class="epilogue-body">
                    <h3>${lang === 'da' ? 'DEN JYSKE IDRÆTSSKOLES MODSTANDSFOLK' : 'THE RESISTANCE HEROES OF DEN JYSKE IDRÆTSSKOLE'}</h3>
                    <p>${lang === 'da'
                        ? '2 timers uvurderlige dokumentaroptagelser ruller over lærredet – filmet af Svend Aage Thomsen med revolveren klar i lommen og 16mm-kameraet pakket ind i gråt papir som en flæskesteg.'
                        : '2 hours of priceless historical footage roll across the screen — filmed by Svend Aage Thomsen with a revolver in his pocket and his 16mm camera disguised in grey butcher paper.'}</p>

                    <div class="hero-roster finale-portrait-roster">
                        ${mission.heroes.map(h => `
                            <article class="hero-card hero-portrait-card">
                                <div class="hero-avatar-ring">
                                    <img
                                        src="${h.avatar}"
                                        alt="${h.name}"
                                        class="hero-avatar-img"
                                        onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
                                    <span class="hero-avatar-initials" style="display: none;">${h.initials}</span>
                                </div>
                                <div class="hero-card-copy">
                                    <strong>${h.name}</strong>
                                    <span class="hero-role-sub">${pick(h.roleTag)}</span>
                                    <small>${pick(h.bio)}</small>
                                </div>
                            </article>
                        `).join('')}
                    </div>

                    <div class="final-words">
                        <em>${lang === 'da'
                            ? '»Vi fik derved Lov til at vise, at den danske Ungdom ikke havde sovet under Besættelsen.« – Thormod Petersen, Årsskrift 1945'
                            : '"We were thus allowed to show that Danish youth had not slept through the Occupation." — Thormod Petersen, Yearbook 1945'}</em>
                    </div>
                </div>
            </section>

            <div class="action-bar finale-actions">
                <button type="button" id="btn-finale-finish" class="btn btn-primary btn-large" style="width: 100%;">
                    ${t('finishGameBtn')}
                </button>
                <button type="button" id="btn-finale-back-m6" class="calm-text-link finale-back-link">
                    ${t('finaleBackToM6')}
                </button>
            </div>
        </div>
    `;

    bindLangSwitcher(container);

    // Håndtér manglende MP4-fil elegant med øjeblikkelig fallback til filmfremkaldelses-billedet
    const videoEl = container.querySelector('#finale-film-video');
    const fallbackImg = container.querySelector('#finale-fallback-img');
    const codeBadge = container.querySelector('#finale-code-badge');

    const activateFallbackImage = () => {
        if (videoEl) videoEl.style.display = 'none';
        if (fallbackImg) fallbackImg.style.display = 'block';
        if (codeBadge) codeBadge.classList.remove('has-video-controls');
    };

    if (videoEl) {
        const sourceEl = videoEl.querySelector('source');
        if (sourceEl) {
            sourceEl.addEventListener('error', activateFallbackImage);
        }
        videoEl.addEventListener('error', activateFallbackImage);

        // Forsøg automatisk afspilning (falder stille tilbage til brugerklik på play hvis browseren kræver lyd-gestus)
        const playAttempt = videoEl.play();
        if (playAttempt && typeof playAttempt.catch === 'function') {
            playAttempt.catch(() => {
                // Hvis MP4'en ikke fandtes på serveren, skift til billedet; ellers lader vi brugeren trykke Play
                if (videoEl.networkState === 3 || videoEl.error) {
                    activateFallbackImage();
                }
            });
        }
    }

    container.querySelector('#btn-finale-finish').addEventListener('click', () => {
        if (videoEl) {
            try { videoEl.pause(); } catch {}
        }
        showNotice(t('victoryToast'), 'success');
        resetGameStorage(0);
    });

    container.querySelector('#btn-finale-back-m6').addEventListener('click', () => {
        if (videoEl) {
            try { videoEl.pause(); } catch {}
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        updateState({ chapter: 6 });
    });
}
