// js/data/missions/mission-6.js

export const mission6Data = {
    id: 6,
    banner: "./images/mission-6.jpg",
    finaleVideoSrc: "./video/flaeskestegen.mp4",
    // Valgfrie reelle JPEG-filmstumper i fx public/images/film/ (eller images/film/)
    // Hvis filerne ikke findes på disk, falder appen automatisk tilbage på skarpe 16mm-filmstumper i SVG!
    filmStillsDir: "./images/film",
    title: {
        da: "M6: »Flæskestegen« – 2.800 meter historie",
        en: "M6: 'Roast Pork' – 2,800 Meters of History"
    },
    period: {
        da: "Maj 1945 – Mørkekammeret & Frihedsfonden",
        en: "May 1945 – The Darkroom & The Freedom Fund"
    },
    desc: {
        da: "I foråret 1945 fik Svend Aage Thomsen til opgave af modstandsbevægelsen i Vejle at filme begivenhederne før og efter kapitulationen. Med revolveren i lommen og 16mm-kameraet i gråt papir – »Flæskestegen« – optog han 2.800 meter film. Fremkald rullerne og saml de 4 filmstumper til Frihedsfonden.",
        en: "In spring 1945, Vejle's resistance tasked Principal Svend Aage Thomsen with filming events before and after capitulation. With a revolver in his pocket and his 16mm camera wrapped in grey paper — 'Flæskestegen' — he shot 2,800 meters of film. Develop the reels and splice the 4 film strips for the Freedom Fund."
    },
    helpSections: {
        da: [
            {
                id: "m6_t1",
                title: "Trin 1: Mørkekammeret (Thormod & Eisfeldt)",
                hint1: "Thormod tjekker filmtypen på spolen (Agfa Isopan ISS – pankromatisk 16mm), mens Eisfeldt aflæser lys- og badreglerne på Agfa-tavlen.",
                hint2: "Pankromatisk film sløres af både rødt og gult lys (vælg Mørkegrøn pære). Bad-rækkefølgen er: 1) Fremkalder (Kar II) ➔ 2) Stopbad (Kar IV) ➔ 3) Fiksérbad (Kar I). Undgå blegebadet (Kar III).",
                solution: "Thormod vælger Mørkegrøn pære + Kar II ➔ Kar IV ➔ Kar I ➔ Arkivkode til Eisfeldt: AGFA 28."
            },
            {
                id: "m6_t2",
                title: "Trin 2: Filmstumperne & Fremviseren",
                hint1: "Begge spillere ser de 4 16mm-filmstumper med perforering og tidslinje-spor: Hvad skete først (vinteren 44/45), hvad skete under razziaen/arrestationerne (8. april & 3. maj), og hvad skete efter befrielsen?",
                hint2: "1) Rimfrost & skovdæksel (Spole #7 – Vinter 44/45) ➔ 2) Nattevogn ved vinkelhus (Spole #4 – 8. april) ➔ 3) Gråt papir & 3-mandsgruppe i Vejle (Spole #9 – 3. maj) ➔ 4) Åben modstandsbil & København (Spole #2 – Efter befrielsen).",
                solution: "Rækkefølge: Spole #7 ➔ Spole #4 ➔ Spole #9 ➔ Spole #2 ➔ 4-cifret fremviserkode: 7492."
            }
        ],
        en: [
            {
                id: "m6_t1",
                title: "Step 1: The Darkroom (Thormod & Eisfeldt)",
                hint1: "Thormod checks the canister stock (Agfa Isopan ISS — panchromatic 16mm), while Eisfeldt reads the safelight and bath chart on the Agfa wall board.",
                hint2: "Panchromatic film fogs under red or amber light (pick Dark Green lamp). Bath order: 1) Developer (Tray II) ➔ 2) Stop bath (Tray IV) ➔ 3) Fixer (Tray I). Never use the bleach/reducer (Tray III).",
                solution: "Thormod picks Dark Green lamp + Tray II ➔ Tray IV ➔ Tray I ➔ Leader code for Eisfeldt: AGFA 28."
            },
            {
                id: "m6_t2",
                title: "Step 2: Film Strips & Projector",
                hint1: "Both players inspect the 4 16mm film strips with sprocket holes and timeline clues: Winter 44/45, April 8, May 3, and post-liberation.",
                hint2: "1) Frost & forest manhole (Spool #7 — Winter 44/45) ➔ 2) Night van by brick wing (Spool #4 — April 8) ➔ 3) Grey paper & 3-man squad in Vejle (Spool #9 — May 3) ➔ 4) Open resistance car & Copenhagen (Spool #2 — Post-liberation).",
                solution: "Order: Spool #7 ➔ Spool #4 ➔ Spool #9 ➔ Spool #2 ➔ 4-digit projector code: 7492."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1: Mørkegrøn pære + Kar II ➔ Kar IV ➔ Kar I ➔ AGFA 28.",
            "Trin 2: Spole #7 ➔ Spole #4 ➔ Spole #9 ➔ Spole #2 ➔ 7492."
        ],
        en: [
            "Step 1: Dark Green lamp + Tray II ➔ Tray IV ➔ Tray I ➔ AGFA 28.",
            "Step 2: Spool #7 ➔ Spool #4 ➔ Spool #9 ➔ Spool #2 ➔ 7492."
        ]
    },

    canisterLabel: {
        da: "AGFA ISOPAN ISS • 16mm Pankromatisk råfilm (2.800 m)",
        en: "AGFA ISOPAN ISS • 16mm Panchromatic stock (2,800 m)"
    },

    // Eisfeldt kan også tænde/slukke sikkerhedslampen i mørkekammeret sammen med Thormod!
    lamps: [
        { id: "amber", label: { da: "🟡 Gul-orange (Papir)", en: "🟡 Amber (Paper)" } },
        { id: "red",   label: { da: "🔴 Rubinrød (Orto)", en: "🔴 Ruby Red (Ortho)" } },
        { id: "green", label: { da: "🟢 Mørkegrøn (Pankro)", en: "🟢 Dark Green (Pan)" } }
    ],
    correctLamp: "green",

    trays: [
        {
            id: "tray_1",
            codeShort: "I",
            name: { da: "Natriumthiosulfat", en: "Sodium Thiosulfate" },
            roleHint: { da: "Fiksérbad (»Hypo«)", en: "Fixer bath ('Hypo')" }
        },
        {
            id: "tray_2",
            codeShort: "II",
            name: { da: "Metol-Hydroquinon", en: "Metol-Hydroquinone" },
            roleHint: { da: "Fremkalder (18°C)", en: "Developer (18°C)" }
        },
        {
            id: "tray_3",
            codeShort: "III",
            name: { da: "Kaliumferricyanid", en: "Potassium Ferricyanide" },
            roleHint: { da: "Blegebad (sletter sølv)", en: "Bleach (strips silver)" }
        },
        {
            id: "tray_4",
            codeShort: "IV",
            name: { da: "2% Eddikesyre", en: "2% Acetic Acid" },
            roleHint: { da: "Stopbad", en: "Stop bath" }
        }
    ],
    correctTraySequence: ["tray_2", "tray_4", "tray_1"],

    // Visuel Agfa mørkekammer-tavle hos Eisfeldt (kortfattet og scanningsvenlig)
    agfaWallChart: [
        {
            badge: "LYS",
            title: { da: "Pankromatisk film (Isopan)", en: "Panchromatic film (Isopan)" },
            rule: { da: "Sløres af rød & gul ➔ Kun MØRKEGRØN", en: "Fogged by red & amber ➔ DARK GREEN only" }
        },
        {
            badge: "BAD 1–3",
            title: { da: "Fremkalder ➔ Stop ➔ Fiksér", en: "Develop ➔ Stop ➔ Fix" },
            rule: { da: "1. Metol-Hydroquinon • 2. Eddikesyre • 3. Hypo", en: "1. Metol-Hydroquinone • 2. Acetic Acid • 3. Hypo" }
        },
        {
            badge: "FARE",
            title: { da: "Kaliumferricyanid (Kar III)", en: "Potassium Ferricyanide (Tray III)" },
            rule: { da: "Ætser billedet væk – må ALDRIG bruges her!", en: "Dissolves image — NEVER use on raw reels!" }
        }
    ],

    leaderUnlockCode: "AGFA 28",
    validLeaderCodes: ["AGFA 28", "AGFA28", "AGFA-28"],

    // 4 reelle 16mm-filmstumper (med valgfri JPEG-filnavn + indbygget SVG-filmstump som altid virker)
    strips: [
        {
            id: "spool_9",
            digit: "9",
            jpgFile: "film-spool-9.jpg",
            actTag: { da: "Vejle gade • Gråt papir", en: "Vejle street • Grey paper" },
            label: { da: "Stump #9", en: "Strip #9" },
            caption: {
                da: "Flosset gråt papir i kanten; 3 unge mænd afvæbner en enlig tysk soldat i Vejle.",
                en: "Frayed grey paper on edge; 3 young men disarm a lone German soldier in Vejle."
            },
            sceneKind: "may3_street"
        },
        {
            id: "spool_2",
            digit: "2",
            jpgFile: "film-spool-2.jpg",
            actTag: { da: "Åben bil • Grænse & Kbh.", en: "Open car • Border & Cph." },
            label: { da: "Stump #2", en: "Strip #2" },
            caption: {
                da: "Filmet frit fra en åben modstandsbil ved grænsebommene og i København.",
                en: "Filmed openly from an open resistance car at the border and in Copenhagen."
            },
            sceneKind: "liberation_car"
        },
        {
            id: "spool_7",
            digit: "7",
            jpgFile: "film-spool-7.jpg",
            actTag: { da: "Rimfrost • Skovdæksel", en: "Frost • Woods manhole" },
            label: { da: "Stump #7", en: "Strip #7" },
            caption: {
                da: "Vinterfrost i Nørreskoven; sække hejses op af et betondæksel mellem nøgne træer.",
                en: "Winter frost in Nørreskoven; sacks hoisted from a concrete manhole among bare trees."
            },
            sceneKind: "winter_woods"
        },
        {
            id: "spool_4",
            digit: "4",
            jpgFile: "film-spool-4.jpg",
            actTag: { da: "Nattevogn • Vinkelhus", en: "Night van • Brick wing" },
            label: { da: "Stump #4", en: "Strip #4" },
            caption: {
                da: "Natteoptagelse ved bagdøren til et lavt vinkelhus; lange kasser bæres ud af vogn.",
                en: "Night shot by a low L-shaped brick building; long crates unloaded from a van."
            },
            sceneKind: "april8_van"
        }
    ],

    // Kompakt tidslinje-oversigt (4 epoker, korte etiketter)
    timelineActs: [
        { act: "1", era: { da: "Vinter 44/45", en: "Winter 44/45" }, cue: { da: "Frost & skovbrønd", en: "Frost & woods pipe" } },
        { act: "2", era: { da: "8. april", en: "April 8" }, cue: { da: "Nattevogn & vinkelhus", en: "Night van & brick wing" } },
        { act: "3", era: { da: "3. maj", en: "May 3" }, cue: { da: "Gråt papir & 3 mænd", en: "Grey paper & 3 men" } },
        { act: "4", era: { da: "Efter 5. maj", en: "Post-May 5" }, cue: { da: "Åben bil & befrielse", en: "Open car & liberation" } }
    ],

    correctFilmOrder: ["spool_7", "spool_4", "spool_9", "spool_2"],
    expectedProjectorCode: "7492",

    heroes: [
        {
            name: "Svend Aage Thomsen",
            roleTag: { da: "Forstander & fotograf", en: "Principal & Filmmaker" },
            avatar: "./images/avatar-thomsen.jpg",
            initials: "ST",
            bio: {
                da: "Skolens grundlægger og forstander. Samlede de 9 betjente under jorden, byggede gemmerummet under Ross' seng og optog 2.800 m film med »Flæskestegen« og revolveren i lommen.",
                en: "Principal and founder. United the 9 underground officers, built the cache beneath Ross's bed, and shot 2,800 m with 'Flæskestegen' and a revolver in his pocket."
            }
        },
        {
            name: "Thormod Petersen",
            roleTag: { da: "Vinterholdet • 2. kompagni", en: "Winter Term • 2nd Company" },
            avatar: "./images/avatar-thormod.jpg",
            initials: "TP",
            bio: {
                da: "Elev på Vinterholdet 1944–45 og senere praktisk medarbejder på DJI. Nedskrev hele øjenvidneberetningen i Årsskriftet oktober 1945.",
                en: "Winter Term student 1944–45 and later staff member at DJI. Wrote the primary eyewitness account in the October 1945 Yearbook."
            }
        },
        {
            name: "Willy Eisfeldt",
            roleTag: { da: "Overbetjent • 5. kompagni", en: "Inspector • 5th Company" },
            avatar: "./images/avatar-eisfelt.jpg",
            initials: "WE",
            bio: {
                da: "Overbetjent under jorden. Ledede politiets efterretningsarbejde og stod i spidsen for det legendariske »håndboldkursus« på Jomsborg.",
                en: "Underground Police Inspector. Led police intelligence and organized the legendary undercover 'handball course' at Jomsborg."
            }
        },
        {
            name: "Holger Dencker",
            roleTag: { da: "Kornet • Kompagnichef", en: "Cornet • Company Commander" },
            avatar: "./images/avatar-dencker.jpg",
            initials: "HD",
            bio: {
                da: "Chef for 2. kompagni. Instruerede »Radiserne« i sprængstof og reddede Jomsborg med koldblodigt tysk under razziaen den 3. maj.",
                en: "Commander of 2nd Company. Trained 'The Radishes' in explosives and saved Jomsborg with cool German during the May 3 raid."
            }
        },
        {
            name: "Hans Peter Jensen (»Ole Lind«)",
            roleTag: { da: "Journalist & sabotør", en: "Journalist & Saboteur" },
            avatar: "./images/avatar-olelind.jpg",
            initials: "OL",
            bio: {
                da: "Eftersøgt journalist fra Sønderjylland. Optaget på holdbilledet under dæknavnet Ole Lind og sekretær for Bylederen i Vejle.",
                en: "Wanted journalist from Southern Jutland. Appears on the class photo as Ole Lind and served as secretary to Vejle's City Leader."
            }
        },
        {
            name: "Eigil Aasberg",
            roleTag: { da: "Elev & modstandsmand", en: "Student & Resistance Fighter" },
            avatar: "./images/avatar-aasberg.jpg",
            initials: "EA",
            bio: {
                da: "Ung gymnast og aktiv modstandselev på Vinterholdet, hvis åbne danske dagbog overlevede tyskernes razzia midt på bordet i Jomsborg.",
                en: "Young gymnast and active resistance student whose open Danish diary survived the German raid right on the Jomsborg table."
            }
        },
        {
            name: "Jens Ross Sørensen",
            roleTag: { da: "Højskolelærer på Jomsborg", en: "Folk High School Teacher" },
            avatar: "./images/avatar-ross.jpg",
            initials: "RS",
            bio: {
                da: "Skolens afholdte lærer på Jomsborg, der gennem hele vinteren sov helt uvidende oven på modstandsbevægelsens sprængstofdepot under gulvet.",
                en: "Beloved teacher at Jomsborg who slept completely unaware all winter right above the resistance's underfloor explosives cache."
            }
        }
    ]
};
