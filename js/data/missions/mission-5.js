// js/data/missions/mission-5.js

export const mission5Data = {
    id: 5,
    banner: "./images/mission-5.jpg",
    // Læg MP3-optagelsen af Frihedsbudskabet her (public/audio/frihedsbudskabet.mp3 eller audio/frihedsbudskabet.mp3)
    liberationAudioSrc: "./audio/frihedsbudskabet.mp3",
    title: {
        da: "M5: Razziaen d. 3. maj & Frihedsbudskabet",
        en: "M5: The May 3rd Raid & Liberation Broadcast"
    },
    period: {
        da: "3.–4. maj 1945 – Jomsborg & Horsensvejen",
        en: "May 3–4, 1945 – Jomsborg & Horsensvej"
    },
    desc: {
        da: "Aftenen den 3. maj kl. 21:30 er små 3-mandsgrupper gået fra Jomsborg mod Horsensvejen for at organisere våben. Ti minutter senere stormer en afvæbnet tysk officer og 10 soldater Jomsborg, hvor kompagnichef Holger Dencker står tilbage med lommerne fulde af patroner – red Dencker ud i mørket, og stil næste aften ind på London!",
        en: "On May 3 at 21:30, small 3-man squads leave Jomsborg toward Horsensvej to disarm lone German soldiers. Ten minutes later, a disarmed German officer and 10 troops storm Jomsborg where Commander Holger Dencker stands with pockets full of cartridges — slip Dencker past the raid, then tune in to London the next evening!"
    },
    helpSections: {
        da: [
            {
                id: "m5_t1",
                title: "Trin 1: Razziaen på Jomsborg d. 3. maj",
                hint1: "Klik på de 3 linser under Thormods stuekort (Bordet, Dencker og Udgangene), og se samtidig på Eisfeldts taktiske kort hvilket rum på Jomsborg der er rent for våben, så Thormod kan lede soldaterne derhen.",
                hint2: "Soldaterne kan ikke dansk (lad dagbogen ligge åben), Denckers patroner klirrer ved skridt/frakkeløft (stå stille & tal tysk), og de 3 vagter ved hoveddøren standser kun folk i løb eller med taske/mappe (gå tomhændet ud). På Jomsborg er Omklædningsgangen fri for våben.",
                solution: "Eisfeldt: 1 = Lad ligge urørt • 2 = Stå stille & tal tysk • 3 = Gå tomhændet ad hoveddør (giver HORSENSVEJ). Thormod: Afled i Omklædningsgangen + tast HORSENSVEJ."
            },
            {
                id: "m5_t2",
                title: "Trin 2: 4. maj kl. 20:36 – BBC & Støjsenderen",
                hint1: "Afspil eller aflæs de 3 morsetegn på Thormods radio (•••- / -•• / •---) og find bogstaverne på Eisfeldts SOE-kodeskive. Bemærk støjsender-advarslen på Thormods radio!",
                hint2: "Morsetegnene er V – D – J. V giver grundfrekvens 410 kHz, men 410 kHz er støjramt, så 2. tegn (D) forskyder +30 kHz til 440 kHz. Da Mellembølge også er blokeret, vælges Kortbølge (SW 41m) og 3. tegns filter (J = 75 dB).",
                solution: "Thormods radio: Bølgebånd = KORT (SW 41m) • Frekvens = 440 kHz • Filter = 75 dB ➔ Kapitulationstidspunkt til Eisfeldt: 5. MAJ KL. 08:00 (eller KLOKKEN OTTE)."
            }
        ],
        en: [
            {
                id: "m5_t1",
                title: "Step 1: The May 3rd Raid at Jomsborg",
                hint1: "Tap the 3 inspection lenses beneath Thormod's room plan (Table, Dencker, Exits), and check Eisfeldt's tactical map to see which Jomsborg room is clean of weapons for Thormod's diversion.",
                hint2: "Soldiers can't read Danish (leave diary open), Dencker's cartridges clink if moving (stand still & speak German), and front sentries only halt runners or bag-carriers (walk out empty-handed). The Locker Hallway is weapon-free.",
                solution: "Eisfeldt: 1 = Leave open • 2 = Stand still & speak German • 3 = Walk empty-handed via Front Door (reveals HORSENSVEJ). Thormod: Divert to Locker Hallway + enter HORSENSVEJ."
            },
            {
                id: "m5_t2",
                title: "Step 2: May 4 at 20:36 – BBC & The Jammer",
                hint1: "Play or read the 3 Morse letters on Thormod's receiver (•••- / -•• / •---) and match them on Eisfeldt's SOE code wheel. Watch the German jammer warning on Thormod's dial!",
                hint2: "The Morse letters are V – D – J. V = 410 kHz base, shifted +30 kHz by D (= 440 kHz) due to jamming on 410 kHz. Since Medium Wave is jammed, select Shortwave (SW 41m) and J's filter (75 dB).",
                solution: "Thormod's radio: Band = SHORT (SW 41m) • Frequency = 440 kHz • Filter = 75 dB ➔ Capitulation time for Eisfeldt: MAY 5 AT 08:00 (or EIGHT O'CLOCK)."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1: Eisfeldt vælger Lad ligge urørt + Stå stille & tal tysk + Gå tomhændet ad hoveddør (HORSENSVEJ). Thormod vælger Omklædningsgangen + HORSENSVEJ.",
            "Trin 2: V – D – J ➔ KORT (SW 41m), 440 kHz og 75 dB ➔ HILSEN TIL PETER."
        ],
        en: [
            "Step 1: Eisfeldt picks Leave open + Stand still & speak German + Walk empty-handed via Front Door (HORSENSVEJ). Thormod picks Locker Hallway + HORSENSVEJ.",
            "Step 2: V – D – J ➔ SHORT (SW 41m), 440 kHz, and 75 dB ➔ HILSEN TIL PETER."
        ]
    },

    // Thormods 3 klikbare observations-linser i stuen (kompakt, nul tekstvæg!)
    roomHotspots: [
        {
            id: "table",
            icon: "📖",
            tabLabel: { da: "1. Bordet", en: "1. Table" },
            headline: { da: "Eigil Aasbergs opslåede kladdehæfte", en: "Eigil Aasberg's open notebook" },
            fact: {
                da: "Dansk skråskrift uden stempler. De 10 tyske soldater forstår ikke dansk – de tjekker kun tyske stempler og lukkede mapper, der flyttes!",
                en: "Danish cursive, zero stamps. The 10 German soldiers read zero Danish — they only inspect German stamps or closed folders being moved!"
            }
        },
        {
            id: "dencker",
            icon: "🧥",
            tabLabel: { da: "2. Dencker", en: "2. Dencker" },
            headline: { da: "Løse 9mm-patroner & rasende officer", en: "Loose 9mm rounds & furious officer" },
            fact: {
                da: "Begge frakkelommer er fulde af messingpatroner: ét skridt eller løft i frakken klirrer højt! Officeren blev afvæbnet i bælgmørke og så ingen ansigter.",
                en: "Both coat pockets are stuffed with brass rounds: walking or lifting the coat clinks loudly! The officer was disarmed in pitch dark and saw no faces."
            }
        },
        {
            id: "exits",
            icon: "💂",
            tabLabel: { da: "3. Udgange", en: "3. Exits" },
            headline: { da: "Vagtposterne omkring Jomsborg", en: "Sentries around Jomsborg" },
            fact: {
                da: "Bagvinduet har projektør, og køkkenet vrimler med soldater. Ved hoveddøren har de 3 vagter kun ordre på at standse folk, der LØBER eller BÆRER pakker/mapper.",
                en: "Rear window has a searchlight; kitchen is full of troops. At the front door, 3 sentries only halt anyone RUNNING or CARRYING bags/folders."
            }
        }
    ],

    // Thormods aktive aflednings-valg i sidegangen før radioskabet åbnes
    decoyRooms: [
        { id: "ross", icon: "🛏️", label: { da: "Ross' værelse", en: "Ross's Room" } },
        { id: "locker", icon: "🎽", label: { da: "Omklædningsgangen", en: "Locker Hallway" } },
        { id: "kitchen", icon: "🍳", label: { da: "Køkkengangen", en: "Kitchen Wing" } }
    ],
    expectedDecoyRoom: "locker",

    // Eisfeldts 3 kompakte taktiske manøvre-rækker (korte ikon-knapper i stedet for lange sætninger!)
    raidTactics: [
        {
            step: 1,
            label: { da: "1. DAGBOGEN PÅ BORDET", en: "1. OPEN DIARY ON TABLE" },
            correct: "B",
            options: [
                { id: "A", icon: "📕", title: { da: "Luk & gem i reol", en: "Close & shelve" } },
                { id: "B", icon: "📖", title: { da: "Lad ligge urørt", en: "Leave open untouched" } },
                { id: "C", icon: "🦅", title: { da: "Påstå tysk stempel", en: "Claim German stamp" } }
            ]
        },
        {
            step: 2,
            label: { da: "2. DENCKERS REAKTION", en: "2. DENCKER'S STANCE" },
            correct: "C",
            options: [
                { id: "A", icon: "🚶", title: { da: "Gå forrest rundt", en: "Walk ahead & unlock" } },
                { id: "B", icon: "🧥", title: { da: "Hæng frakken væk", en: "Hang coat on peg" } },
                { id: "C", icon: "🗣️", title: { da: "Stå stille & tal tysk", en: "Stand still & speak German" } }
            ]
        },
        {
            step: 3,
            label: { da: "3. FLUGTVEJ MOD HORSENSVEJ", en: "3. EXIT TO HORSENSVEJ" },
            correct: "A",
            options: [
                { id: "A", icon: "🚶", title: { da: "Tomhændet ad hoveddør", en: "Empty-handed front door" } },
                { id: "B", icon: "📁", title: { da: "Med mappe som alibi", en: "Carry folder via front" } },
                { id: "C", icon: "🪟", title: { da: "Kravl ud ad bagvindue", en: "Climb out rear window" } }
            ]
        }
    ],

    // Trin 2: 4. maj kl. 20:36 – BBC London & Morse-kodeskiven
    morseGroups: [
        { code: "•••-", letter: "V" },
        { code: "-••",  letter: "D" },
        { code: "•---", letter: "J" }
    ],
    morseSignalShownOnSchool: "•••-    -••    •---",
    wavebands: [
        { id: "LW", label: { da: "LANG (LW)", en: "LONG (LW)" } },
        { id: "MW", label: { da: "MELLEM (MW)", en: "MEDIUM (MW)" } },
        { id: "SW", label: { da: "KORT (SW 41m)", en: "SHORT (SW 41m)" } }
    ],
    gainSteps: [55, 65, 75, 85],
    targetBand: "SW",
    targetFrequency: 440,
    targetGain: 75,

    // 6 sektorer på Eisfeldts visuelle SOE-kodeskive (SVG)
    cipherWheel: [
        { letter: "S", morse: "•••",  base: "380", shift: "-20", db: "55 dB" },
        { letter: "V", morse: "•••-", base: "410", shift: "+10", db: "65 dB" },
        { letter: "D", morse: "-••",  base: "490", shift: "+30", db: "55 dB" },
        { letter: "J", morse: "•---", base: "460", shift: "-10", db: "75 dB" },
        { letter: "U", morse: "••-",  base: "430", shift: "+20", db: "65 dB" },
        { letter: "K", morse: "-•-",  base: "500", shift: "-30", db: "85 dB" }
    ],

    radioUnlockWord: "HORSENSVEJ",
    validRadioUnlockWords: ["HORSENSVEJ", "HORSENSVEJEN"],
    validLiberationWords: [
        "5. MAJ KL. 08:00",
        "5. MAJ KL. 8",
        "5. MAJ KL 8",
        "5. MAJ KL 08:00",
        "KL. 08:00",
        "KL. 8",
        "KL 8",
        "08:00",
        "8:00",
        "KLOKKEN OTTE",
        "EIGHT O'CLOCK",
        "EIGHT OCLOCK",
        "MAY 5 AT 08:00",
        "MAY 5 AT 8"
    ],
    bbcGreetingReveal: { da: "5. MAJ KL. 08:00", en: "MAY 5 AT 08:00" },
    bbcTranscriptSnippet: {
        da: "»I dette øjeblik meddeles det, at Montgomery har oplyst over for den britiske regering, at de tyske tropper i Holland, Nordvesttyskland og i Danmark har overgivet sig...«",
        en: "'At this very moment it is announced that Field Marshal Montgomery has informed the British Government that all German forces in Holland, Northwest Germany, and Denmark have surrendered...'"
    }
};
