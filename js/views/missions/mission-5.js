// js/views/missions/mission-5.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

let m5AudioCtx = null;
let morsePlaybackTimers = [];
let bbcMp3Audio = null;
let bbcMp3SrcLoaded = '';
let bbcMp3Missing = false;

function getM5AudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!m5AudioCtx) {
        m5AudioCtx = new Ctx();
    }
    if (m5AudioCtx.state === 'suspended') {
        m5AudioCtx.resume().catch(() => {});
    }
    return m5AudioCtx;
}

function clearMorseTimers() {
    morsePlaybackTimers.forEach(t => clearTimeout(t));
    morsePlaybackTimers = [];
    const lamp = document.getElementById('m5-morse-lamp');
    if (lamp) lamp.classList.remove('is-blinking');
}

// Afspiller kaldesignalet •••-  -••  •--- (V D J) med ægte CW-telegraftone + kortbølge-susen og synkron glødelampe
function playMorseCallsignAudio() {
    clearMorseTimers();
    const pattern = ['.', '.', '.', '-', ' ', '-', '.', '.', ' ', '.', '-', '-', '-'];
    const unitSec = 0.11;

    try {
        const ctx = getM5AudioCtx();
        const now = ctx ? ctx.currentTime + 0.03 : 0;

        // Kortbølge-ætersusen i baggrunden under afspilning
        let totalDur = 0.15;
        pattern.forEach(sym => {
            if (sym === '.') totalDur += unitSec * 2;
            else if (sym === '-') totalDur += unitSec * 4;
            else totalDur += unitSec * 2.6;
        });

        if (ctx) {
            const bufSize = Math.floor(ctx.sampleRate * totalDur);
            const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < bufSize; i++) {
                data[i] = (Math.random() * 2 - 1) * 0.035;
            }
            const noiseSrc = ctx.createBufferSource();
            noiseSrc.buffer = noiseBuf;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(950, now);
            bp.Q.setValueAtTime(1.2, now);
            noiseSrc.connect(bp);
            bp.connect(ctx.destination);
            noiseSrc.start(now);
        }

        let offset = 0.05;
        pattern.forEach(sym => {
            if (sym === ' ') {
                offset += unitSec * 2.5;
                return;
            }
            const dur = sym === '-' ? unitSec * 3 : unitSec;
            if (ctx) {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(690, now + offset);
                gain.gain.setValueAtTime(0.001, now + offset);
                gain.gain.linearRampToValueAtTime(0.2, now + offset + 0.01);
                gain.gain.setValueAtTime(0.2, now + offset + dur - 0.012);
                gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + offset);
                osc.stop(now + offset + dur + 0.01);
            }

            const startMs = Math.round(offset * 1000);
            const endMs = Math.round((offset + dur) * 1000);
            morsePlaybackTimers.push(setTimeout(() => {
                const lamp = document.getElementById('m5-morse-lamp');
                if (lamp) lamp.classList.add('is-blinking');
            }, startMs));
            morsePlaybackTimers.push(setTimeout(() => {
                const lamp = document.getElementById('m5-morse-lamp');
                if (lamp) lamp.classList.remove('is-blinking');
            }, endMs));

            offset += dur + unitSec;
        });
    } catch {
        // Ignorér WebAudio-fejl
    }
}

// Tysk støjsender-hyl ved forkert frekvens eller mellembølge
function playJammerSquealSound() {
    try {
        const ctx = getM5AudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'sawtooth';
        osc2.type = 'square';
        osc1.frequency.setValueAtTime(340, now);
        osc1.frequency.linearRampToValueAtTime(510, now + 0.22);
        osc1.frequency.linearRampToValueAtTime(290, now + 0.52);

        osc2.frequency.setValueAtTime(92, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.56);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.58);
        osc2.stop(now + 0.58);
    } catch {
        // Ignorér WebAudio-fejl
    }
}

// BBC Londons ikoniske 1940'er V-pausesignal ("bum-bum-bum-BUM": G - G - G - Eb på pauke/klokke)
function playBbcVictoryChime() {
    try {
        const ctx = getM5AudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime + 0.04;
        const notes = [
            { freq: 196.0, start: 0.00, dur: 0.17 },
            { freq: 196.0, start: 0.22, dur: 0.17 },
            { freq: 196.0, start: 0.44, dur: 0.17 },
            { freq: 155.56, start: 0.70, dur: 0.75 }
        ];
        notes.forEach(n => {
            const osc = ctx.createOscillator();
            const overtone = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            overtone.type = 'sine';
            osc.frequency.setValueAtTime(n.freq, now + n.start);
            overtone.frequency.setValueAtTime(n.freq * 2, now + n.start);

            gain.gain.setValueAtTime(0.001, now + n.start);
            gain.gain.linearRampToValueAtTime(0.24, now + n.start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

            osc.connect(gain);
            overtone.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + n.start);
            overtone.start(now + n.start);
            osc.stop(now + n.start + n.dur + 0.03);
            overtone.stop(now + n.start + n.dur + 0.03);
        });
    } catch {
        // Ignorér WebAudio-fejl
    }
}

