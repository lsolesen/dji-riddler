// js/app.js
import { showPoster } from './views/poster.js';
import { showIntro } from './views/intro.js';
import { showRoleChooser } from './views/roles.js';
import { showMission } from './views/game.js';
import { showFinale } from './views/finale.js';

export const PENALTY_WRONG_SEC = 60;      // +1:00 pr. fejlgæt
export const PENALTY_HINT_SEC = 60;       // +1:00 pr. vink (1. vink +1:00, 2. vink +1:00 = +2:00 i alt)
export const PENALTY_SOLUTION_SEC = 180;  // +3:00 ekstra for løsning (+5:00 i alt inkl. de to vink)

const defaultState = {
    chapter: -1,      // -1 = Storskærms-plakat med QR, 0 = Prolog/Forside, 1-6 = Missioner
    role: null,       // thormod, eisfelt
    team: null,       // Skole, Modstand
    lang: 'da',       // 'da' | 'en'
    elapsedMs: 0,     // Ren spilletid i millisekunder (uden straf)
    penaltyMs: 0,     // Samlet tillægstid i millisekunder (fejlgæt + vink/løsninger)
    wrongCount: 0,    // Antal fejlgæt
    hintsUsedCount: 0,// Antal åbnede vink + løsninger
    unlockedHelp: {}, // Gemmer åbnede vink/løsninger så man aldrig betaler to gange
    timerRunning: false,
    gameFinished: false
};

export let gameState = { ...defaultState, ...JSON.parse(localStorage.getItem('vih_game_state') || '{}') };
if (!gameState.unlockedHelp || typeof gameState.unlockedHelp !== 'object') {
    gameState.unlockedHelp = {};
}
let lastTickAt = Date.now();

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('start') === '1') {
    if (gameState.chapter === -1) {
        gameState.chapter = 0;
        localStorage.setItem('vih_game_state', JSON.stringify(gameState));
    }
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, '', cleanUrl);
}

export function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    if (hrs > 0) {
        const hh = String(hrs).padStart(2, '0');
        return `${hh}:${mm}:${ss}`;
    }
    return `${mm}:${ss}`;
}

export function formatPenaltyDelta(seconds) {
    const s = Math.max(0, Math.round(seconds || 0));
    const mins = Math.floor(s / 60);
    const secs = String(s % 60).padStart(2, '0');
    return `+${mins}:${secs}`;
}

function flushElapsedTime() {
    const now = Date.now();
    if (gameState.timerRunning && !gameState.gameFinished && gameState.chapter >= 1 && gameState.chapter <= 6) {
        const delta = Math.max(0, now - lastTickAt);
        gameState.elapsedMs = (gameState.elapsedMs || 0) + Math.min(delta, 15 * 60 * 1000);
        localStorage.setItem('vih_game_state', JSON.stringify(gameState));
    }
    lastTickAt = now;
}

export function getPureElapsedMs() {
    if (gameState.timerRunning && !gameState.gameFinished && gameState.chapter >= 1 && gameState.chapter <= 6) {
        const delta = Math.max(0, Date.now() - lastTickAt);
        return (gameState.elapsedMs || 0) + Math.min(delta, 15 * 60 * 1000);
    }
    return gameState.elapsedMs || 0;
}

export function getPenaltyMs() {
    return gameState.penaltyMs || 0;
}

export function getCurrentElapsedMs() {
    return getPureElapsedMs() + getPenaltyMs();
}

export function addTimePenalty(seconds, kind = 'wrong') {
    if (gameState.gameFinished) return;
    flushElapsedTime();
    const addMs = Math.max(0, Math.round((seconds || 0) * 1000));
    gameState.penaltyMs = (gameState.penaltyMs || 0) + addMs;
    if (kind === 'wrong') {
        gameState.wrongCount = (gameState.wrongCount || 0) + 1;
    } else if (kind === 'hint' || kind === 'solution') {
        gameState.hintsUsedCount = (gameState.hintsUsedCount || 0) + 1;
    }
    localStorage.setItem('vih_game_state', JSON.stringify(gameState));

    window.dispatchEvent(new CustomEvent('vih-time-penalty', {
        detail: {
            seconds,
            deltaLabel: formatPenaltyDelta(seconds),
            kind
        }
    }));
}

export function unlockHelpEntry(helpKey, costSec, kind = 'hint') {
    if (!gameState.unlockedHelp || typeof gameState.unlockedHelp !== 'object') {
        gameState.unlockedHelp = {};
    }
    if (gameState.unlockedHelp[helpKey]) {
        return false; // Allerede åbnet tidligere – koster ikke ekstra
    }
    gameState.unlockedHelp[helpKey] = true;
    addTimePenalty(costSec, kind);
    return true;
}

export function isHelpUnlocked(helpKey) {
    return Boolean(gameState.unlockedHelp && gameState.unlockedHelp[helpKey]);
}

export function penalizeWrongGuess(message) {
    addTimePenalty(PENALTY_WRONG_SEC, 'wrong');
    const lang = gameState.lang === 'en' ? 'en' : 'da';
    const delta = formatPenaltyDelta(PENALTY_WRONG_SEC);
    const suffix = lang === 'en' ? ` (${delta} penalty)` : ` (${delta} straftid)`;
    showNotice(`${message}${suffix}`, 'error');
}

export function stopGameTimer() {
    flushElapsedTime();
    gameState.timerRunning = false;
    gameState.gameFinished = true;
    localStorage.setItem('vih_game_state', JSON.stringify(gameState));
}

export function updateState(newState) {
    flushElapsedTime();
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
        localStorage.removeItem(`vih_m${i}_v12_state`);
        localStorage.removeItem(`vih_m${i}_state`);
        localStorage.removeItem(`vih_m${i}_puzzle_state`);
        localStorage.removeItem(`vih_m${i}_sabotage_state`);
        localStorage.removeItem(`vih_m${i}_progress`);
    }
    lastTickAt = Date.now();
    updateState({
        ...defaultState,
        chapter: targetChapter,
        lang: currentLang,
        elapsedMs: 0,
        penaltyMs: 0,
        wrongCount: 0,
        hintsUsedCount: 0,
        unlockedHelp: {},
        timerRunning: false,
        gameFinished: false
    });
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
        if (!gameState.gameFinished) {
            gameState.timerRunning = true;
            lastTickAt = Date.now();
            localStorage.setItem('vih_game_state', JSON.stringify(gameState));
        }
        showMission(app, gameState.chapter, gameState.role);
        return;
    }

    if (gameState.chapter === 7) {
        showFinale(app, gameState.role);
        return;
    }

    resetGameStorage(0);
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        flushElapsedTime();
    } else {
        lastTickAt = Date.now();
    }
});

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

// Registrér PWA Service Worker (undgår cache-konflikt på localhost under udvikling, medmindre man tester PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}
