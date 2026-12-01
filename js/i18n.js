// js/i18n.js

export const uiStrings = {
    da: {
        appTitle: "SKYGGER PÅ VINTERHOLDET",
        appSubtitle: "Den Jyske Idrætsskole & Modstandskampen 1944–1945",
        posterAbout: "Et samarbejds-escape room for to spillere på hver sit device, hvor I taler sammen og krydser oplysninger for at løse gåderne – baseret på Den Jyske Idrætsskoles virkelige historie i 1944–1945.",
        posterScanText: "Scan QR-koden med jeres telefoner for at gå direkte i gang (2 spillere pr. hold)",
        posterStartBtn: "START SPILLET ➔",
        posterTopStartBtn: "➔ Start",
        showPosterLink: "📱 QR-forside",
        coopRuleTitle: "Samarbejdsregel:",
        coopRuleText: "Spillet spilles af to spillere på hver sin telefon/skærm. Kig aldrig på makkerens skærm – tal sammen, kryds jeres oplysninger, og knæk koderne i fællesskab!",
        startBtn: "VÆLG ROLLER & START ➔",
        continueBtn: "FORTSÆT IGANGVÆRENDE SPIL ➔",
        choosePerspective: "VÆLG DIN ROLLE",
        chooseSubtitle: "Aftal hvem der tager hvilken historisk person på Vinterholdet 1944–45:",
        playAsThormod: "SPIL SOM THORMOD ➔",
        playAsEisfeldt: "SPIL SOM EISFELDT ➔",
        backToStart: "← Tilbage til forsiden",
        missionBadge: "MISSION",
        nextMissionBtn: "GÅ TIL NÆSTE MISSION ➔",
        finishGameBtn: "AFSLUT SPILLET & VEND TILBAGE 🏆",
        playerMenuTitle: "SPILLERMENU & HJÆLP",
        switchRoleHeading: "Skift rolle",
        switchIdentityIntro: "Sidder I på samme rolle ved en fejl?",
        activeNow: "Aktiv",
        selectRoleBtn: "Skift",
        resetGameBtn: "↺ Nulstil og start hele spillet forfra",
        hintSectionHeading: "Brug for hjælp til opgaven?",
        hintBtnLabel: "💡 Få et vink fra Svend Aage",
        hintStep1Btn: "Vis 1. vink",
        hintStep2Btn: "Vis 2. vink (mere konkret)",
        langSectionHeading: "Sprog / Language",
        closeBtn: "Luk",
        victoryToast: "Tillykke! I har gennemført hele modstandshistorien på Den Jyske Idrætsskole. Dokumentarfilmen »Flæskestegen« er sikret for eftertiden!",
        finalTimeHeading: "SAMLET SPILLETID",
        finalTimeSub: "Fra start til »Flæskestegen« rullede over lærredet"
    },
    en: {
        appTitle: "SHADOWS OF THE WINTER TERM",
        appSubtitle: "The Jutland School of Sport & The Resistance 1944–1945",
        posterAbout: "A two-player co-op escape room on separate devices where you talk together and cross-reference clues to solve the puzzles — based on the true history of Den Jyske Idrætsskole in 1944–1945.",
        posterScanText: "Scan the QR code with your phones to jump straight into the game (2 players per team)",
        posterStartBtn: "START GAME ➔",
        posterTopStartBtn: "➔ Start",
        showPosterLink: "📱 QR Poster",
        coopRuleTitle: "Co-op Rule:",
        coopRuleText: "Played by two players on separate smartphones/screens. Never look at your partner's screen — talk together, cross-reference your clues, and crack the codes as a team!",
        startBtn: "CHOOSE ROLES & START ➔",
        continueBtn: "CONTINUE CURRENT GAME ➔",
        choosePerspective: "CHOOSE YOUR ROLE",
        chooseSubtitle: "Agree on which historical person from the Winter Term 1944–45 each of you will play:",
        playAsThormod: "PLAY AS THORMOD ➔",
        playAsEisfeldt: "PLAY AS EISFELDT ➔",
        backToStart: "← Back to start",
        missionBadge: "MISSION",
        nextMissionBtn: "PROCEED TO NEXT MISSION ➔",
        finishGameBtn: "FINISH GAME & RETURN TO START 🏆",
        playerMenuTitle: "PLAYER MENU & HELP",
        switchRoleHeading: "Switch role",
        switchIdentityIntro: "Accidentally picked the same role as your partner?",
        activeNow: "Active",
        selectRoleBtn: "Switch",
        resetGameBtn: "↺ Reset and restart entire game",
        hintSectionHeading: "Stuck on this mission?",
        hintBtnLabel: "💡 Get a hint from Svend Aage",
        hintStep1Btn: "Show 1st hint",
        hintStep2Btn: "Show 2nd hint (more specific)",
        langSectionHeading: "Language / Sprog",
        closeBtn: "Close",
        victoryToast: "Congratulations! You have completed the true resistance story at Den Jyske Idrætsskole. The documentary 'Flæskestegen' is preserved for posterity!",
        finalTimeHeading: "TOTAL PLAY TIME",
        finalTimeSub: "From start until 'Flæskestegen' hit the screen"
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

export function matchesCode(input, validAnswers) {
    const clean = (input || '').trim().toUpperCase().replace(/\s+/g, ' ');
    return validAnswers.some(ans => ans.trim().toUpperCase().replace(/\s+/g, ' ') === clean);
}
