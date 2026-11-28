// js/i18n.js

export const uiStrings = {
    da: {
        appTitle: "SKYGGERNE PÅ VINTERHOLDET",
        appSubtitle: "Den Jyske Idrætsskole & Modstandskampen 1944–1945",
        coopRuleTitle: "Samarbejdsregel i Globen:",
        coopRuleText: "Spillet spilles af to spillere på hver sin telefon/skærm. Kig aldrig på makkerens skærm – tal sammen, kryds jeres oplysninger, og knæk koderne i fællesskab!",
        startBtn: "START MISSIONEN ➔",
        continueBtn: "FORTSÆT IGANGVÆRENDE SPIL ➔",
        choosePerspective: "VÆLG DIN ROLLE",
        chooseSubtitle: "Aftal hvem der tager hvilken historisk person på Vinterholdet 1944–45:",
        screen1Tag: "SKÆRM 1 // VENSTRE",
        screen2Tag: "SKÆRM 2 // HØJRE",
        networkLabel: "Historisk netværk:",
        focusLabel: "Ansvarsområde:",
        playAsThormod: "SPIL SOM THORMOD ➔",
        playAsEisfeldt: "SPIL SOM EISFELDT ➔",
        backToStart: "← Tilbage til forsiden",
        missionBadge: "MISSION",
        nextMissionBtn: "GÅ TIL NÆSTE MISSION ➔",
        finishGameBtn: "AFSLUT SPILLET & VEND TILBAGE 🏆",
        switchIdentityTitle: "SKIFT ROLLE ELLER NULSTIL",
        switchIdentityIntro: "Sidder I på samme rolle ved en fejl – eller vil I starte helt forfra?",
        activeNow: "Aktiv nu",
        selectRoleBtn: "Skift hertil",
        resetGameBtn: "↺ Nulstil og start hele spillet forfra",
        hintBtnLabel: "💡 Vink fra Svend Aage",
        hintModalTitle: "VINK FRA FORSTANDER THOMSEN",
        hintStep1Btn: "Vis 1. vink",
        hintStep2Btn: "Vis 2. vink (mere konkret)",
        closeBtn: "Luk",
        briefingToggleShow: "Vis historisk baggrund ▾",
        briefingToggleHide: "Skjul baggrund ▴",
        victoryToast: "Tillykke! I har gennemført hele modstandshistorien på Den Jyske Idrætsskole. Dokumentarfilmen »Flæskestegen« er sikret for eftertiden!"
    },
    en: {
        appTitle: "CODENAME: ROAST PORK",
        appSubtitle: "The Jutland School of Sport & The Resistance 1944–1945",
        coopRuleTitle: "Co-op Rule:",
        coopRuleText: "Played by two players on separate smartphones/screens. Never look at your partner's screen — talk together, cross-reference your clues, and crack the codes as a team!",
        startBtn: "START MISSION ➔",
        continueBtn: "CONTINUE CURRENT GAME ➔",
        choosePerspective: "CHOOSE YOUR ROLE",
        chooseSubtitle: "Agree on which historical person from the Winter Term 1944–45 each of you will play:",
        screen1Tag: "SCREEN 1 // LEFT",
        screen2Tag: "SCREEN 2 // RIGHT",
        networkLabel: "Historical network:",
        focusLabel: "Key responsibility:",
        playAsThormod: "PLAY AS THORMOD ➔",
        playAsEisfeldt: "PLAY AS EISFELDT ➔",
        backToStart: "← Back to start",
        missionBadge: "MISSION",
        nextMissionBtn: "PROCEED TO NEXT MISSION ➔",
        finishGameBtn: "FINISH GAME & RETURN TO START 🏆",
        switchIdentityTitle: "SWITCH ROLE OR RESET",
        switchIdentityIntro: "Accidentally picked the same role as your partner — or want to start over?",
        activeNow: "Active",
        selectRoleBtn: "Switch",
        resetGameBtn: "↺ Reset and restart entire game",
        hintBtnLabel: "💡 Hint from Svend Aage",
        hintModalTitle: "HINT FROM PRINCIPAL THOMSEN",
        hintStep1Btn: "Show 1st hint",
        hintStep2Btn: "Show 2nd hint (more specific)",
        closeBtn: "Close",
        briefingToggleShow: "Show historical briefing ▾",
        briefingToggleHide: "Hide briefing ▴",
        victoryToast: "Congratulations! You have completed the true resistance story at Den Jyske Idrætsskole. The documentary 'Flæskestegen' is preserved for posterity!"
    }
};

export function getLang() {
    try {
        const st = JSON.parse(localStorage.getItem('vih_game_state') || '{}');
        return st.lang === 'en' ? 'en' : 'da';
    } catch {
        return 'da';
    }
}

export function t(key) {
    const lang = getLang();
    return (uiStrings[lang] && uiStrings[lang][key]) || uiStrings.da[key] || key;
}

export function pick(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    const lang = getLang();
    return obj[lang] !== undefined ? obj[lang] : obj.da;
}

// Normaliserer kodeord til sammenligning (store bogstaver, trimmet, komprimeret mellemrum)
export function matchesCode(input, validAnswers) {
    const clean = (input || '').trim().toUpperCase().replace(/\s+/g, ' ');
    return validAnswers.some(ans => ans.trim().toUpperCase().replace(/\s+/g, ' ') === clean);
}
