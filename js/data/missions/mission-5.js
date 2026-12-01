// js/data/missions/mission-5.js

export const mission5Data = {
    id: 5,
    banner: "./images/mission-5.jpg",
    title: {
        da: "M5: Razziaen d. 3. maj & Frihedsbudskabet",
        en: "M5: The May 3rd Raid & Liberation Broadcast"
    },
    period: {
        da: "3.–4. maj 1945 – Jomsborg & Horsensvejen",
        en: "May 3–4, 1945 – Jomsborg & Horsensvej"
    },
    desc: {
        da: "Aftenen den 3. maj kl. 21:30 er fire bevæbnede grupper gået fra Jomsborg mod Horsensvejen. Kun kompagnichef Holger Dencker er alene tilbage – med frakkelommerne fulde af patroner! Ti minutter efter stormer en afvæbnet tysk officer og 10 soldater Jomsborg på razzia, mens Eigil Aasbergs åbne dagbog ligger midt på bordet...",
        en: "On May 3 at 21:30, four armed squads leave Jomsborg for Horsensvej. Only Commander Holger Dencker remains behind — his coat pockets heavy with cartridges! Ten minutes later, a disarmed German officer and 10 soldiers storm Jomsborg while Eigil Aasberg's open diary lies on the table..."
    },
    helpSections: {
        da: [
            {
                id: "m5_t1",
                title: "Trin 1: Razziaen på Jomsborg d. 3. maj",
                hint1: "Læs Thormods tre øjenvidne-detaljer nøje: Soldaternes sprogkundskaber ved bordet, hvad der sker hvis Dencker bevæger sig med patroner i lommerne, og hvilken ordre de 3 vagter udenfor har.",
                hint2: "Soldaterne forstår ikke dansk (lad dagbogen ligge åben som træningsbog), Dencker må stå helt stille og tale flydende tysk til officeren, og vagterne udenfor stopper kun folk, der løber eller bærer pakker.",
                solution: "Eisfeldts valg: 1 = B (lad bogen ligge åben) • 2 = C (stå stille og tal tysk) • 3 = A (gå roligt ud tomhændet) ➔ Kodeord til Thormods radioskab: HORSENSVEJ."
            },
            {
                id: "m5_t2",
                title: "Trin 2: Radiosenderen d. 4. maj",
                hint1: "Thormod ser det 3-bogstavs morsesignal på sedlen (•••- / -•• / •---), som Eisfeldt kan omsætte i sin kodenøgle til grundfrekvens, korrektion og forstærkning (dB).",
                hint2: "Morsesignalet staver V – D – J: 1. bogstav (V) giver grundfrekvensen 410 kHz, 2. bogstav (D) lægger +30 kHz til, og 3. bogstav (J) angiver dB-forstærkningen.",
                solution: "Indstil Thormods radio på 440 kHz og 75 dB ➔ Særmelding til Eisfeldt: HILSEN TIL PETER."
            }
        ],
        en: [
            {
                id: "m5_t1",
                title: "Step 1: The May 3rd Raid at Jomsborg",
                hint1: "Check Thormod's exact observations: Can the soldiers read Danish, what happens if Dencker walks with pockets full of cartridges, and who do the outside sentries stop?",
                hint2: "Soldiers can't read Danish (leave the book open as a training log), Dencker must stand still and speak fluent German, and sentries only stop men running or carrying bundles.",
                solution: "Eisfeldt's choices: 1 = B • 2 = C • 3 = A ➔ Codeword for Thormod's radio cabinet: HORSENSVEJ."
            },
            {
                id: "m5_t2",
                title: "Step 2: May 4th Radio Receiver",
                hint1: "Thormod reads the 3-letter Morse callsign (•••- / -•• / •---), which Eisfeldt decodes into base frequency, offset, and gain (dB).",
                hint2: "The Morse letters are V – D – J: V = 410 kHz base, D = +30 kHz offset, and J = gain in dB.",
                solution: "Tune Thormod's radio to 440 kHz and 75 dB ➔ Broadcast phrase for Eisfeldt: HILSEN TIL PETER."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1 (Razziaen): Alle muligheder lyder tilforladelige, så lyt til Thormods præcise observationer! 1) Soldaterne er østpreussere, der IKKE kan ét ord dansk, men tjekker stempler -> lad bogen ligge åben som dansk kost-/træningsbog (B hos Eisfeldt). 2) Officeren blev afvæbnet i mørket uden at se gerningsmændene, og Denckers lommer klirrer hvis han går -> bliv stående stille og beklag overfaldet på flydende tysk (C). 3) De 3 vagter udenfor har kun ordre om at anholde folk, der løber eller bærer pakker -> gå roligt ud uden oppakning midt under skabsransagningen og løb først ude i mørket mod Horsensvej (A) -> adgangsordet HORSENSVEJ låser Thormods radioskab op!",
            "Trin 2 (4. maj – Radiosenderen): Thormod aflæser kaldesignalet »•••-   -••   •---« (3 bogstaver: V, D, J). I Eisfeldts kodenøgle giver 1. bogstav (V) grundfrekvens 410 kHz, 2. bogstav (D) korrektion +30 kHz (= 440 kHz), og 3. bogstav (J) forstærkning 75 dB! I æteren hører Thormod særmeldingen »HILSEN TIL PETER«, som låser Eisfeldts logbog op!"
        ],
        en: [
            "Step 1 (The Raid): Listen closely to Thormod's exact details! 1) The soldiers cannot read Danish -> leave the open notebook in plain sight as a Danish gymnastics log (B). 2) Dencker's pockets clink if he moves, and the officer didn't see faces in the dark -> stand motionless and sympathize in fluent German (C). 3) The 3 outside sentries only stop men running or carrying bundles -> walk calmly out empty-handed while soldiers search closets inside, then warn Horsensvej (A) -> codeword HORSENSVEJ unlocks Thormod's radio cabinet!",
            "Step 2 (May 4 Radio): Thormod reads the 3-letter Morse callsign '•••-   -••   •---' (V, D, J). On Eisfeldt's chart: 1st letter (V) = 410 kHz base, 2nd letter (D) = +30 kHz offset (= 440 kHz), 3rd letter (J) = 75 dB gain! Through the speaker Thormod hears the coded greeting 'GREETINGS TO PETER' (or HILSEN TIL PETER), unlocking Eisfeldt's log!"
        ]
    },
    // FASE 1: 3 subtile, plausible valgmuligheder i hvert trin – umulige at gætte uden Thormods specifikke observation!
    raidMoments: [
        {
            step: 1,
            title: { da: "1. EIGIL AASBERGS ÅBNE DAGBOG PÅ BORDET", en: "1. EIGIL AASBERG'S OPEN DIARY ON THE TABLE" },
            thormodSees: {
                da: "Bogen ligger opslået på dansk skråskrift (»3. maj: Organiseret revolvere...«) uden løse bilag eller kort. Underofficeren bladrer i den på hovedet – ingen af de ti tyskere forstår ét ord dansk, men de leder specifikt efter tyske stempler eller skjulte papirer!",
                en: "The notebook lies open in Danish cursive ('May 3: Seized revolvers...') with no maps or stamps. The NCO flips a page upside down — none of the ten Germans can read a word of Danish, and they are only checking for German stamps or hidden papers!"
            },
            eisfeldtOptions: [
                { id: "A", text: { da: "A: Luk roligt bogen i og læg den ind i reolen med ordene, at det er forstanderens private regnskab.", en: "A: Calmly close the book and shelve it, saying it is the Principal's private ledger." } },
                { id: "B", text: { da: "B: Rør slet ikke bogen – lad dem bare kigge frit i de danske sider og nævn henkastet på tysk, at det er en elevs gymnastik- og kostoptegnelser.", en: "B: Don't touch the book at all — let them look freely at the Danish pages and casually remark in German that it is a student's gymnastics notes." } },
                { id: "C", text: { da: "C: Peg på bogen og sig på tysk, at det er gæsteprotokollen kontrolleret af Værnemagten i Nørreskoven.", en: "C: Point to the book and state in German that it is the guest register inspected by the Wehrmacht in Nørreskoven." } }
            ],
            correct: "B"
        },
        {
            step: 2,
            title: { da: "2. AMMUNITIONEN I DENCKERS FRAKKELOMMER", en: "2. AMMUNITION IN DENCKER'S COAT POCKETS" },
            thormodSees: {
                da: "Begge Denckers yderlommer er tæt pakket med løse 9mm-patroner i messing – ét skridt hen over trægulvet eller et buk med kroppen får dem til at rasle højt! Den afvæbnede officer raser over sin stjålne pistol i skovmørket, men indrømmer, at han ikke så gerningsmændenes ansigter.",
                en: "Both of Dencker's coat pockets are packed with loose brass 9mm rounds — taking a step or bending over will make them clink! The disarmed officer fumes about his stolen pistol in the dark woods, admitting he never saw the culprits' faces."
            },
            eisfeldtOptions: [
                { id: "A", text: { da: "A: Tilbyd høfligt at gå forrest rundt på gangene og låse alle skabe op for soldaterne.", en: "A: Politely offer to walk ahead down the halls unlocking every closet for the soldiers." } },
                { id: "B", text: { da: "B: Tag frakken af med en rolig bevægelse og hæng den på knagen ved døren, så du står i skjorteærmer.", en: "B: Calmly slip off the overcoat and hang it on the wall peg so you stand in shirt-sleeves." } },
                { id: "C", text: { da: "C: Bliv stående helt stille på pletten med hænderne fri og tal dem uafbrudt et øre af på formfuldendt tysk om »banditterne ude på landevejen«, mens patruljen selv gennemsøger rummene.", en: "C: Stand completely still on the spot and talk their ears off in rapid, sympathetic German about 'highway bandits' while the squad searches the rooms themselves." } }
            ],
            correct: "C"
        },
        {
            step: 3,
            title: { da: "3. ADVARSLEN TIL DE 4 GRUPPER PÅ HORSENSVEJ", en: "3. WARNING THE 4 SQUADS ON HORSENSVEJ" },
            thormodSees: {
                da: "Inde i Jomsborg larmer soldaterne med skabe og senge uden at holde øje med Dencker. Ved udgangene udenfor står 3 tyske vagtposter med gevær – de har kun fået ordre på at standse enhver, der småløber, hvisker eller bærer på tasker/pakker.",
                en: "Inside, the soldiers noisily overturn closets without watching Dencker. Outside stand 3 armed German sentries ordered strictly to halt anyone running, whispering, or carrying bags."
            },
            eisfeldtOptions: [
                { id: "A", text: { da: "A: Spadser ubesværet og tomhændet ud ad døren i almindeligt gangtempo lige forbi de 3 vagtposter, og sæt først i løb mod Horsensvej når skovmørket dækker.", en: "A: Stroll unhurriedly and empty-handed right past the 3 sentries at normal walking pace, breaking into a run toward Horsensvej only once hidden by the trees." } },
                { id: "B", text: { da: "B: Tag en mappe under armen som alibi og sig til vagtposten, at officeren har sendt dig til Skovridergården.", en: "B: Carry a folder under your arm as an alibi and tell the sentry the officer sent you to Skovridergården." } },
                { id: "C", text: { da: "C: Klem dig lydløst ud gennem toiletvinduet på bagsiden af Jomsborg og kravl langs muren.", en: "C: Squeeze silently out through Jomsborg's rear washroom window and crawl along the brick wall." } }
            ],
            correct: "A"
        }
    ],

    // FASE 2: 3-bogstavs Morse-beregning (Base + Offset + Gain) -> nul diktat!
    // Morse på Thormods skærm: "•••-   -••   •---" = V, D, J
    // V -> 410 kHz, D -> +30 kHz (= 440 kHz), J -> 75 dB!
    morseSignalShownOnSchool: "•••-    -••    •---",
    targetFrequency: 440,
    targetGain: 75,
    cipherTable: [
        { letter: "S", morse: "•••", baseFreq: "380 kHz", offset: "-20 kHz", gain: "50 dB" },
        { letter: "V", morse: "•••-", baseFreq: "410 kHz", offset: "+10 kHz", gain: "60 dB" },
        { letter: "D", morse: "-••", baseFreq: "490 kHz", offset: "+30 kHz", gain: "55 dB" },
        { letter: "J", morse: "•---", baseFreq: "460 kHz", offset: "-10 kHz", gain: "75 dB" },
        { letter: "U", morse: "••-", baseFreq: "430 kHz", offset: "+20 kHz", gain: "65 dB" },
        { letter: "K", morse: "-•-", baseFreq: "510 kHz", offset: "-30 kHz", gain: "80 dB" }
    ],
    cipherRule: {
        da: "KODENØGLE (3 MORSETEGN): 1. bogstav = Grundfrekvens • 2. bogstav = Frekvens-tillæg (+/-) • 3. bogstav = Forstærkning (dB).",
        en: "CIPHER KEY (3 MORSE LETTERS): 1st letter = Base Freq • 2nd letter = Freq Offset (+/-) • 3rd letter = Gain (dB)."
    },
    radioUnlockWord: "HORSENSVEJ",
    validRadioUnlockWords: ["HORSENSVEJ", "HORSENSVEJEN"],
    validLiberationWords: ["HILSEN TIL PETER", "GREETINGS TO PETER", "PETER"],
    bbcGreetingReveal: { da: "HILSEN TIL PETER", en: "GREETINGS TO PETER" },
    expectedPhrasePrompt: {
        da: "DANMARK ER FRIT",
        en: "DENMARK IS FREE"
    }
};
