// js/views/missions/mission-3.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

let m3AudioCtx = null;

function getAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!m3AudioCtx) {
        m3AudioCtx = new Ctx();
    }
    if (m3AudioCtx.state === 'suspended') {
        m3AudioCtx.resume().catch(() => {});
    }
    return m3AudioCtx;
}

// Syntetiseret træ-knirken + fjedersmæld i WebAudio (ingen eksterne lydfiler)
function playWoodCreakSound() {
    try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;

        const creakOsc = ctx.createOscillator();
        creakOsc.type = 'sawtooth';
        creakOsc.frequency.setValueAtTime(74, now);
        creakOsc.frequency.linearRampToValueAtTime(42, now + 0.19);
        creakOsc.frequency.linearRampToValueAtTime(61, now + 0.34);
        creakOsc.frequency.exponentialRampToValueAtTime(29, now + 0.68);

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(19, now);
        lfoGain.gain.setValueAtTime(7, now);
        lfo.connect(lfoGain);
        lfoGain.connect(creakOsc.frequency);

        const bodyFilter1 = ctx.createBiquadFilter();
        bodyFilter1.type = 'bandpass';
        bodyFilter1.frequency.setValueAtTime(285, now);
        bodyFilter1.Q.setValueAtTime(5.2, now);

        const bodyFilter2 = ctx.createBiquadFilter();
        bodyFilter2.type = 'bandpass';
        bodyFilter2.frequency.setValueAtTime(760, now);
        bodyFilter2.Q.setValueAtTime(6.5, now);

        const creakGain = ctx.createGain();
        creakGain.gain.setValueAtTime(0.001, now);
        creakGain.gain.linearRampToValueAtTime(0.32, now + 0.05);
        creakGain.gain.setValueAtTime(0.24, now + 0.28);
        creakGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

        creakOsc.connect(bodyFilter1);
        creakOsc.connect(bodyFilter2);
        bodyFilter1.connect(creakGain);
        bodyFilter2.connect(creakGain);
        creakGain.connect(ctx.destination);

        const springOsc = ctx.createOscillator();
        const springGain = ctx.createGain();
        springOsc.type = 'triangle';
        springOsc.frequency.setValueAtTime(195, now + 0.06);
        springOsc.frequency.exponentialRampToValueAtTime(118, now + 0.30);
        springGain.gain.setValueAtTime(0.001, now);
        springGain.gain.setValueAtTime(0.14, now + 0.06);
        springGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

        springOsc.connect(springGain);
        springGain.connect(ctx.destination);

        creakOsc.start(now);
        lfo.start(now);
        springOsc.start(now);
        creakOsc.stop(now + 0.74);
        lfo.stop(now + 0.74);
        springOsc.stop(now + 0.34);
    } catch {
        // Ignorér lyd-fejl på enheder uden WebAudio
    }
}

function playSilentLatchSound(isFinalOpen = false) {
    try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(isFinalOpen ? 135 : 155, now);
        osc.frequency.exponentialRampToValueAtTime(isFinalOpen ? 82 : 98, now + (isFinalOpen ? 0.24 : 0.12));

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.12, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + (isFinalOpen ? 0.26 : 0.13));

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + (isFinalOpen ? 0.28 : 0.15));
    } catch {
        // Ignorér lyd-fejl
    }
}

const DEFAULT_M3_STATE = {
    schema: 3,
    selectedPipes: [],
    pipesCleared: false,
    cratesReceived: false,
    chainQueue: [],       // Eisfeldts 4-trins aflastningskæde på blåtrykket
    chainVerified: false, // Låser grebs-pilene op på blåtrykket
    unlockedOrder: [],    // Thormods åbnede sengerigler ["B", "C", "A", "D"]
    hatchOpen: false,
    depotConfirmed: false
};

function loadM3State() {
    try {
        const raw = JSON.parse(localStorage.getItem('vih_m3_v9_state') || 'null');
        if (!raw) return JSON.parse(JSON.stringify(DEFAULT_M3_STATE));
        return {
            schema: 3,
            selectedPipes: Array.isArray(raw.selectedPipes) ? raw.selectedPipes : [],
            pipesCleared: Boolean(raw.pipesCleared),
            cratesReceived: Boolean(raw.cratesReceived),
            chainQueue: raw.schema === 3 && Array.isArray(raw.chainQueue) ? raw.chainQueue : [],
            chainVerified: raw.schema === 3 ? Boolean(raw.chainVerified) : false,
            unlockedOrder: Array.isArray(raw.unlockedOrder) ? raw.unlockedOrder : [],
            hatchOpen: Boolean(raw.hatchOpen),
            depotConfirmed: Boolean(raw.depotConfirmed)
        };
    } catch {
        return JSON.parse(JSON.stringify(DEFAULT_M3_STATE));
    }
}

