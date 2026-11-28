// js/app.js
import { showPoster } from './views/poster.js';
import { showIntro } from './views/intro.js';
import { showRoleChooser } from './views/roles.js';
import { showMission } from './views/game.js';

const defaultState = {
    chapter: -1,  // -1 = Storskærms-plakat med QR, 0 = Prolog/Forside, 1-6 = Missioner
    role: null,   // thormod, eisfelt
    team: null,   // Skole, Modstand
    lang: 'da'    // 'da' | 'en'
};

export let gameState = { ...defaultState, ...JSON.parse(localStorage.getItem('vih_game_state') || '{}') };

// Hvis spilleren har scannet QR-koden (?start=1), springes QR-plakaten over til Prolog (side 1)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('start') === '1') {
    if (gameState.chapter === -1) {
        gameState.chapter = 0;
        localStorage.setItem('vih_game_state', JSON.stringify(gameState));
    }
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, '', cleanUrl);
}

export function updateState(newState) {
    gameState = { ...gameState, ...newState };
    localStorage.setItem('vih_game_state', JSON.stringify(gameState));
    document.documentElement.lang = gameState.lang || 'da';
    render();
}

export function setLanguage(lang) {
    if (lang === 'da' || lang === 'en') {
        updateState({ lang });
    }
}

// Nulstiller alle missioner og sender spilleren tilbage til Prolog (chapter 0)
export function resetGameStorage(targetChapter = 0) {
    const currentLang = gameState.lang || 'da';
    for (let i = 1; i <= 6; i++) {
        localStorage.removeItem(`vih_m${i}_v2_state`);
        localStorage.removeItem(`vih_m${i}_v3_state`);
        localStorage.removeItem(`vih_m${i}_v4_state`);
        localStorage.removeItem(`vih_m${i}_v5_state`);
        localStorage.removeItem(`vih_m${i}_v7_state`);
        localStorage.removeItem(`vih_m${i}_v8_state`);
        localStorage.removeItem(`vih_m${i}_v9_state`);
        localStorage.removeItem(`vih_m${i}_state`);
        localStorage.removeItem(`vih_m${i}_puzzle_state`);
        localStorage.removeItem(`vih_m${i}_sabotage_state`);
        localStorage.removeItem(`vih_m${i}_progress`);
    }
    updateState({ ...defaultState, chapter: targetChapter, lang: currentLang });
}

export const resetGame = resetGameStorage;

export function render() {
    const app = document.getElementById('app');
    if (!app) return;
    document.documentElement.lang = gameState.lang || 'da';

    if (gameState.chapter === -1) {
        showPoster(app);
        return;
    }

    if (gameState.chapter === 0) {
        showIntro(app);
        return;
    }

    if (!gameState.role) {
        showRoleChooser(app);
        return;
    }

    if (gameState.chapter >= 1 && gameState.chapter <= 6) {
        showMission(app, gameState.chapter, gameState.role);
        return;
    }

    resetGameStorage(0);
}

export function showNotice(message, type = 'error') {
    const existing = document.getElementById('game-notice-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'game-notice-toast';
    toast.className = `game-notice-toast ${type} fade-in`;
    toast.innerHTML = `
        <span class="notice-text">${message}</span>
        <button class="notice-close" aria-label="Close">&times;</button>
    `;

    document.body.appendChild(toast);

    const removeToast = () => toast.remove();
    toast.querySelector('.notice-close').addEventListener('click', removeToast);

    setTimeout(() => {
        if (toast.parentNode) removeToast();
    }, 5000);
}

export function renderLangSwitcher() {
    const current = gameState.lang || 'da';
    return `
        <div class="lang-switcher" role="group" aria-label="Language">
            <button type="button" class="lang-btn ${current === 'da' ? 'active' : ''}" data-lang-switch="da">🇩🇰 DA</button>
            <button type="button" class="lang-btn ${current === 'en' ? 'active' : ''}" data-lang-switch="en">🇬🇧 EN</button>
        </div>
    `;
}

export function bindLangSwitcher(container) {
    container.querySelectorAll('[data-lang-switch]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = btn.getAttribute('data-lang-switch');
            setLanguage(lang);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    render();
});
