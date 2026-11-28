// js/views/poster.js
import { updateState } from '../app.js';
import { t } from '../i18n.js';
import { renderQrSvg } from '../qr.js';

export function showPoster(container) {
    const baseUrl = window.location.origin + window.location.pathname;
    const joinUrl = `${baseUrl}${baseUrl.endsWith('/') || baseUrl.endsWith('.html') ? '' : '/'}?start=1`;
    const qrSvg = renderQrSvg(joinUrl);

    container.innerHTML = `
        <div class="scene-container poster-showcase fade-in">
            <div class="hero-bleed-wrap poster-bleed">
                <img src="./images/intro-school.jpg" alt="Den Jyske Idrætsskole 1944" class="hero-bleed-img">
                <div class="poster-hero-fade"></div>
                <div class="poster-title-overlay">
                    <span class="poster-eyebrow">DEN JYSKE IDRÆTSSKOLE • 1944–1945</span>
                    <h1>${t('appTitle')}</h1>
                </div>
            </div>

            <p class="poster-lead">${t('posterTagline')}</p>

            <div class="poster-invite-card">
                <div class="poster-qr-badge">
                    ${qrSvg}
                </div>
                <div class="poster-invite-copy">
                    <p class="poster-scan-instrux">${t('posterScanText')}</p>
                    <button type="button" id="btn-enter-intro" class="btn btn-primary poster-cta-btn">
                        ${t('posterStartBtn')}
                    </button>
                </div>
            </div>
        </div>
    `;

    container.querySelector('#btn-enter-intro').addEventListener('click', () => {
        updateState({ chapter: 0 });
    });
}