function formatAudioSeconds(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = String(total % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function getOrCreateBbcMp3(src) {
    if (!src) return null;
    if (!bbcMp3Audio || bbcMp3SrcLoaded !== src) {
        if (bbcMp3Audio) {
            try { bbcMp3Audio.pause(); } catch {}
        }
        bbcMp3SrcLoaded = src;
        bbcMp3Missing = false;
        bbcMp3Audio = new Audio(src);
        bbcMp3Audio.preload = 'metadata';

        bbcMp3Audio.addEventListener('error', () => {
            bbcMp3Missing = true;
            syncBbcAudioUi();
        });

        bbcMp3Audio.addEventListener('loadedmetadata', () => {
            bbcMp3Missing = false;
            syncBbcAudioUi();
        });

        bbcMp3Audio.addEventListener('timeupdate', () => {
            // Stop automatisk afspilningen hvis spilleren har forladt Mission 5
            if (!document.getElementById('m5-bbc-broadcast-box')) {
                bbcMp3Audio.pause();
                return;
            }
            syncBbcAudioUi();
        });

        bbcMp3Audio.addEventListener('play', syncBbcAudioUi);
        bbcMp3Audio.addEventListener('pause', syncBbcAudioUi);
        bbcMp3Audio.addEventListener('ended', syncBbcAudioUi);
    }
    return bbcMp3Audio;
}

function syncBbcAudioUi() {
    const playBtn = document.getElementById('btn-bbc-play-toggle');
    const timeEl = document.getElementById('bbc-audio-time');
    const fillEl = document.getElementById('bbc-progress-fill');
    const lampEl = document.getElementById('bbc-onair-dot');
    const lang = getLang();

    if (!playBtn) return;

    if (!bbcMp3Audio || bbcMp3Missing) {
        playBtn.textContent = lang === 'da' ? '🔊 Afspil BBC V-signal' : '🔊 Play BBC V-Signal';
        if (timeEl) timeEl.textContent = 'KL. 20:36';
        if (fillEl) fillEl.style.width = '100%';
        if (lampEl) lampEl.classList.add('is-live');
        return;
    }

    const isPlaying = !bbcMp3Audio.paused && !bbcMp3Audio.ended;
    playBtn.textContent = isPlaying
        ? (lang === 'da' ? '⏸ Pause udsendelsen' : '⏸ Pause broadcast')
        : (lang === 'da' ? '▶ Hør Frihedsbudskabet' : '▶ Play Broadcast');

    if (lampEl) {
        lampEl.classList.toggle('is-live', isPlaying);
    }

    const cur = bbcMp3Audio.currentTime || 0;
    const dur = bbcMp3Audio.duration || 0;
    if (timeEl) {
        timeEl.textContent = dur > 0
            ? `${formatAudioSeconds(cur)} / ${formatAudioSeconds(dur)}`
            : formatAudioSeconds(cur);
    }
    if (fillEl) {
        const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : (isPlaying ? 35 : 0);
        fillEl.style.width = `${pct}%`;
    }
}

function triggerBbcBroadcastStart(mission) {
    const audio = getOrCreateBbcMp3(mission.liberationAudioSrc);
    if (!audio || bbcMp3Missing) {
        playBbcVictoryChime();
        return;
    }
    playBbcVictoryChime();
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
            // Enten mangler MP3-filen endnu, eller browseren venter på klik på Play-knappen
            syncBbcAudioUi();
        });
    }
}

const DEFAULT_M5_STATE = {
    schema: 3,
    activeHotspot: "table",
    decoyRoom: null,
    raidChoices: { 1: null, 2: null, 3: null },
    raidSurvived: false,
    radioUnlocked: false,
    band: "MW",
    freq: 410,
    gain: 65,
    signalSynced: false,
    liberationComplete: false
};

function loadM5State() {
    try {
        const raw = JSON.parse(localStorage.getItem('vih_m5_v9_state') || 'null');
        if (!raw || raw.schema !== 3) {
            return JSON.parse(JSON.stringify(DEFAULT_M5_STATE));
        }
        return {
            ...JSON.parse(JSON.stringify(DEFAULT_M5_STATE)),
            ...raw,
            raidChoices: { ...DEFAULT_M5_STATE.raidChoices, ...(raw.raidChoices || {}) }
        };
    } catch {
        return JSON.parse(JSON.stringify(DEFAULT_M5_STATE));
    }
}

