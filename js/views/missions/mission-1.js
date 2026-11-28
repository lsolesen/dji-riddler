// js/views/missions/mission-1.js
import { showNotice } from '../../app.js';
import { getLang, pick, matchesCode } from '../../i18n.js';

export function initMission1(container, char, missionData, onComplete) {
    let state = JSON.parse(localStorage.getItem('vih_m1_v5_state') || JSON.stringify({
        assignments: { r12: null, r15: null, r18: null, r24: null },
        inspectedId: "thomsen",
        roomsVerified: false,
        safeUnlocked: false,
        registryStamped: false
    }));

    container.innerHTML = `
        <div class="asymmetric-playfield">
            ${char.team === 'Skole' ? renderSchoolYearbookAndRooms(missionData, state) : renderResistanceDossiers(missionData, state)}
        </div>
    `;

    if (char.team === 'Skole') {
        setupSchoolInteractions(container, char, missionData, state, onComplete);
    } else {
        setupResistanceInteractions(container, char, missionData, state, onComplete);
    }
}

function renderSchoolYearbookAndRooms(mission, state) {
    const lang = getLang();
    const assignedIds = Object.values(state.assignments).filter(Boolean);
    const filledCount = assignedIds.length;
    const activePerson = mission.portraits.find(p => p.id === state.inspectedId) || mission.portraits[0];
    const canAssignActive = activePerson && activePerson.selectable && !state.roomsVerified;

    return `
        <div class="dossier-workstation">
            <div class="yearbook-board-frame">
                <div class="yearbook-title-strip">DEN JYSKE IDRÆTSSKOLE • VINTERHOLDET 1944–45</div>
                <div class="yearbook-photo-stage">
                    <img src="${mission.classPhoto}" alt="Vinterholdet 1944-45" class="yearbook-board-img">
                    <div class="yearbook-grid-overlay">
                        ${mission.portraits.map(p => {
                            const isInspected = state.inspectedId === p.id;
                            const isAssigned = assignedIds.includes(p.id);
                            return `
                                <button type="button"
                                    class="yearbook-hotspot ${isInspected ? 'inspected' : ''} ${isAssigned ? 'assigned' : ''}"
                                    data-person-id="${p.id}">
                                    ${isAssigned ? `<span class="yb-check-badge">✓</span>` : ''}
                                    <span class="yb-script-caption">${p.nameOnBoard}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>

            <div class="inspected-person-card ${activePerson.selectable ? 'selectable-person' : 'landmark-person'}">
                <div class="inspected-person-head">
                    <div>
                        <strong>${activePerson.nameOnBoard}</strong>
                        ${activePerson.roleBadge
                            ? `<span class="landmark-role-pill" style="margin-left: 8px;">${pick(activePerson.roleBadge)}</span>`
                            : `<span class="photo-coord-tag" style="margin-left: 8px;">${pick(activePerson.tag)}</span>`}
                    </div>
                </div>
                <p class="inspected-person-bio">${pick(activePerson.visualNote)}</p>
            </div>

            <div class="slots-assignment-box">
                <div class="box-sub-header">
                    <span>🔑 ${lang === 'da' ? 'LEDIGE VÆRELSER I HOVEDBYGNINGEN:' : 'AVAILABLE ROOMS IN MAIN BUILDING:'}</span>
                </div>
                <div class="role-slots-stack">
                    ${mission.roomsToFill.map(room => {
                        const chosenId = state.assignments[room.roomId];
                        const chosenPerson = mission.portraits.find(x => x.id === chosenId);
                        return `
                            <div class="role-target-slot ${chosenPerson ? 'filled' : 'empty'} ${canAssignActive ? 'ready-to-place' : ''}" data-room-id="${room.roomId}">
                                <div class="slot-label-col">
                                    <strong>${pick(room.label)}</strong>
                                    <small class="room-sub-line">${pick(room.sub)}</small>
                                </div>
                                <div class="slot-value-col">
                                    ${chosenPerson ? `
                                        <span class="placed-person-chip">
                                            ${chosenPerson.nameOnBoard}
                                            ${!state.roomsVerified ? `<em class="chip-clear" data-clear-room="${room.roomId}">&times;</em>` : ''}
                                        </span>
                                    ` : `
                                        <span class="tap-to-place-hint">${canAssignActive
                                            ? (lang === 'da' ? `➔ Indkvarter ${activePerson.nameOnBoard}` : `➔ Place ${activePerson.nameOnBoard}`)
                                            : (lang === 'da' ? 'Ledigt' : 'Vacant')}</span>
                                    `}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                ${!state.roomsVerified ? `
                    <div style="margin-top: 12px; display: flex; justify-content: flex-end; gap: 8px;">
                        <button type="button" id="btn-clear-all-rooms" class="btn btn-sm btn-muted" ${filledCount > 0 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'Ryd alle' : 'Clear all'}
                        </button>
                        <button type="button" id="btn-verify-rooms" class="btn btn-primary" ${filledCount > 0 ? '' : 'disabled'}>
                            ${lang === 'da' ? 'GODKEND VÆRELSESPLAN ➔' : 'APPROVE ROOM PLAN ➔'}
                        </button>
                    </div>
                ` : ''}
            </div>

            ${state.roomsVerified ? `
                <div class="resolution-box unlocked fade-in">
                    <div class="clue-content">
                        <h4>✓ ${lang === 'da' ? 'VÆRELSESPLAN GODKENDT' : 'ROOM PLAN APPROVED'}</h4>
                        <p class="small-instrux">${lang === 'da'
                            ? 'Forstanderens lukkede elevprotokol kræver det virkelige borgerlige navn bag dæknavnet i Hovedbygningen:'
                            : 'The Principal\'s confidential register requires the true civilian name behind the alias in the Main Building:'}</p>

                        <div class="stamp-input-group">
                            <input type="text" id="m1-realname-input" autocapitalize="characters" autocomplete="off" spellcheck="false"
                                placeholder="${lang === 'da' ? 'FULDE BORGERLIGE NAVN...' : 'FULL REAL NAME...'}" ${state.registryStamped ? 'disabled' : ''}>
                            <button type="button" id="btn-stamp-m1" class="btn btn-primary" ${state.registryStamped ? 'disabled' : ''}>
                                ${lang === 'da' ? 'FORSEGL PROTOKOL' : 'SEAL REGISTER'}
                            </button>
                        </div>
                    </div>
                </div>
            ` : ''}

            ${state.registryStamped ? `
                <div class="approved-banner fade-in">
                    ✓ ${lang === 'da'
                        ? `PROTOKOL FORSEGLET: <strong>${mission.revealedIdentityDisplay}</strong> arbejder videre som Ole Lind.`
                        : `REGISTER SEALED: <strong>${mission.revealedIdentityDisplay}</strong> continues undisturbed as Ole Lind.`}
                </div>
            ` : ''}
        </div>
    `;
}

function renderResistanceDossiers(mission, state) {
    const lang = getLang();
    return `
        <div class="dossier-workstation">
            <div class="dossiers-list">
                <span class="calc-box-title">🗂️ ${lang === 'da' ? 'EFTERRETNINGSPROFILER TIL INDKVARTERING:' : 'INTELLIGENCE PROFILES FOR QUARTERING:'}</span>
                ${mission.dossiers.map(d => `
                    <div class="officer-dossier-card">
                        <div class="officer-header">
                            <span class="officer-alias">${d.code}</span>
                            <span class="threat-tag">${pick(d.title)}</span>
                        </div>
                        <p class="officer-intel">${pick(d.intel)}</p>
                    </div>
                `).join('')}
            </div>

            <div class="safe-container">
                <div class="safe-header">
                    <h4>🔒 ${lang === 'da' ? 'BYLEDERENS AFLÅSTE SKUFFE' : 'CITY LEADER\'S LOCKED DRAWER'}</h4>
                    <p>${pick(mission.drawerFormulaNote)}</p>
                </div>

                ${!state.safeUnlocked ? `
                    <div class="safe-keypad">
                        <input type="text" inputmode="numeric" pattern="[0-9]*" id="m1-safe-input" maxlength="3" placeholder="00" class="safe-input">
                        <button type="button" id="btn-open-m1-safe" class="btn btn-primary">${lang === 'da' ? 'LÅS OP' : 'UNLOCK'}</button>
                    </div>
                ` : `
                    <div class="safe-opened-box fade-in">
                        <div class="stamp-reveal">
                            <span class="stamp-title">${lang === 'da' ? 'PERSONMAPPE — DÆKNAVN OLE LIND:' : 'PERSONNEL FILE — ALIAS OLE LIND:'}</span>
                            <div class="big-stamp">${mission.revealedIdentityDisplay}</div>
                        </div>
                    </div>
                `}
            </div>
        </div>
    `;
}

function setupSchoolInteractions(container, char, mission, state, onComplete) {
    const lang = getLang();
    const saveAndRefresh = () => {
        localStorage.setItem('vih_m1_v5_state', JSON.stringify(state));
        initMission1(container, char, mission, onComplete);
    };

    container.querySelectorAll('.yearbook-hotspot').forEach(btn => {
        btn.addEventListener('click', () => {
            state.inspectedId = btn.getAttribute('data-person-id');
            saveAndRefresh();
        });
    });

    container.querySelectorAll('[data-clear-room]').forEach(clearBtn => {
        clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const roomId = clearBtn.getAttribute('data-clear-room');
            state.assignments[roomId] = null;
            saveAndRefresh();
        });
    });

    const clearAll = container.querySelector('#btn-clear-all-rooms');
    if (clearAll) {
        clearAll.addEventListener('click', () => {
            state.assignments = { r12: null, r15: null, r18: null, r24: null };
            saveAndRefresh();
        });
    }

    container.querySelectorAll('.role-target-slot').forEach(slot => {
        slot.addEventListener('click', () => {
            if (state.roomsVerified) return;
            const roomId = slot.getAttribute('data-room-id');
            const activePerson = mission.portraits.find(p => p.id === state.inspectedId);

            if (activePerson && activePerson.selectable) {
                const alreadyPlacedKey = Object.keys(state.assignments).find(k => state.assignments[k] === activePerson.id);
                if (alreadyPlacedKey) state.assignments[alreadyPlacedKey] = null;
                state.assignments[roomId] = activePerson.id;
                saveAndRefresh();
            } else if (state.assignments[roomId]) {
                state.assignments[roomId] = null;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "Forstander Thomsen bor fast i forstanderboligen."
                    : "Principal Thomsen lives permanently in the Principal's residence.");
            }
        });
    });

    const verifyBtn = container.querySelector('#btn-verify-rooms');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const isExact = mission.roomsToFill.every(r => state.assignments[r.roomId] === r.correctSuspect);
            if (isExact) {
                state.roomsVerified = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "SIKKERHEDSBRUD I VÆRELSESPLANEN! Indkvarteringen kompromitterer gruppen."
                    : "SECURITY BREACH! This room allocation compromises the group.");
            }
        });
    }

    const stampBtn = container.querySelector('#btn-stamp-m1');
    if (stampBtn) {
        stampBtn.addEventListener('click', () => {
            const input = container.querySelector('#m1-realname-input');
            if (matchesCode(input.value, mission.validFinalWords)) {
                state.registryStamped = true;
                saveAndRefresh();
            } else {
                showNotice(lang === 'da'
                    ? "Forkert navn i protokollen."
                    : "Incorrect name in the register.");
                input.value = '';
            }
        });
    }

    if (state.registryStamped) {
        onComplete();
    }
}

function setupResistanceInteractions(container, char, mission, state, onComplete) {
    const lang = getLang();
    const openBtn = container.querySelector('#btn-open-m1-safe');
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            const input = container.querySelector('#m1-safe-input');
            if (input.value.trim() === mission.safeSumCode) {
                state.safeUnlocked = true;
                localStorage.setItem('vih_m1_v5_state', JSON.stringify(state));
                initMission1(container, char, mission, onComplete);
            } else {
                showNotice(lang === 'da'
                    ? "Skuffelåsen gav sig ikke – forkert talkode."
                    : "The drawer lock did not budge — wrong code.");
                input.value = '';
            }
        });
    }

    if (state.safeUnlocked) {
        onComplete();
    }
}