export function initMission3(container, char, missionData, onComplete) {
    let state = loadM3State();

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole'
                ? renderSchoolTerrainAndHatch(missionData, state)
                : renderResistancePipesAndBlueprint(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM3(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM3(container, char, missionData, state, onComplete);
    }
}

function renderBedFrameSvg(mission, state) {
    const lang = getLang();
    const openA = state.unlockedOrder.includes('A') || state.hatchOpen;
    const openB = state.unlockedOrder.includes('B') || state.hatchOpen;
    const openC = state.unlockedOrder.includes('C') || state.hatchOpen;
    const openD = state.unlockedOrder.includes('D') || state.hatchOpen;

    return `
        <div class="bed-frame-diagram-wrap" id="m3-bed-diagram">
            <svg viewBox="0 0 440 242" class="bed-frame-svg" role="img" aria-label="Sengens bund og gulvlem">
                <defs>
                    <linearGradient id="oakWood" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#4e3826"/>
                        <stop offset="100%" stop-color="#352417"/>
                    </linearGradient>
                    <linearGradient id="pineFloor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#6e553d"/>
                        <stop offset="100%" stop-color="#58422e"/>
                    </linearGradient>
                </defs>

                <!-- Gulvbrædder under sengen -->
                <rect x="6" y="6" width="428" height="230" rx="6" fill="url(#pineFloor)" stroke="#2b1d12" stroke-width="2"/>
                <g stroke="#3e2d1e" stroke-width="1.2" opacity="0.65">
                    <line x1="6" y1="46" x2="434" y2="46"/>
                    <line x1="6" y1="86" x2="434" y2="86"/>
                    <line x1="6" y1="126" x2="434" y2="126"/>
                    <line x1="6" y1="166" x2="434" y2="166"/>
                    <line x1="6" y1="204" x2="434" y2="204"/>
                </g>

                <!-- Sengens ydre træramme -->
                <rect x="22" y="20" width="396" height="202" rx="4" fill="none" stroke="url(#oakWood)" stroke-width="16"/>
                <rect x="14" y="12" width="20" height="20" rx="2" fill="#2c1d12" stroke="#8c7355" stroke-width="1"/>
                <rect x="406" y="12" width="20" height="20" rx="2" fill="#2c1d12" stroke="#8c7355" stroke-width="1"/>
                <rect x="14" y="208" width="20" height="20" rx="2" fill="#2c1d12" stroke="#8c7355" stroke-width="1"/>
                <rect x="406" y="208" width="20" height="20" rx="2" fill="#2c1d12" stroke="#8c7355" stroke-width="1"/>

                <!-- Gulvlemmen i midten -->
                <rect x="114" y="62" width="212" height="118" rx="3"
                    fill="${state.hatchOpen ? '#1e1915' : '#533d29'}"
                    stroke="#24180f" stroke-width="2.5"/>
                <text x="220" y="118" text-anchor="middle" fill="#e7dec8" font-size="11" font-family="monospace" letter-spacing="1.3" opacity="0.9">
                    ${state.hatchOpen
                        ? (lang === 'da' ? 'GULVLEM ÅBEN' : 'HATCH OPEN')
                        : (lang === 'da' ? 'GULVLEM UNDER SENGEN' : 'FLOOR HATCH')}
                </text>
                <text x="220" y="134" text-anchor="middle" fill="#cbbba0" font-size="8.8" font-family="Georgia, serif" opacity="0.82">
                    ${lang === 'da' ? '(Set oppefra under sengerammen)' : '(Top view beneath bed frame)'}
                </text>

                <!-- RIGLE D (UNDERST ved fodenden): Langsgående KROGARM -->
                <g transform="translate(0, ${openD ? 13 : 0})">
                    <rect x="188" y="202" width="84" height="14" rx="2" fill="#3a3d40" stroke="#b59b6d" stroke-width="1.2"/>
                    <!-- Krogarmen går ud mod højre for at møde A-sikringen -->
                    <line x1="220" y1="202" x2="296" y2="202" stroke="${openD ? '#86efac' : '#94a3b8'}" stroke-width="5" stroke-linecap="round"/>
                    <path d="M 220 202 L 220 170 L 233 170" fill="none" stroke="${openD ? '#86efac' : '#c8b07a'}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>

                <!-- RIGLE A (MELLEMLAG ved hovedgavlen + langsgående sikringsstang ned over D) -->
                <g transform="translate(0, ${openA ? -12 : 0})">
                    <rect x="196" y="20" width="54" height="15" rx="2" fill="#3a3d40" stroke="#b59b6d" stroke-width="1.2"/>
                    <rect x="215" y="27" width="10" height="40" rx="2" fill="${openA ? '#86efac' : '#c8b07a'}" stroke="#232323" stroke-width="1.2"/>
                    <!-- A's tvær- og sikringsarm: ligger UNDER C i top-højre, men OVER D i bund-højre -->
                    <polyline points="225,36 338,36 338,188 286,204"
                        fill="none" stroke="${openA ? '#86efac' : '#cbd5e1'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                    <!-- Overlaps-bøjle hvor A ligger hen over D -->
                    <rect x="279" y="196" width="15" height="11" rx="2" fill="#d4b475" stroke="#1f160e" stroke-width="1.2"/>
                </g>

                <!-- RIGLE C (ØVERST i højre hjørne): Skrå TRÆKSTANG der krydser hen over A! -->
                <g transform="translate(${openC ? 15 : 0}, 0)">
                    <rect x="396" y="94" width="18" height="46" rx="2" fill="#3a3d40" stroke="#b59b6d" stroke-width="1.2"/>
                    <!-- Skrå trækstang går op og ligger tydeligt HEN OVER A's stang ved (338, 36) -->
                    <line x1="396" y1="106" x2="322" y2="28" stroke="${openC ? '#86efac' : '#eab308'}" stroke-width="4.5" stroke-linecap="round"/>
                    <line x1="396" y1="118" x2="320" y2="122" stroke="${openC ? '#86efac' : '#c8b07a'}" stroke-width="3.2" stroke-linecap="round"/>
                    <!-- Overlaps-bøjle hvor C klemmer A fast -->
                    <rect x="331" y="30" width="15" height="12" rx="2" fill="#f59e0b" stroke="#1f160e" stroke-width="1.3"/>
                    <circle cx="394" cy="108" r="5.5" fill="#d4b475" stroke="#1f1f1f" stroke-width="1.2"/>
                </g>

                <!-- RIGLE B (Venstre / Vægside): Stram TVÆRFJEDER af stål -->
                <g transform="translate(${openB ? -14 : 0}, 0)">
                    <rect x="26" y="96" width="18" height="46" rx="2" fill="#3a3d40" stroke="#b59b6d" stroke-width="1.2"/>
                    <polyline points="44,119 54,111 62,127 70,111 78,127 86,111 94,119 120,119"
                        fill="none" stroke="${openB ? '#86efac' : '#d6c39a'}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                </g>

                <!-- Tydelige kryds-mærkater ved de to hjørnesamlinger -->
                <g>
                    <rect x="256" y="45" width="76" height="16" rx="3" fill="#211710" stroke="#d4b475" stroke-width="1"/>
                    <text x="294" y="56" text-anchor="middle" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace">
                        ${lang === 'da' ? 'C OVER A' : 'C OVER A'}
                    </text>

                    <rect x="254" y="175" width="76" height="16" rx="3" fill="#211710" stroke="#d4b475" stroke-width="1"/>
                    <text x="292" y="186" text-anchor="middle" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace">
                        ${lang === 'da' ? 'A OVER D' : 'A OVER D'}
                    </text>
                </g>

                <!-- Bogstav-etiketter -->
                <text x="215" y="15" text-anchor="middle" fill="#f5efe0" font-size="9.5" font-weight="bold" font-family="monospace">
                    A: ${lang === 'da' ? 'BUNDSTANG' : 'BASE-ROD'}
                </text>
                <text x="36" y="88" text-anchor="start" fill="#f5efe0" font-size="9.5" font-weight="bold" font-family="monospace">
                    B: ${lang === 'da' ? 'TVÆRFJEDER' : 'CROSS-SPRING'}
                </text>
                <text x="404" y="88" text-anchor="end" fill="#f5efe0" font-size="9.5" font-weight="bold" font-family="monospace">
                    C: ${lang === 'da' ? 'SKRÅ TRÆKSTANG' : 'TIE-ROD'}
                </text>
                <text x="215" y="232" text-anchor="middle" fill="#f5efe0" font-size="9.5" font-weight="bold" font-family="monospace">
                    D: ${lang === 'da' ? 'KROGARM' : 'HOOK-ARM'}
                </text>
            </svg>
        </div>
    `;
}

function renderCyanotypeBlueprintSvg(mission, state) {
    const lang = getLang();
    const ok = state.chainVerified;

    return `
        <div class="cyanotype-frame">
            <svg viewBox="0 0 450 264" class="cyanotype-svg" role="img" aria-label="Thomsens tømrerskitse blåtryk">
                <defs>
                    <linearGradient id="bpBlue" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#142d4c"/>
                        <stop offset="100%" stop-color="#0d1f36"/>
                    </linearGradient>
                    <pattern id="bpGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                        <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#38bdf8" stroke-width="0.35" opacity="0.22"/>
                    </pattern>
                </defs>

                <!-- Blåtryks-papir + teknisk millimeter-net -->
                <rect width="450" height="264" rx="5" fill="url(#bpBlue)"/>
                <rect width="450" height="264" rx="5" fill="url(#bpGrid)"/>
                <rect x="7" y="7" width="436" height="250" fill="none" stroke="#93c5fd" stroke-width="1.3" opacity="0.85"/>
                <rect x="10" y="10" width="430" height="244" fill="none" stroke="#93c5fd" stroke-width="0.5" opacity="0.5"/>

                <!-- Tegningshoved øverst -->
                <line x1="10" y1="32" x2="440" y2="32" stroke="#93c5fd" stroke-width="0.9" opacity="0.7"/>
                <text x="18" y="24" fill="#e0f2fe" font-size="9.5" font-weight="bold" font-family="monospace" letter-spacing="0.8">
                    ${lang === 'da' ? 'BLÅTRYK NR. 4 • JOMSBORG SENGERAMME (SNIT 1:10)' : 'BLUEPRINT NO. 4 • JOMSBORG BED LOCKWORK (1:10)'}
                </text>
                <text x="432" y="24" text-anchor="end" fill="#7dd3fc" font-size="8.5" font-family="monospace">
                    S. AA. THOMSEN
                </text>

                <!-- Midterkors (opdeler i 4 tekniske snit) -->
                <line x1="225" y1="32" x2="225" y2="226" stroke="#7dd3fc" stroke-width="0.8" stroke-dasharray="4,3" opacity="0.6"/>
                <line x1="10" y1="129" x2="440" y2="129" stroke="#7dd3fc" stroke-width="0.8" stroke-dasharray="4,3" opacity="0.6"/>

                <!-- ==================== SNIT I: TVÆRFJEDER (Øverst tv.) ==================== -->
                <text x="18" y="47" fill="#bae6fd" font-size="9" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'TVÆRFJEDER AF STÅL' : 'STEEL CROSS-SPRING'}
                </text>
                <rect x="148" y="37" width="68" height="14" rx="2" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="0.9"/>
                <text x="182" y="47" text-anchor="middle" fill="#fde047" font-size="7.8" font-weight="bold" font-family="monospace">
                    48 kg • NR. 1
                </text>
                <!-- Teknisk snittegning: vange + sik-sak bladfjeder + manometer -->
                <rect x="20" y="60" width="14" height="44" fill="none" stroke="#e0f2fe" stroke-width="1.5"/>
                <line x1="20" y1="68" x2="34" y2="82" stroke="#93c5fd" stroke-width="0.8"/>
                <line x1="20" y1="84" x2="34" y2="98" stroke="#93c5fd" stroke-width="0.8"/>
                <polyline points="34,82 48,70 60,94 72,70 84,94 96,70 108,82 128,82"
                    fill="none" stroke="#e0f2fe" stroke-width="2"/>
                <rect x="128" y="72" width="12" height="20" fill="none" stroke="#93c5fd" stroke-width="1.2"/>
                <!-- Grebs-indikator -->
                ${ok ? `
                    <rect x="146" y="67" width="70" height="28" rx="3" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>
                    <text x="181" y="80" text-anchor="middle" fill="#a7f3d0" font-size="8.5" font-weight="bold" font-family="monospace">1. ⇢ ${lang === 'da' ? 'SKUB' : 'PUSH'}</text>
                    <text x="181" y="90" text-anchor="middle" fill="#d1fae5" font-size="7" font-family="monospace">${lang === 'da' ? 'i bund' : 'inward'}</text>
                ` : `
                    <rect x="146" y="69" width="70" height="24" rx="3" fill="none" stroke="#60a5fa" stroke-width="0.9" stroke-dasharray="3,2"/>
                    <text x="181" y="84" text-anchor="middle" fill="#93c5fd" font-size="7.8" font-family="monospace">${lang === 'da' ? '? GREB LÅST' : '? LOCKED'}</text>
                `}
                <text x="20" y="119" fill="#93c5fd" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? 'Hovedspænd: Slækkes allerførst' : 'Main load: Release very first'}
                </text>

                <!-- ==================== SNIT II: SKRÅ TRÆKSTANG (Øverst th.) ==================== -->
                <text x="235" y="47" fill="#bae6fd" font-size="9" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'SKRÅ TRÆKSTANG' : 'ANGLED TIE-ROD'}
                </text>
                <text x="432" y="47" text-anchor="end" fill="#7dd3fc" font-size="7.8" font-family="monospace">
                    Ø12 GEVIND
                </text>
                <!-- Teknisk snittegning: skrå gevindstang + møtrikhoved -->
                <line x1="242" y1="98" x2="334" y2="62" stroke="#e0f2fe" stroke-width="2.4"/>
                <!-- Gevind-streger -->
                <line x1="274" y1="81" x2="278" y2="89" stroke="#93c5fd" stroke-width="1"/>
                <line x1="282" y1="78" x2="286" y2="86" stroke="#93c5fd" stroke-width="1"/>
                <line x1="290" y1="75" x2="294" y2="83" stroke="#93c5fd" stroke-width="1"/>
                <circle cx="337" cy="61" r="8" fill="none" stroke="#e0f2fe" stroke-width="1.6"/>
                <line x1="331" y1="61" x2="343" y2="61" stroke="#93c5fd" stroke-width="1"/>
                ${ok ? `
                    <rect x="360" y="67" width="72" height="28" rx="3" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>
                    <text x="396" y="80" text-anchor="middle" fill="#a7f3d0" font-size="8.5" font-weight="bold" font-family="monospace">2. ↻ ${lang === 'da' ? 'DREJ' : 'TURN'}</text>
                    <text x="396" y="90" text-anchor="middle" fill="#d1fae5" font-size="7" font-family="monospace">${lang === 'da' ? '¼ omgang' : '¼ turn'}</text>
                ` : `
                    <rect x="360" y="69" width="72" height="24" rx="3" fill="none" stroke="#60a5fa" stroke-width="0.9" stroke-dasharray="3,2"/>
                    <text x="396" y="84" text-anchor="middle" fill="#93c5fd" font-size="7.8" font-family="monospace">${lang === 'da' ? '? GREB LÅST' : '? LOCKED'}</text>
                `}
                <text x="235" y="119" fill="#93c5fd" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? 'Hjørnekryds: Tjek overlap på sengen' : 'Corner cross: Check bed overlap'}
                </text>

                <!-- ==================== SNIT III: BUNDSTANG (Nederst tv.) ==================== -->
                <text x="18" y="145" fill="#bae6fd" font-size="9" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'BUNDSTANG VED FODLISTE' : 'BASE-ROD AT BASEBOARD'}
                </text>
                <!-- Teknisk snittegning: U-hak ved fodliste + lodret tap -->
                <path d="M 32 184 L 32 202 L 88 202 L 88 184" fill="none" stroke="#e0f2fe" stroke-width="1.8"/>
                <rect x="53" y="156" width="14" height="38" fill="none" stroke="#e0f2fe" stroke-width="1.8"/>
                <line x1="22" y1="202" x2="108" y2="202" stroke="#7dd3fc" stroke-width="0.9" stroke-dasharray="2,2"/>
                ${ok ? `
                    <rect x="146" y="164" width="70" height="28" rx="3" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>
                    <text x="181" y="177" text-anchor="middle" fill="#a7f3d0" font-size="8.5" font-weight="bold" font-family="monospace">3. ⇡ ${lang === 'da' ? 'LØFT' : 'LIFT'}</text>
                    <text x="181" y="187" text-anchor="middle" fill="#d1fae5" font-size="7" font-family="monospace">${lang === 'da' ? 'lodret op' : 'straight up'}</text>
                ` : `
                    <rect x="146" y="166" width="70" height="24" rx="3" fill="none" stroke="#60a5fa" stroke-width="0.9" stroke-dasharray="3,2"/>
                    <text x="181" y="181" text-anchor="middle" fill="#93c5fd" font-size="7.8" font-family="monospace">${lang === 'da' ? '? GREB LÅST' : '? LOCKED'}</text>
                `}
                <text x="20" y="217" fill="#93c5fd" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? 'Hjørnekryds: Tjek overlap på sengen' : 'Corner cross: Check bed overlap'}
                </text>

                <!-- ==================== SNIT IV: KROGARM (Nederst th.) ==================== -->
                <text x="235" y="145" fill="#bae6fd" font-size="9" font-weight="bold" font-family="monospace">
                    ${lang === 'da' ? 'LANGSGÅENDE KROGARM' : 'LONGITUDINAL HOOK-ARM'}
                </text>
                <!-- Teknisk snittegning: hængseltap + krog -->
                <circle cx="256" cy="182" r="6" fill="none" stroke="#e0f2fe" stroke-width="1.6"/>
                <path d="M 256 176 L 322 176 L 322 192 L 308 192" fill="none" stroke="#e0f2fe" stroke-width="2"/>
                <line x1="242" y1="196" x2="338" y2="196" stroke="#7dd3fc" stroke-width="1" stroke-dasharray="3,2"/>
                ${ok ? `
                    <rect x="360" y="164" width="72" height="28" rx="3" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>
                    <text x="396" y="177" text-anchor="middle" fill="#a7f3d0" font-size="8.5" font-weight="bold" font-family="monospace">4. ⇢ ${lang === 'da' ? 'SKUB' : 'PUSH'}</text>
                    <text x="396" y="187" text-anchor="middle" fill="#d1fae5" font-size="7" font-family="monospace">${lang === 'da' ? 'ind af tap' : 'off pin'}</text>
                ` : `
                    <rect x="360" y="166" width="72" height="24" rx="3" fill="none" stroke="#60a5fa" stroke-width="0.9" stroke-dasharray="3,2"/>
                    <text x="396" y="181" text-anchor="middle" fill="#93c5fd" font-size="7.8" font-family="monospace">${lang === 'da' ? '? GREB LÅST' : '? LOCKED'}</text>
                `}
                <text x="235" y="217" fill="#93c5fd" font-size="7.8" font-family="monospace">
                    ${lang === 'da' ? 'Lem-lås: Tjek sikring ved fodende' : 'Hatch lock: Check foot overlap'}
                </text>

                <!-- Nederste ingeniør-regel i blåtryks-foden -->
                <line x1="10" y1="226" x2="440" y2="226" stroke="#93c5fd" stroke-width="0.9" opacity="0.7"/>
                <text x="225" y="244" text-anchor="middle" fill="#fde047" font-size="8.6" font-weight="bold" font-family="monospace">
                    ${lang === 'da'
                        ? 'REGEL: ØVERSTE BESLAG I HVERT KRYDS SKAL LØSNES FØR DET UNDERLIGGENDE'
                        : 'RULE: TOP FITTING AT EACH CROSSING MUST BE FREED BEFORE THE LOWER ONE'}
                </text>
            </svg>
        </div>
    `;
}

function renderSchoolTerrainAndHatch(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.cratesReceived ? `
                <div class="dossiers-list">
                    <span class="calc-box-title">🌲 ${lang === 'da' ? 'LOKALKENDSKAB TIL NØRRESKOVEN (THORMOD & LØFTING):' : 'LOCAL TERRAIN INTEL FOR NØRRESKOVEN:'}</span>
                    ${mission.loftingNotes.map(n => `
                        <div class="officer-dossier-card">
                            <div class="officer-header"><strong>${pick(n.place)}</strong></div>
                            <p class="officer-intel">${pick(n.note)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="phase-card" style="margin-top: 14px;">
                    <div class="phase-title-bar">
                        <strong>📦 ${lang === 'da' ? 'MODTAGELSE VED BAGDØREN PÅ JOMSBORG' : 'BACK-DOOR HANDOFF AT JOMSBORG'}</strong>
                    </div>
                    <div class="stamp-input-group">
                        <input type="text" id="m3-crate-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'STEMPEL PÅ OPHEJSTE KASSER...' : 'STAMP ON HOISTED CRATES...'}">
                        <button type="button" id="btn-receive-crates" class="btn btn-primary">${lang === 'da' ? 'TAG IMOD' : 'RECEIVE'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da' ? 'Kasserne (Sten Mk II) er båret lydløst ind på Jomsborg' : 'Crates (Sten Mk II) carried silently into Jomsborg'}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;" id="m3-hatch-card">
                    <div class="phase-title-bar">
                        <strong>🛏️ ${lang === 'da' ? 'SENGERIGLERNE UNDER JENS ROSS SØRENSENS SENG' : 'BED LATCHES BENEATH ROSS SØRENSEN\'S BED'}</strong>
                        <span class="latch-progress-pill">${state.hatchOpen ? '4 / 4' : `${state.unlockedOrder.length} / 4`}</span>
                    </div>

                    <p class="small-instrux" style="margin: 0 0 8px;">
                        ${lang === 'da'
                            ? 'Se hvordan stængerne krydser hinanden på sengerammen, så Eisfeldt kan beregne rækkefølgen på sit blåtryk – og udfør derefter de rigtige greb:'
                            : 'Check how the bars cross on the bed frame so Eisfeldt can solve his blueprint — then apply the right actions:'}
                    </p>

                    ${renderBedFrameSvg(mission, state)}

                    ${!state.hatchOpen ? `
                        <div class="bed-latches-grid">
                            ${mission.bedLatches.map(latch => {
                                const stepIndex = state.unlockedOrder.indexOf(latch.id);
                                const isReleased = stepIndex !== -1;
                                return `
                                    <div class="bed-latch-plate ${isReleased ? 'is-released' : 'is-locked'}">
                                        <div class="bed-latch-head">
                                            <strong class="bed-latch-title">${pick(latch.title)}</strong>
                                            <span class="bed-bolt-badge ${isReleased ? 'released' : ''}">
                                                ${isReleased
                                                    ? `${stepIndex + 1}. ${lang === 'da' ? 'FRIGJORT ✓' : 'FREED ✓'}`
                                                    : (lang === 'da' ? 'BOLT I SPÆND' : 'ENGAGED')}
                                            </span>
                                        </div>
                                        <div class="bed-latch-part-line">🔩 ${pick(latch.partLabel)}</div>

                                        <div class="sliding-bolt-track">
                                            <span class="screw-dot left"></span>
                                            <div class="sliding-bolt-bar ${isReleased ? 'slid-open' : ''}">
                                                <span class="bolt-knob"></span>
                                            </div>
                                            <span class="screw-dot right"></span>
                                        </div>

                                        ${!isReleased ? `
                                            <div class="latch-actions-row">
                                                ${mission.latchActions.map(act => `
                                                    <button type="button"
                                                        class="latch-action-btn"
                                                        data-latch-id="${latch.id}"
                                                        data-latch-action="${act.id}">
                                                        <span>${act.icon}</span> ${pick(act.label)}
                                                    </button>
                                                `).join('')}
                                            </div>
                                        ` : ''}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : `
                        <div class="resolution-box unlocked fade-in" style="margin-top: 14px;">
                            <div class="clue-content">
                                <h4>✓ ${lang === 'da' ? 'GULVBRÆDDERNE LØFTES LYDLØST' : 'THE FLOORBOARDS LIFT SILENTLY'}</h4>
                                <p>${lang === 'da'
                                    ? 'Kridtseddel i bjælkelaget med navnet på reserve-depotet under halmen:'
                                    : 'Chalk note inside the joists naming the overflow straw depot:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">${pick(mission.revealedDepotWord)}</strong>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function renderBlueprintInteractiveWorkbench(mission, state) {
    const lang = getLang();
    const remainingParts = mission.blueprintParts.filter(p => !state.chainQueue.includes(p.id));

    return `
        <div class="blueprint-workbench-box fade-in" style="margin-top: 12px;">
            ${renderCyanotypeBlueprintSvg(mission, state)}

            ${!state.chainVerified ? `
                <div class="bp-chain-builder">
                    <div class="bp-builder-head">
                        <span>📐 ${lang === 'da' ? 'SAML AFLASTNINGSKÆDEN (1 ➔ 4):' : 'BUILD RELEASE SEQUENCE (1 ➔ 4):'}</span>
                        <button type="button" id="btn-reset-bp-chain" class="btn btn-sm btn-muted" ${state.chainQueue.length === 0 ? 'disabled' : ''}>
                            ${lang === 'da' ? 'Ryd' : 'Clear'}
                        </button>
                    </div>

                    <div class="bp-slots-row">
                        ${[0, 1, 2, 3].map(idx => {
                            const partId = state.chainQueue[idx];
                            const part = partId ? mission.blueprintParts.find(p => p.id === partId) : null;
                            return `
                                <div class="bp-seq-slot ${part ? 'is-filled' : ''}">
                                    <span class="bp-seq-num">${idx + 1}.</span>
                                    <span class="bp-seq-name">${part ? pick(part.name) : (lang === 'da' ? 'Vælg led' : 'Pick part')}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    ${remainingParts.length > 0 ? `
                        <div class="bp-parts-pool">
                            ${remainingParts.map(p => `
                                <button type="button" class="bp-part-chip" data-bp-part="${p.id}">
                                    <strong>⚙️ ${pick(p.name)}</strong>
                                    <small>${pick(p.spec)}</small>
                                </button>
                            `).join('')}
                        </div>
                    ` : ''}

                    <div style="margin-top: 10px; text-align: right;">
                        <button type="button" id="btn-verify-bp-chain" class="btn btn-primary" ${state.chainQueue.length === 4 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'GODKEND SPÆNDFØLGE ➔' : 'VERIFY SEQUENCE ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="bp-verified-vectors fade-in">
                    <div class="bp-verified-title">
                        ✓ ${lang === 'da'
                            ? 'SPÆNDFØLGE BEREGNET — MELD GREBENE TIL THORMOD:'
                            : 'SEQUENCE VERIFIED — CALL OUT ACTIONS TO THORMOD:'}
                    </div>
                    <div class="bp-vectors-grid">
                        ${mission.expectedBlueprintChain.map((partId, idx) => {
                            const part = mission.blueprintParts.find(p => p.id === partId);
                            return `
                                <div class="bp-vector-card">
                                    <span class="bp-vec-step">${idx + 1}. ${pick(part.name)}</span>
                                    <strong class="bp-vec-arrow">${pick(part.vectorLabel)}</strong>
                                    <small>${pick(part.vectorSub)}</small>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `}
        </div>
    `;
}

function renderResistancePipesAndBlueprint(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.pipesCleared ? `
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>🕳️ ${lang === 'da' ? 'NATPATRULJE VED CEMENTRØRENE I NØRRESKOVEN' : 'NIGHT SQUAD AT THE CONCRETE PIPES'}</strong>
                    </div>

                    <div class="pipes-grid">
                        ${mission.pipes.map(p => {
                            const active = state.selectedPipes.includes(p.id);
                            return `
                                <button type="button" class="pipe-select-btn ${active ? 'active' : ''}" data-pipe-id="${p.id}">
                                    <strong>🕳️ ${pick(p.label)}</strong>
                                    <small>${pick(p.location)}</small>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div style="margin-top: 12px; text-align: right;">
                        <button type="button" id="btn-confirm-pipes" class="btn btn-primary" ${state.selectedPipes.length > 0 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'HEJS SPRÆNGSTOF OP ➔' : 'HOIST EXPLOSIVES ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Rør tømt — Kassestempel til Thormod ved bagdøren: ${mission.crateStampReveal}`
                        : `Pipes cleared — Crate stamp for Thormod: ${mission.crateStampReveal}`}</span>
                </div>

                ${renderBlueprintInteractiveWorkbench(mission, state)}

                <div class="safe-container fade-in" style="margin-top: 14px;">
                    <div class="safe-header">
                        <h4>🌾 ${lang === 'da' ? 'REGISTRERING AF RESERVEDEPOT' : 'LOG OVERFLOW DEPOT'}</h4>
                        <p>${lang === 'da'
                            ? 'Indtast navnet på gården fra sedlen i bjælkelaget:'
                            : 'Enter the farm name found inside the floor joists:'}</p>
                    </div>

                    ${!state.depotConfirmed ? `
                        <div class="safe-keypad">
                            <input type="text" id="m3-farm-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                placeholder="${lang === 'da' ? 'STEDNAVN...' : 'LOCATION NAME...'}" class="safe-input safe-input-word">
                            <button type="button" id="btn-confirm-m3" class="btn btn-primary">${lang === 'da' ? 'REGISTRÉR' : 'CONFIRM'}</button>
                        </div>
                    ` : `
                        <div class="safe-opened-box fade-in">
                            <div class="stamp-reveal">
                                <span class="stamp-title">${lang === 'da' ? 'DEPOTER SIKRET:' : 'DEPOTS SECURED:'}</span>
                                <div class="big-stamp" style="color: #4ade80; border-color: #4ade80;">ROSS & NØRREMARKSGÅRDEN</div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function setupSchoolM3(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m3_v9_state', JSON.stringify(state));
        initMission3(container, char, mission, onComplete);
    };

    const receiveBtn = container.querySelector('#btn-receive-crates');
    if (receiveBtn) {
        receiveBtn.addEventListener('click', () => {
            const val = container.querySelector('#m3-crate-input').value;
            if (matchesCode(val, mission.validCrateStamps)) {
                state.cratesReceived = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Ukendt kassestempel."
                    : "Unrecognized crate stamp.");
            }
        });
    }

    container.querySelectorAll('.latch-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const latchId = btn.getAttribute('data-latch-id');
            const action = btn.getAttribute('data-latch-action');
            const stepIdx = state.unlockedOrder.length;
            const expected = mission.expectedLatchSteps[stepIdx];

            if (expected && expected.latchId === latchId && expected.action === action) {
                state.unlockedOrder.push(latchId);
                const finishedAll = state.unlockedOrder.length === mission.expectedLatchSteps.length;
                playSilentLatchSound(finishedAll);
                if (finishedAll) {
                    state.hatchOpen = true;
                }
                saveAndRefresh();
            } else {
                playWoodCreakSound();
                const wrongPartOrder = !expected || expected.latchId !== latchId;
                state.unlockedOrder = [];
                localStorage.setItem('vih_m3_v9_state', JSON.stringify(state));

                penalizeWrongGuess(lang === 'da'
                    ? (wrongPartOrder
                        ? "KNIRK! Forkert sengerigle i rækkefølgen – træværket gav sig, og alle rigler smækkede i lås igen!"
                        : "KNIRK! Rigtig sengerigle, men forkert greb – beslaget gav et smæld, og riglerne gled i lås igen!")
                    : (wrongPartOrder
                        ? "CREAK! Wrong latch in the sequence — the frame shuddered and all latches snapped shut!"
                        : "CREAK! Right latch, but wrong handling — the fitting snapped and reset all latches!"));

                initMission3(container, char, mission, onComplete);
                const card = container.querySelector('#m3-hatch-card');
                if (card) {
                    card.classList.add('bed-creak-shake');
                }
            }
        });
    }
    );

    if (state.hatchOpen) {
        onComplete();
    }
}

function setupResistanceM3(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m3_v9_state', JSON.stringify(state));
        initMission3(container, char, mission, onComplete);
    };

    container.querySelectorAll('.pipe-select-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pid = btn.getAttribute('data-pipe-id');
            if (state.selectedPipes.includes(pid)) {
                state.selectedPipes = state.selectedPipes.filter(x => x !== pid);
            } else {
                state.selectedPipes.push(pid);
            }
            saveAndRefresh();
        });
    });

    const confirmPipesBtn = container.querySelector('#btn-confirm-pipes');
    if (confirmPipesBtn) {
        confirmPipesBtn.addEventListener('click', () => {
            const sorted = [...state.selectedPipes].sort();
            const target = [...mission.correctPipes].sort();
            const exact = sorted.length === target.length && sorted.every((val, i) => val === target[i]);
            if (exact) {
                state.pipesCleared = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "FEJLSLAGEN AFHENTNING! Enten krydsede I tyske poster, ramte et oversvømmet rør, eller lod et aktivt hoveddepot ligge tilbage!"
                    : "RETRIEVAL FAILED! Either you crossed German posts, hit a flooded pipe, or left an active depot behind!");
                state.selectedPipes = [];
                saveAndRefresh();
            }
        });
    }

    container.querySelectorAll('[data-bp-part]').forEach(chip => {
        chip.addEventListener('click', () => {
            const partId = chip.getAttribute('data-bp-part');
            if (!state.chainQueue.includes(partId) && state.chainQueue.length < 4) {
                state.chainQueue.push(partId);
                playSilentLatchSound(false);
                saveAndRefresh();
            }
        });
    });

    const resetChainBtn = container.querySelector('#btn-reset-bp-chain');
    if (resetChainBtn) {
        resetChainBtn.addEventListener('click', () => {
            state.chainQueue = [];
            saveAndRefresh();
        });
    }

    const verifyChainBtn = container.querySelector('#btn-verify-bp-chain');
    if (verifyChainBtn) {
        verifyChainBtn.addEventListener('click', () => {
            const exact = state.chainQueue.length === 4 &&
                state.chainQueue.every((id, i) => id === mission.expectedBlueprintChain[i]);
            if (exact) {
                state.chainVerified = true;
                playSilentLatchSound(true);
                saveAndRefresh();
            } else {
                playWoodCreakSound();
                state.chainQueue = [];
                localStorage.setItem('vih_m3_v9_state', JSON.stringify(state));
                penalizeWrongGuess(lang === 'da'
                    ? "SPÆNDFØLGEN BLOKERER! Et af beslagene sidder stadig i klemme under et overliggende led – spørg Thormod om hjørnekrydsene på sengerammen."
                    : "SEQUENCE JAMMED! One of the fittings is still pinned beneath an overlapping bar — check the corner overlaps on Thormod's bed frame.");
                initMission3(container, char, mission, onComplete);
            }
        });
    }

    const confirmBtn = container.querySelector('#btn-confirm-m3');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            const input = container.querySelector('#m3-farm-input');
            if (matchesCode(input.value, mission.validPasscodes)) {
                state.depotConfirmed = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert stednavn."
                    : "Incorrect location name.");
                input.value = '';
            }
        });
    }

    if (state.depotConfirmed) {
        onComplete();
    }
}