export function initMission5(container, char, missionData, onComplete) {
    let state = loadM5State();

    // Hvis vi ikke står på den åbne BBC-modtager, sørg for at evt. MP3 er sat på pause
    if (bbcMp3Audio && (char.team !== 'Skole' || !state.signalSynced)) {
        try { bbcMp3Audio.pause(); } catch {}
    }

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole'
                ? renderSchoolObservationsAndRadio(missionData, state)
                : renderResistanceRaidAndWheel(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM5(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM5(container, char, missionData, state, onComplete);
    }
}

// ==================== THORMOD TRIN 1: VISUELT JOMSBORG STUE- & VAGTKORT (SVG) ====================
function renderJomsborgRaidSvg(mission, state) {
    const lang = getLang();
    const hs = state.activeHotspot || 'table';

    return `
        <div class="jomsborg-raid-map-wrap">
            <svg viewBox="0 0 480 236" class="jomsborg-raid-svg" role="img" aria-label="Jomsborg opholdsstue under razziaen">
                <defs>
                    <linearGradient id="jbFloor" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#33291f"/>
                        <stop offset="100%" stop-color="#241c15"/>
                    </linearGradient>
                </defs>

                <!-- Yderområde & Bagvinduets lyskegle -->
                <rect width="480" height="236" rx="6" fill="#181c20"/>
                <polygon points="222,6 175,44 269,44" fill="#fde047" opacity="0.22"/>
                <text x="222" y="16" text-anchor="middle" fill="#fde047" font-size="8" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? '🔦 PROJEKTØR VED BAGVINDUE' : '🔦 REAR WINDOW SEARCHLIGHT'}
                </text>

                <!-- Jomsborgs opholdsstue -->
                <rect x="26" y="34" width="428" height="156" rx="4" fill="url(#jbFloor)" stroke="#8c7a61" stroke-width="3"/>

                <!-- Køkkendør mod vest (4 soldater larmer) -->
                <rect x="28" y="42" width="92" height="62" rx="3" fill="#421c1c" stroke="#f87171" stroke-width="1.3"/>
                <text x="74" y="66" text-anchor="middle" fill="#fecaca" font-size="8.2" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'KØKKENGANG' : 'KITCHEN'}
                </text>
                <text x="74" y="81" text-anchor="middle" fill="#fca5a5" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? '✕ 4 SOLDATER' : '✕ 4 SOLDIERS'}
                </text>

                <!-- 1. BORDET I MIDTEN (Aasbergs åbne dagbog) -->
                <g class="raid-svg-zone" data-hotspot-jump="table" style="cursor: pointer;">
                    <rect x="164" y="68" width="136" height="72" rx="4"
                        fill="#5c4228"
                        stroke="${hs === 'table' ? '#fde047' : '#bfa782'}"
                        stroke-width="${hs === 'table' ? '2.8' : '1.5'}"/>
                    <!-- Opslået kladdehæfte -->
                    <rect x="206" y="83" width="38" height="26" rx="2" fill="#f8f5ea" stroke="#332c22" stroke-width="1"/>
                    <line x1="225" y1="83" x2="225" y2="109" stroke="#78716c" stroke-width="1"/>
                    <circle cx="262" cy="96" r="6" fill="#d6d3d1" stroke="#44403c" stroke-width="1.2"/>
                    <text x="232" y="129" text-anchor="middle" fill="#fef3c7" font-size="8.5" font-weight="bold" font-family="monospace">
                        1. ${lang === 'da' ? 'AASBERGS DAGBOG' : 'OPEN DIARY'}
                    </text>
                </g>

                <!-- 2. DENCKER & OFFICEREN MOD ØST -->
                <g class="raid-svg-zone" data-hotspot-jump="dencker" style="cursor: pointer;">
                    <rect x="332" y="54" width="108" height="88" rx="4"
                        fill="#273238"
                        stroke="${hs === 'dencker' ? '#fde047' : '#7c8b95'}"
                        stroke-width="${hs === 'dencker' ? '2.8' : '1.4'}"/>
                    <circle cx="364" cy="84" r="10" fill="#d97706" stroke="#fef3c7" stroke-width="1.3"/>
                    <text x="364" y="88" text-anchor="middle" fill="#1c1917" font-size="9" font-weight="bold" font-family="monospace">D</text>
                    <circle cx="408" cy="84" r="10" fill="#475569" stroke="#cbd5e1" stroke-width="1.3"/>
                    <text x="408" y="88" text-anchor="middle" fill="#f8fafc" font-size="8.5" font-weight="bold" font-family="monospace">OFF</text>
                    <text x="386" y="114" text-anchor="middle" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace">
                        2. 9mm I LOMMER
                    </text>
                    <text x="386" y="128" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-family="monospace">
                        ${lang === 'da' ? 'Klirrer ved skridt!' : 'Clinks if moving!'}
                    </text>
                </g>

                <!-- 3. HOVEDDØREN MOD SYD & DE 3 VAGTPOSTER -->
                <g class="raid-svg-zone" data-hotspot-jump="exits" style="cursor: pointer;">
                    <rect x="148" y="182" width="184" height="44" rx="4"
                        fill="#223026"
                        stroke="${hs === 'exits' ? '#fde047' : '#65a36e'}"
                        stroke-width="${hs === 'exits' ? '2.8' : '1.5'}"/>
                    <circle cx="174" cy="204" r="6" fill="#991b1b"/>
                    <circle cx="240" cy="216" r="6" fill="#991b1b"/>
                    <circle cx="306" cy="204" r="6" fill="#991b1b"/>
                    <text x="240" y="198" text-anchor="middle" fill="#dcfce7" font-size="8.4" font-weight="bold" font-family="monospace">
                        3. ${lang === 'da' ? 'HOVEDDØR (3 VAGTER)' : 'FRONT DOOR (3 SENTRIES)'}
                    </text>
                    <text x="240" y="210" text-anchor="middle" fill="#bbf7d0" font-size="7.3" font-family="monospace">
                        ${lang === 'da' ? 'Stopper kun løb & pakker' : 'Halts only running & bags'}
                    </text>
                </g>
            </svg>
        </div>
    `;
}

// ==================== EISFELDT TRIN 1: TAKTISK RUM- & DEPOTPLAN (SVG) ====================
function renderTacticalEscapeSvg() {
    const lang = getLang();
    return `
        <div class="tactical-escape-svg-wrap">
            <svg viewBox="0 0 480 156" class="tactical-escape-svg" role="img" aria-label="Jomsborg sikkerhedszoner og Horsensvejen">
                <rect width="480" height="156" rx="5" fill="#1d2226" stroke="#4b5563" stroke-width="1.8"/>
                <text x="14" y="20" fill="#cbd5e1" font-size="9" font-weight="bold" font-family="monospace" letter-spacing="0.8">
                    ${lang === 'da' ? 'KOMPAGNIETS KORT OVER JOMSBORGS SIDEGANGE:' : 'COMPANY SECURITY PLAN OF JOMSBORG WINGS:'}
                </text>

                <!-- Ross' værelse: FARLIGT (våbendepot under sengen!) -->
                <rect x="14" y="32" width="142" height="58" rx="4" fill="#3f1a1a" stroke="#f87171" stroke-width="1.4"/>
                <text x="85" y="52" text-anchor="middle" fill="#fecaca" font-size="8.5" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? "ROSS' VÆRELSE" : "ROSS'S ROOM"}
                </text>
                <text x="85" y="68" text-anchor="middle" fill="#fca5a5" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? '⚠️ VÅBEN UNDER SENG!' : '⚠️ ARMS UNDER BED!'}
                </text>

                <!-- Omklædningsgangen: REN (kun vådt træningstøj – sikker afledning for Thormod!) -->
                <rect x="169" y="32" width="142" height="58" rx="4" fill="#1b3324" stroke="#6ee7b7" stroke-width="1.4"/>
                <text x="240" y="52" text-anchor="middle" fill="#d1fae5" font-size="8.5" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'OMKLÆDNINGSGANG' : 'LOCKER HALLWAY'}
                </text>
                <text x="240" y="68" text-anchor="middle" fill="#a7f3d0" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? '✓ REN (KUN IDRÆTSTØJ)' : '✓ CLEAN (GYM GEAR ONLY)'}
                </text>

                <!-- Køkkengangen: BLOKERET -->
                <rect x="324" y="32" width="142" height="58" rx="4" fill="#332718" stroke="#fbbf24" stroke-width="1.4"/>
                <text x="395" y="52" text-anchor="middle" fill="#fef3c7" font-size="8.5" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'KØKKENGANGEN' : 'KITCHEN WING'}
                </text>
                <text x="395" y="68" text-anchor="middle" fill="#fde68a" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? '⚠️ TELEFON & PATRULJE' : '⚠️ PATROL PRESENT'}
                </text>

                <!-- Nederst: Denckers mål mod de 4 grupper på Horsensvej -->
                <path d="M 34 124 L 438 124" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>
                <circle cx="34" cy="124" r="5" fill="#f59e0b"/>
                <circle cx="438" cy="124" r="6" fill="#4ade80"/>
                <text x="236" y="116" text-anchor="middle" fill="#e2e8f0" font-size="8.2" font-family="monospace">
                    ${lang === 'da' ? 'JOMSBORG ➔ SKOVBRYNET ➔ DE 4 GRUPPER PÅ HORSENSVEJ' : 'JOMSBORG ➔ WOODS ➔ 4 SQUADS ON HORSENSVEJ'}
                </text>
                <text x="236" y="142" text-anchor="middle" fill="#94a3b8" font-size="7.6" font-family="Georgia, serif">
                    ${lang === 'da'
                        ? 'Spørg Thormod om bordet, frakkelommerne og vagternes ordre før Dencker sendes ud'
                        : 'Ask Thormod about the diary, coat pockets, and sentry orders before moving Dencker'}
                </text>
            </svg>
        </div>
    `;
}

// ==================== EISFELDT TRIN 2: VISUEL SOE MORSE- & FREKVENSSKIVE (SVG) ====================
function renderSoeCipherWheelSvg(mission) {
    const lang = getLang();
    return `
        <div class="soe-wheel-frame">
            <svg viewBox="0 0 460 286" class="soe-wheel-svg" role="img" aria-label="SOE London Kodeskive">
                <defs>
                    <linearGradient id="soeOlive" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#262b22"/>
                        <stop offset="100%" stop-color="#181c16"/>
                    </linearGradient>
                </defs>
                <rect width="460" height="286" rx="6" fill="url(#soeOlive)" stroke="#657058" stroke-width="2"/>
                <text x="230" y="22" text-anchor="middle" fill="#ecfccb" font-size="9.5" font-weight="bold" font-family="monospace" letter-spacing="0.9">
                    ${lang === 'da' ? 'SOE LONDON • MORSE- & STØJSENDERNØGLE (4. MAJ)' : 'SOE LONDON • MORSE & JAMMER KEY (MAY 4)'}
                </text>

                <!-- 6 visuelle kodesektor-kort i et skarpt 3x2 teknisk instrumentpanel -->
                ${mission.cipherWheel.map((item, idx) => {
                    const col = idx % 3;
                    const row = Math.floor(idx / 3);
                    const x = 16 + col * 146;
                    const y = 34 + row * 84;
                    return `
                        <g>
                            <rect x="${x}" y="${y}" width="136" height="74" rx="4" fill="#121611" stroke="#7c8a6b" stroke-width="1.3"/>
                            <rect x="${x + 7}" y="${y + 7}" width="26" height="22" rx="3" fill="#365314" stroke="#a3e635" stroke-width="1"/>
                            <text x="${x + 20}" y="${y + 22}" text-anchor="middle" fill="#f7fee7" font-size="12" font-weight="bold" font-family="monospace">${item.letter}</text>
                            <text x="${x + 84}" y="${y + 22}" text-anchor="middle" fill="#fde047" font-size="13" font-weight="bold" font-family="monospace" letter-spacing="2">${item.morse}</text>

                            <line x1="${x + 7}" y1="${y + 35}" x2="${x + 129}" y2="${y + 35}" stroke="#3f4a36" stroke-width="0.9"/>
                            <text x="${x + 9}" y="${y + 49}" fill="#cbd5e1" font-size="8.1" font-family="monospace">
                                1.${lang === 'da' ? 'Grund' : 'Base'}: <tspan fill="#f8fafc" font-weight="bold">${item.base} kHz</tspan>
                            </text>
                            <text x="${x + 9}" y="${y + 64}" fill="#cbd5e1" font-size="8.1" font-family="monospace">
                                2.${lang === 'da' ? 'Spring' : 'Shift'}: <tspan fill="#86efac" font-weight="bold">${item.shift}</tspan> • 3.<tspan fill="#bae6fd" font-weight="bold">${item.db}</tspan>
                            </text>
                        </g>
                    `;
                }).join('')}

                <!-- 3 knivskarpe SOE-regler nederst på skiven -->
                <rect x="16" y="206" width="428" height="68" rx="4" fill="#111510" stroke="#84cc16" stroke-width="1.1"/>
                <text x="26" y="223" fill="#d9f99d" font-size="8.4" font-weight="bold" font-family="monospace">
                    ${lang === 'da'
                        ? '1. TEGN = Grundfrekvens (kHz)   •   3. TEGN = Filterstyrke (dB)'
                        : '1ST SIGN = Base Frequency (kHz)   •   3RD SIGN = Filter Gain (dB)'}
                </text>
                <text x="26" y="241" fill="#fde047" font-size="8.4" font-weight="bold" font-family="monospace">
                    ${lang === 'da'
                        ? '2. TEGN = Nød-spring (+/- kHz), HVIS grundfrekvensen rammes af støjsender!'
                        : '2ND SIGN = Jammer Shift (+/- kHz) IF base frequency is being jammed!'}
                </text>
                <text x="26" y="259" fill="#bae6fd" font-size="8.2" font-family="monospace">
                    ${lang === 'da'
                        ? 'BØLGEBÅND: Normalt Mellembølge (MW) – ved tysk støjsender på MW skiftes til KORT (SW 41m)!'
                        : 'WAVEBAND: Normally Medium (MW) — if MW is jammed, switch to SHORTWAVE (SW 41m)!'}
                </text>
            </svg>
        </div>
    `;
}

function renderSchoolObservationsAndRadio(mission, state) {
    const lang = getLang();

    if (!state.radioUnlocked) {
        const currentHs = mission.roomHotspots.find(h => h.id === state.activeHotspot) || mission.roomHotspots[0];

        return `
            <div class="dossier-workstation">
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>👀 ${lang === 'da' ? 'JOMSBORGS OPHOLDSSTUE (3. MAJ KL. 21:40)' : 'JOMSBORG COMMON ROOM (MAY 3, 21:40)'}</strong>
                    </div>

                    ${renderJomsborgRaidSvg(mission, state)}

                    <!-- 3 kompakte linse-faner under rumtegningen -->
                    <div class="raid-hotspot-tabs">
                        ${mission.roomHotspots.map(h => `
                            <button type="button"
                                class="raid-hotspot-btn ${currentHs.id === h.id ? 'is-active' : ''}"
                                data-hotspot-jump="${h.id}">
                                ${h.icon} ${pick(h.tabLabel)}
                            </button>
                        `).join('')}
                    </div>
                    <div class="raid-hotspot-readout">
                        <strong>${currentHs.icon} ${pick(currentHs.headline)}:</strong>
                        <span>${pick(currentHs.fact)}</span>
                    </div>

                    <div class="blackout-controls-box" style="margin-top: 12px;">
                        <span class="blackout-group-label">1. ${lang === 'da'
                            ? 'LOK SOLDATERNE IND I EN SIKKER SIDEGANG (SPØRG EISFELDT OM KORTET):'
                            : 'LURE SOLDIERS INTO A SAFE WING (CHECK EISFELDT\'S SECURITY PLAN):'}</span>
                        <div class="decoy-room-row">
                            ${mission.decoyRooms.map(rm => {
                                const active = state.decoyRoom === rm.id;
                                return `
                                    <button type="button" class="decoy-room-btn ${active ? 'is-picked' : ''}" data-decoy-id="${rm.id}">
                                        <span>${rm.icon}</span> <strong>${pick(rm.label)}</strong>
                                    </button>
                                `;
                            }).join('')}
                        </div>

                        <span class="blackout-group-label" style="margin-top: 11px;">2. ${lang === 'da'
                            ? 'ÅBN FORSTANDERENS RADIOSKAB MED DENCKERS MELDING:'
                            : 'UNLOCK PRINCIPAL\'S RADIO CABINET WITH DENCKER\'S SIGNAL:'}</span>
                        <div class="stamp-input-group">
                            <input type="text" id="m5-cabinet-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                placeholder="${lang === 'da' ? 'MELDING FRA FLUGTEN...' : 'ESCAPE SIGNAL...'}">
                            <button type="button" id="btn-unlock-cabinet" class="btn btn-primary">${lang === 'da' ? 'ÅBN SKAB' : 'UNLOCK'}</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ==================== THORMOD TRIN 2: 1945 KORTBØLGERADIO & FRIHEDSBUDSKABET ====================
    return `
        <div class="dossier-workstation">
            <div class="step-done-strip">
                <span>✓ ${lang === 'da'
                    ? 'Patruljen lokket i omklædningsgangen & Dencker nåede Horsensvej — radioen er klar!'
                    : 'Patrol diverted to locker hallway & Dencker reached Horsensvej — radio is out!'}</span>
            </div>

            <div class="bakelite-radio-cabinet fade-in" style="margin-top: 12px;">
                <div class="radio-brass-header">
                    <div class="radio-brand-title">
                        <span class="tube-glow-dot"></span>
                        <strong>BBC / SOE MARK III MODTAGER • 4. MAJ KL. 20:35</strong>
                    </div>
                    <button type="button" id="btn-play-morse-audio" class="morse-audio-btn">
                        🔊 ${lang === 'da' ? 'Lyt til morse' : 'Play Morse'}
                    </button>
                </div>

                <div class="morse-strip-panel">
                    <div class="morse-lamp-wrap">
                        <span id="m5-morse-lamp" class="morse-signal-lamp" aria-hidden="true"></span>
                        <small>${lang === 'da' ? 'KALDESIGNAL:' : 'CALLSIGN:'}</small>
                    </div>
                    <strong class="morse-code-big">${mission.morseSignalShownOnSchool}</strong>
                </div>

                <div class="jammer-alert-strip">
                    ⚡ ${lang === 'da'
                        ? 'TYSK STØJSENDER VED VEJLE: Blokerer <strong>MELLEM (MW)</strong> samt frekvensen <strong>410 kHz</strong>!'
                        : 'GERMAN JAMMER IN VEJLE: Blocking <strong>MEDIUM (MW)</strong> and frequency <strong>410 kHz</strong>!'}
                </div>

                <div class="oscilloscope-screen" id="scope-screen">
                    <svg class="wave-svg" viewBox="0 0 500 104" preserveAspectRatio="none">
                        <path id="scope-wave-path" d="" fill="none" stroke="#4ade80" stroke-width="3" />
                    </svg>
                </div>

                ${!state.signalSynced ? `
                    <div class="radio-controls-deck">
                        <div class="radio-control-block">
                            <span class="radio-dial-label">1. ${lang === 'da' ? 'BØLGEBÅND' : 'WAVEBAND'}</span>
                            <div class="waveband-btn-row">
                                ${mission.wavebands.map(wb => `
                                    <button type="button"
                                        class="radio-toggle-btn ${state.band === wb.id ? 'is-on' : ''}"
                                        data-band-id="${wb.id}">
                                        ${pick(wb.label)}
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <div class="radio-control-block">
                            <div class="freq-readout-row">
                                <span class="radio-dial-label">2. ${lang === 'da' ? 'FREKVENSSKALA' : 'FREQUENCY DIAL'}</span>
                                <strong class="freq-amber-digits"><span id="freq-val">${state.freq}</span> kHz</strong>
                            </div>
                            <div class="freq-tuner-bar">
                                <button type="button" class="freq-step-btn" id="btn-freq-down">−10</button>
                                <input type="range" id="freq-slider" min="360" max="520" step="10" value="${state.freq}">
                                <button type="button" class="freq-step-btn" id="btn-freq-up">+10</button>
                            </div>
                        </div>

                        <div class="radio-control-block">
                            <span class="radio-dial-label">3. ${lang === 'da' ? 'FILTER / STØJSPÆRRE (dB)' : 'FILTER GAIN (dB)'}</span>
                            <div class="gain-btn-row">
                                ${mission.gainSteps.map(g => `
                                    <button type="button"
                                        class="radio-toggle-btn ${state.gain === g ? 'is-on' : ''}"
                                        data-gain-val="${g}">
                                        ${g} dB
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <div style="text-align: right; margin-top: 10px;">
                            <button type="button" id="btn-lock-m5-radio" class="btn btn-primary">
                                ${lang === 'da' ? 'STIL IND PÅ LONDON ➔' : 'TUNE IN TO LONDON ➔'}
                            </button>
                        </div>
                    </div>
                ` : `
                    <!-- BBC LONDON UDSENDELSEN & MP3-AFSPILLER -->
                    <div class="bbc-broadcast-panel fade-in" id="m5-bbc-broadcast-box">
                        <div class="bbc-onair-bar">
                            <span class="bbc-onair-badge">
                                <span id="bbc-onair-dot" class="bbc-onair-dot is-live"></span>
                                BBC LONDON • 4. MAJ 1945 KL. 20:36
                            </span>
                            <span id="bbc-audio-time" class="bbc-audio-time">KL. 20:36</span>
                        </div>

                        <div class="bbc-progress-track">
                            <div id="bbc-progress-fill" class="bbc-progress-fill"></div>
                        </div>

                        <div class="bbc-player-controls">
                            <button type="button" id="btn-bbc-play-toggle" class="bbc-play-btn">
                                ▶ ${lang === 'da' ? 'Hør Frihedsbudskabet' : 'Play Broadcast'}
                            </button>
                            <button type="button" id="btn-bbc-restart" class="bbc-restart-btn" title="${lang === 'da' ? 'Start forfra' : 'Restart'}">
                                ↺ ${lang === 'da' ? 'Forfra' : 'Replay'}
                            </button>
                        </div>

                        <blockquote class="bbc-quote-strip">
                            ${pick(mission.bbcTranscriptSnippet)}
                        </blockquote>

                        <div class="bbc-coded-greeting-box">
                            <small>${lang === 'da'
                                ? 'AFTENENS SÆRMELDING TIL GRUPPEN I VEJLE (MELD TIL EISFELDT):'
                                : 'CODED GREETING TO THE VEJLE CELL (GIVE TO EISFELDT):'}</small>
                            <strong>»${pick(mission.bbcGreetingReveal)}«</strong>
                        </div>
                    </div>
                `}
            </div>
        </div>
    `;
}

function renderResistanceRaidAndWheel(mission, state) {
    const lang = getLang();
    const allRaidPicked = Boolean(state.raidChoices[1] && state.raidChoices[2] && state.raidChoices[3]);

    return `
        <div class="dossier-workstation">
            ${!state.raidSurvived ? `
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>🚨 ${lang === 'da' ? 'DENCKERS FLUGT FRA JOMSBORG (KL. 21:40)' : 'DENCKER\'S ESCAPE FROM JOMSBORG (21:40)'}</strong>
                    </div>

                    ${renderTacticalEscapeSvg()}

                    <div class="tactical-maneuver-stack">
                        ${mission.raidTactics.map(row => `
                            <div class="maneuver-row-card">
                                <span class="maneuver-row-title">${pick(row.label)}</span>
                                <div class="maneuver-chips-grid">
                                    ${row.options.map(opt => {
                                        const active = state.raidChoices[row.step] === opt.id;
                                        return `
                                            <button type="button"
                                                class="maneuver-chip-btn ${active ? 'is-chosen' : ''}"
                                                data-raid-step="${row.step}"
                                                data-letter="${opt.id}">
                                                <span class="m-chip-icon">${opt.icon}</span>
                                                <span class="m-chip-text">${pick(opt.title)}</span>
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="margin-top: 12px; text-align: right;">
                        <button type="button" id="btn-execute-bluff" class="btn btn-primary" ${allRaidPicked ? '' : 'disabled'}>
                            ${lang === 'da' ? 'SEND DENCKER UD I MØRKET ➔' : 'SEND DENCKER OUT ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Dencker nåede de 4 grupper! Meld kodeordet til Thormods radioskab: ${mission.radioUnlockWord}`
                        : `Dencker warned the 4 squads! Codeword for Thormod's radio cabinet: ${mission.radioUnlockWord}`}</span>
                </div>

                <div class="fade-in" style="margin-top: 12px;">
                    ${renderSoeCipherWheelSvg(mission)}
                </div>

                <div class="safe-container fade-in" style="margin-top: 14px;">
                    <div class="safe-header">
                        <h4>🇩🇰 ${lang === 'da' ? 'BBC\'S SÆRMELDING TIL GRUPPEN (4. MAJ KL. 20:36)' : 'BBC CODED GREETING TO THE CELL (MAY 4, 20:36)'}</h4>
                        <p>${lang === 'da'
                            ? 'Når Thormod har fanget London på radioen, indtaster du særmeldingen efter frihedsbudskabet:'
                            : 'Once Thormod tunes into London, enter the personal coded greeting announced after the news:'}</p>
                    </div>

                    ${!state.liberationComplete ? `
                        <div class="safe-keypad">
                            <input type="text" id="m5-lib-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                placeholder="${lang === 'da' ? 'SÆRMELDING...' : 'CODED GREETING...'}" class="safe-input safe-input-word">
                            <button type="button" id="btn-confirm-m5" class="btn btn-primary">${lang === 'da' ? 'BEKRÆFT' : 'CONFIRM'}</button>
                        </div>
                    ` : `
                        <div class="safe-opened-box fade-in">
                            <div class="stamp-reveal">
                                <span class="stamp-title">${lang === 'da' ? '4. MAJ 1945 KL. 20:36:' : 'MAY 4, 1945 AT 20:36:'}</span>
                                <div class="big-stamp" style="color: #86efac; border-color: #86efac;">DANMARK ER FRIT!</div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function drawWave(band, freq, gain, isSynced, mission) {
    const path = document.getElementById('scope-wave-path');
    if (!path) return;
    const pts = [];
    const midY = 52;
    const bandPenalty = band === mission.targetBand ? 0 : 14;
    const freqDist = Math.abs(freq - mission.targetFrequency) / 10;
    const gainDist = Math.abs(gain - mission.targetGain) / 5;
    const totalChaos = isSynced ? 0 : (bandPenalty + freqDist * 3.5 + gainDist * 2.5);

    const fFactor = freq / 82;
    const amp = isSynced ? 33 : Math.min(40, (gain / 100) * 38);

    for (let x = 0; x <= 500; x += 5) {
        const jam = isSynced
            ? 0
            : (Math.sin(x * 0.41) * (totalChaos * 0.55) + Math.cos(x * 0.87) * (totalChaos * 0.38));
        const y = Math.max(6, Math.min(98, midY + Math.sin(x * 0.05 * fFactor) * amp + jam));
        pts.push(`${x},${y.toFixed(1)}`);
    }
    path.setAttribute('d', `M ${pts.join(' L ')}`);
    path.setAttribute('stroke', isSynced ? '#4ade80' : (totalChaos <= 5 ? '#fde047' : '#f59e0b'));
}

function setupSchoolM5(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m5_v9_state', JSON.stringify(state));
        initMission5(container, char, mission, onComplete);
    };

    container.querySelectorAll('[data-hotspot-jump]').forEach(el => {
        el.addEventListener('click', () => {
            state.activeHotspot = el.getAttribute('data-hotspot-jump');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-decoy-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.decoyRoom = btn.getAttribute('data-decoy-id');
            saveAndRefresh();
        });
    });

    const unlockCabBtn = container.querySelector('#btn-unlock-cabinet');
    if (unlockCabBtn) {
        unlockCabBtn.addEventListener('click', () => {
            const val = container.querySelector('#m5-cabinet-input').value;
            const wordOk = matchesCode(val, mission.validRadioUnlockWords);
            const decoyOk = state.decoyRoom === mission.expectedDecoyRoom;

            if (wordOk && decoyOk) {
                state.radioUnlocked = true;
                saveAndRefresh();
            } else if (!wordOk) {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert meldingsord til radioskabet – få kodeordet fra Eisfeldt når Dencker er ude."
                    : "Wrong signal word for the radio cabinet — get the codeword from Eisfeldt once Dencker escapes.");
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FARLIG AFLEDNING! Du sendte soldaterne mod et rum med skjulte våben eller tysk vagtpost – tjek Eisfeldts kort!"
                    : "UNSAFE DIVERSION! That wing holds hidden weapons or a German post — check Eisfeldt's security plan!");
            }
        });
    }

    const playMorseBtn = container.querySelector('#btn-play-morse-audio');
    if (playMorseBtn) {
        playMorseBtn.addEventListener('click', () => {
            playMorseCallsignAudio();
        });
    }

    container.querySelectorAll('[data-band-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.band = btn.getAttribute('data-band-id');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-gain-val]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.gain = parseInt(btn.getAttribute('data-gain-val'), 10);
            saveAndRefresh();
        });
    });

    const fSlider = container.querySelector('#freq-slider');
    if (fSlider) {
        const updateFreq = (newVal) => {
            const clamped = Math.max(360, Math.min(520, newVal));
            state.freq = clamped;
            fSlider.value = String(clamped);
            const lbl = container.querySelector('#freq-val');
            if (lbl) lbl.textContent = clamped;
            localStorage.setItem('vih_m5_v9_state', JSON.stringify(state));
            drawWave(state.band, state.freq, state.gain, false, mission);
        };

        fSlider.addEventListener('input', () => {
            updateFreq(parseInt(fSlider.value, 10));
        });

        const downBtn = container.querySelector('#btn-freq-down');
        const upBtn = container.querySelector('#btn-freq-up');
        if (downBtn) downBtn.addEventListener('click', () => updateFreq(state.freq - 10));
        if (upBtn) upBtn.addEventListener('click', () => updateFreq(state.freq + 10));
    }

    drawWave(state.band, state.freq, state.gain, state.signalSynced, mission);

    const lockBtn = container.querySelector('#btn-lock-m5-radio');
    if (lockBtn) {
        lockBtn.addEventListener('click', () => {
            const ok = state.band === mission.targetBand &&
                state.freq === mission.targetFrequency &&
                state.gain === mission.targetGain;

            if (ok) {
                clearMorseTimers();
                state.signalSynced = true;
                localStorage.setItem('vih_m5_v9_state', JSON.stringify(state));
                // Start BBC V-klokke + MP3-afspilning direkte i klik-hændelsen (så mobil-browsere tillader lyd!)
                triggerBbcBroadcastStart(mission);
                initMission5(container, char, mission, onComplete);
            } else {
                playJammerSquealSound();
                penalizeWrongGuess(lang === 'da'
                    ? "STØJSENDER PÅ KANALEN! Tjek bølgebånd, støjsender-springet (+30 kHz) og filterstyrken på Eisfeldts SOE-kodeskive."
                    : "JAMMER INTERFERENCE! Check waveband, jammer frequency shift, and filter gain on Eisfeldt's SOE code wheel.");
            }
        });
    }

    // Kontroller til den indbyggede BBC London MP3-afspiller når kanalen er låst
    if (state.signalSynced) {
        const audio = getOrCreateBbcMp3(mission.liberationAudioSrc);
        syncBbcAudioUi();

        const playToggleBtn = container.querySelector('#btn-bbc-play-toggle');
        if (playToggleBtn) {
            playToggleBtn.addEventListener('click', () => {
                if (!audio || bbcMp3Missing) {
                    playBbcVictoryChime();
                    return;
                }
                if (audio.paused || audio.ended) {
                    audio.play().catch(() => {
                        bbcMp3Missing = true;
                        playBbcVictoryChime();
                        syncBbcAudioUi();
                    });
                } else {
                    audio.pause();
                }
            });
        }

        const restartBtn = container.querySelector('#btn-bbc-restart');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                if (!audio || bbcMp3Missing) {
                    playBbcVictoryChime();
                    return;
                }
                audio.currentTime = 0;
                audio.play().catch(() => {
                    playBbcVictoryChime();
                });
            });
        }

        onComplete();
    }
}

function setupResistanceM5(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m5_v9_state', JSON.stringify(state));
        initMission5(container, char, mission, onComplete);
    };

    container.querySelectorAll('[data-raid-step]').forEach(btn => {
        btn.addEventListener('click', () => {
            const st = btn.getAttribute('data-raid-step');
            const lt = btn.getAttribute('data-letter');
            state.raidChoices[st] = lt;
            saveAndRefresh();
        });
    });

    const bluffBtn = container.querySelector('#btn-execute-bluff');
    if (bluffBtn) {
        bluffBtn.addEventListener('click', () => {
            const allOk = mission.raidTactics.every(m => state.raidChoices[m.step] === m.correct);
            if (allOk) {
                state.raidSurvived = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "MISTANKE VAKT! Enten raslede patronerne i frakken, dagbogen vakte opsigt, eller vagtposterne standsede Dencker ved udgangen!"
                    : "SUSPICION AROUSED! Either the cartridges clinked, the diary drew scrutiny, or the sentries halted Dencker!");
            }
        });
    }

    const confirmBtn = container.querySelector('#btn-confirm-m5');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            const val = container.querySelector('#m5-lib-input').value;
            if (matchesCode(val, mission.validLiberationWords)) {
                state.liberationComplete = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Ukendt særmelding – lyt til BBC-udsendelsen hos Thormod."
                    : "Unrecognized greeting — check the BBC broadcast on Thormod's radio.");
            }
        });
    }

    if (state.liberationComplete) {
        onComplete();
    }
}
