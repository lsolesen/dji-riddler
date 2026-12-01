// js/views/missions/mission-5.js
import { penalizeWrongGuess } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission5(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m5_v9_state') || JSON.stringify({
        raidChoices: { 1: null, 2: null, 3: null },
        raidSurvived: false,
        radioUnlocked: false,
        freq: 360,
        gain: 50,
        signalSynced: false,
        liberationComplete: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolObservationsAndScope(missionData, state) : renderResistanceRaidAndMorse(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolM5(container, char, missionData, state, onComplete);
    } else {
        setupResistanceM5(container, char, missionData, state, onComplete);
    }
}

function renderSchoolObservationsAndScope(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.radioUnlocked ? `
                <div class="dossiers-list">
                    <span class="calc-box-title">👀 ${lang === 'da' ? 'HVAD DU OBSERVERER I JOMSBORG (3. MAJ KL. 21:40):' : 'WHAT YOU OBSERVE INSIDE JOMSBORG (MAY 3, 21:40):'}</span>
                    ${mission.raidMoments.map(m => `
                        <div class="officer-dossier-card">
                            <strong>${pick(m.title)}</strong>
                            <p class="officer-intel" style="margin: 6px 0 0;">${pick(m.thormodSees)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="phase-card" style="margin-top: 14px;">
                    <div class="phase-title-bar">
                        <strong>🔐 ${lang === 'da' ? 'FORSTANDERENS AFLÅSTE RADIOSKAB (4. MAJ)' : 'PRINCIPAL\'S LOCKED RADIO CABINET (MAY 4)'}</strong>
                    </div>
                    <div class="stamp-input-group">
                        <input type="text" id="m5-cabinet-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                            placeholder="${lang === 'da' ? 'MELDING FRA DENCKERS FLUGT...' : 'SIGNAL FROM DENCKER\'S ESCAPE...'}">
                        <button type="button" id="btn-unlock-cabinet" class="btn btn-primary">${lang === 'da' ? 'ÅBN SKAB' : 'OPEN CABINET'}</button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? 'Razziaen d. 3. maj er afværget — radiosenderen fra ambulancen er taget frem!'
                        : 'May 3rd raid cleared — the ambulance radio transmitter is out!'}</span>
                </div>

                <div class="phase-card fade-in" style="margin-top: 12px;">
                    <div class="phase-title-bar">
                        <strong>📻 ${lang === 'da' ? '4. MAJ AFTEN – RADIOSENDEREN FRA AMBULANCEN' : 'MAY 4 EVENING – THE AMBULANCE RADIO'}</strong>
                    </div>

                    <div class="morse-banner-box">
                        <span>${lang === 'da' ? 'OPSNAPPET MORSE-KALDESIGNAL:' : 'INTERCEPTED MORSE CALLSIGN:'}</span>
                        <strong class="morse-code-big">${mission.morseSignalShownOnSchool}</strong>
                    </div>

                    <div class="oscilloscope-screen" id="scope-screen">
                        <svg class="wave-svg" viewBox="0 0 500 110" preserveAspectRatio="none">
                            <path id="scope-wave-path" d="" fill="none" stroke="#4ade80" stroke-width="3" />
                        </svg>
                    </div>

                    <div class="sliders-controls">
                        <div class="slider-group">
                            <label>${lang === 'da' ? 'Frekvens:' : 'Frequency:'} <strong id="freq-val">${state.freq}</strong> kHz</label>
                            <input type="range" id="freq-slider" min="340" max="540" step="10" value="${state.freq}" ${state.signalSynced ? 'disabled' : ''}>
                        </div>
                        <div class="slider-group">
                            <label>${lang === 'da' ? 'Forstærkning:' : 'Gain:'} <strong id="gain-val">${state.gain}</strong> dB</label>
                            <input type="range" id="gain-slider" min="40" max="90" step="5" value="${state.gain}" ${state.signalSynced ? 'disabled' : ''}>
                        </div>
                    </div>

                    ${!state.signalSynced ? `
                        <div style="text-align: right; margin-top: 10px;">
                            <button type="button" id="btn-lock-m5-radio" class="btn btn-primary">${lang === 'da' ? 'LÅS MODTAGER' : 'LOCK RECEIVER'}</button>
                        </div>
                    ` : `
                        <div class="resolution-box unlocked fade-in" style="margin-top: 12px;">
                            <div class="clue-content">
                                <h4>🎉 ${lang === 'da'
                                    ? 'BBC LONDON KL. 20:36 — DANMARK ER FRIT!'
                                    : 'BBC LONDON 20:36 — DENMARK IS FREE!'}</h4>
                                <p>${lang === 'da'
                                    ? 'Lige efter frihedsbudskabet oplæser speakeren aftenens personlige særmelding til gruppen i Vejle:'
                                    : 'Right after the liberation announcement, the speaker reads tonight\'s coded greeting to the Vejle cell:'}</p>
                                <div class="secret-box text-center">
                                    <strong class="big-code">»${pick(mission.bbcGreetingReveal)}«</strong>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function renderResistanceRaidAndMorse(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            ${!state.raidSurvived ? `
                <div class="phase-card">
                    <div class="phase-title-bar">
                        <strong>🚨 ${lang === 'da' ? 'STYR DENCKERS AFLEDNING (3. MAJ KL. 21:40)' : 'DIRECT DENCKER\'S MANEUVER (MAY 3, 21:40)'}</strong>
                    </div>

                    <div class="stages-grid">
                        ${mission.raidMoments.map(m => `
                            <div class="stage-card">
                                <span class="stage-tag">${pick(m.title)}</span>
                                <div class="raid-choice-stack">
                                    ${m.eisfeldtOptions.map(opt => `
                                        <button type="button" class="route-btn ${state.raidChoices[m.step] === opt.id ? 'active' : ''}"
                                            data-raid-step="${m.step}" data-letter="${opt.id}">
                                            <span style="font-size: 0.85rem; line-height: 1.38; color: #22201c;">${pick(opt.text)}</span>
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="margin-top: 12px; text-align: right;">
                        <button type="button" id="btn-execute-bluff" class="btn btn-primary">
                            ${lang === 'da' ? 'UDFØR AFLEDNING ➔' : 'EXECUTE MANEUVER ➔'}
                        </button>
                    </div>
                </div>
            ` : `
                <div class="step-done-strip">
                    <span>✓ ${lang === 'da'
                        ? `Dencker slap forbi vagterne! Kodeord til Thormods radioskab: ${mission.radioUnlockWord}`
                        : `Dencker slipped past the sentries! Codeword for Thormod's radio cabinet: ${mission.radioUnlockWord}`}</span>
                </div>

                <div class="hydraulics-calc-box fade-in" style="margin-top: 12px;">
                    <span class="calc-box-title">📡 ${lang === 'da' ? 'KODENØGLE TIL RADIOSENDEREN (4. MAJ):' : 'CIPHER KEY FOR RADIO TRANSMITTER (MAY 4):'}</span>
                    <p class="small-instrux" style="margin-bottom: 8px;">${pick(mission.cipherRule)}</p>
                    <table class="vintage-mini-table">
                        <thead>
                            <tr>
                                <th>${lang === 'da' ? 'Tegn' : 'Char'}</th>
                                <th>Morse</th>
                                <th>1. Grund</th>
                                <th>2. Tillæg</th>
                                <th>3. dB</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mission.cipherTable.map(row => `
                                <tr>
                                    <td><strong>${row.letter}</strong></td>
                                    <td class="mono-cell">${row.morse}</td>
                                    <td>${row.baseFreq}</td>
                                    <td>${row.offset}</td>
                                    <td>${row.gain}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="safe-container fade-in" style="margin-top: 14px;">
                    <div class="safe-header">
                        <h4>🇩🇰 ${lang === 'da' ? 'BBC\'S KODEHILSEN TIL GRUPPEN (4. MAJ KL. 20:36)' : 'BBC CODED GREETING TO THE CELL (MAY 4, 20:36)'}</h4>
                        <p>${lang === 'da' ? 'Indtast den personlige særmelding, som speakeren læser op efter frihedsbudskabet:' : 'Enter the personal coded greeting read out right after the liberation broadcast:'}</p>
                    </div>

                    ${!state.liberationComplete ? `
                        <div class="safe-keypad">
                            <input type="text" id="m5-lib-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                placeholder="${lang === 'da' ? 'SÆRMELDING...' : 'BROADCAST MESSAGE...'}" class="safe-input safe-input-word">
                            <button type="button" id="btn-confirm-m5" class="btn btn-primary">${lang === 'da' ? 'BEKRÆFT' : 'CONFIRM'}</button>
                        </div>
                    ` : `
                        <div class="approved-banner victory fade-in">
                            🎉 ${lang === 'da'
                                ? 'DANMARK ER FRIT! Undergrundsorganisationen træder frem i lyset!'
                                : 'DENMARK IS FREE! The underground organization steps into the light!'}
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

function drawWave(freq, gain, isSynced) {
    const path = document.getElementById('scope-wave-path');
    if (!path) return;
    const pts = [];
    const midY = 55;
    const fFactor = freq / 80;
    const amp = isSynced ? 36 : (gain / 100) * 42;
    for (let x = 0; x <= 500; x += 5) {
        const noise = isSynced ? 0 : (Math.sin(x * 0.33) * 11 + Math.cos(x * 0.71) * 7);
        const y = midY + Math.sin(x * 0.05 * fFactor) * amp + noise;
        pts.push(`${x},${y.toFixed(1)}`);
    }
    path.setAttribute('d', `M ${pts.join(' L ')}`);
    path.setAttribute('stroke', isSynced ? '#4ade80' : '#fce18b');
}

function setupSchoolM5(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m5_v9_state', JSON.stringify(state));
        initMission5(container, char, mission, onComplete);
    };

    const unlockCabBtn = container.querySelector('#btn-unlock-cabinet');
    if (unlockCabBtn) {
        unlockCabBtn.addEventListener('click', () => {
            const val = container.querySelector('#m5-cabinet-input').value;
            if (matchesCode(val, mission.validRadioUnlockWords)) {
                state.radioUnlocked = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Forkert adgangsord til radioskabet."
                    : "Wrong codeword for the radio cabinet.");
            }
        });
    }

    const fSlider = container.querySelector('#freq-slider');
    const gSlider = container.querySelector('#gain-slider');
    if (fSlider && gSlider) {
        const onSlide = () => {
            state.freq = parseInt(fSlider.value, 10);
            state.gain = parseInt(gSlider.value, 10);
            container.querySelector('#freq-val').textContent = state.freq;
            container.querySelector('#gain-val').textContent = state.gain;
            drawWave(state.freq, state.gain, false);
        };
        fSlider.addEventListener('input', onSlide);
        gSlider.addEventListener('input', onSlide);
        drawWave(state.freq, state.gain, state.signalSynced);
    }

    const lockBtn = container.querySelector('#btn-lock-m5-radio');
    if (lockBtn) {
        lockBtn.addEventListener('click', () => {
            if (state.freq === mission.targetFrequency && state.gain === mission.targetGain) {
                state.signalSynced = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "Kun støjsender-hyl på linjen – forkert frekvens eller forstærkning."
                    : "Only jamming static on the line — wrong frequency or gain.");
            }
        });
    }

    if (state.signalSynced) {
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
            const allOk = mission.raidMoments.every(m => state.raidChoices[m.step] === m.correct);
            if (allOk) {
                state.raidSurvived = true;
                saveAndRefresh();
            } else {
                penalizeWrongGuess(lang === 'da'
                    ? "MISTANKE VAKT! Soldaterne fattede mistanke til en af manøvrerne."
                    : "SUSPICION AROUSED! One of the maneuvers alerted the soldiers.");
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
                    ? "Ukendt kodeord."
                    : "Unrecognized message.");
            }
        });
    }

    if (state.liberationComplete) {
        onComplete();
    }
}
