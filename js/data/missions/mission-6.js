// js/data/missions/mission-6.js

export const mission6Data = {
    id: 6,
    banner: "./images/mission-6.jpg",
    title: {
        da: "M6: »Flæskestegen« – 2.800 meter historie",
        en: "M6: 'Roast Pork' – 2,800 Meters of History"
    },
    period: {
        da: "Maj 1945 – Mørkekammeret & Frihedsfonden",
        en: "May 1945 – The Darkroom & The Freedom Fund"
    },
    desc: {
        da: "I foråret 1945 fik Svend Aage Thomsen til opgave af modstandsbevægelsen i Vejle at filme begivenhederne før og efter kapitulationen. Med revolveren klar i lommen og 16mm-kameraet pakket ind i gråt papir med hul til linsen – døbt »Flæskestegen« – optog han i alt 2.800 meter film! Fremkald rullerne i mørkekammeret og klip den 2-timers film til fordel for Frihedsfonden.",
        en: "In spring 1945, Vejle's resistance tasked Principal Svend Aage Thomsen with filming events before and after capitulation. With a revolver ready in his pocket and his 16mm camera wrapped in grey butcher paper — nicknamed 'Flæskestegen' — he shot 2,800 meters of film! Develop the reels in the darkroom and splice the 2-hour film for the Freedom Fund."
    },
    helpSections: {
        da: [
            {
                id: "m6_t1",
                title: "Trin 1: Mørkekammeret",
                hint1: "Tjek filmtypen på Thormods spole (Agfa Isopan ISS – pankromatisk 16mm) mod Eisfeldts lys- og kemikalieforskrifter. Ét af de fire kar er blegebad og må slet ikke bruges!",
                hint2: "Pankromatisk film tåler kun mørkegrønt sikkerhedslys. Rækkefølgen i badene er: Fremkalder (Metol-Hydroquinon) ➔ Stopbad (Eddikesyre) ➔ Fiksérbad (Natriumthiosulfat).",
                solution: "Vælg Mørkegrøn pære + Kar II ➔ Kar IV ➔ Kar I hos Thormod ➔ Arkivkode til Eisfeldt: AGFA 28."
            },
            {
                id: "m6_t2",
                title: "Trin 2: Klippebordet & Fremviseren",
                hint1: "Når Eisfeldt har åbnet klippebordet med AGFA 28, skal de 4 filmspoler sættes i kronologisk rækkefølge ud fra Thormods drejebog fra vinteren 1944/45 til dagene efter befrielsen.",
                hint2: "1) Rimfrost & kloakdæksel i skoven (vinter) ➔ 2) Nattevognen bag vinkelhuset (8. april) ➔ 3) Gråt indpakningspapir i billedkanten i Vejle (3. maj) ➔ 4) Åben modstandsbil ved grænsen/København (efter 5. maj).",
                solution: "Klipperækkefølge hos Eisfeldt: Spole 7 ➔ Spole 4 ➔ Spole 9 ➔ Spole 2 ➔ 4-cifret spolekode til Thormods fremviser: 7492."
            }
        ],
        en: [
            {
                id: "m6_t1",
                title: "Step 1: The Darkroom",
                hint1: "Check Thormod's film stock (Agfa Isopan ISS — panchromatic 16mm) against Eisfeldt's safelight and chemical rules. One of the four trays is a reducer/bleach that erases the image!",
                hint2: "Panchromatic film requires dark green light. Bath sequence: Developer (Metol-Hydroquinone) ➔ Stop bath (Acetic acid) ➔ Fixer (Sodium thiosulfate).",
                solution: "Select Dark Green bulb + Tray II ➔ Tray IV ➔ Tray I on Thormod's screen ➔ Leader code for Eisfeldt: AGFA 28."
            },
            {
                id: "m6_t2",
                title: "Step 2: Splicing Bench & Projector",
                hint1: "Unlock Eisfeldt's splicing bench with AGFA 28, then arrange the 4 spools chronologically using Thormod's storyboard from winter 1944/45 to post-liberation.",
                hint2: "1) Frost & forest manhole (winter) ➔ 2) Night van behind brick wing (April 8) ➔ 3) Grey butcher-paper edge in Vejle (May 3) ➔ 4) Open resistance car at border/Copenhagen (after May 5).",
                solution: "Splice order: Spool 7 ➔ Spool 4 ➔ Spool 9 ➔ Spool 2 ➔ 4-digit projector code for Thormod: 7492."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1 (Mørkekammeret): Thormod ser på filmspolen, at det er »Agfa Isopan ISS (Pankromatisk 16mm)«. Ifølge Eisfeldts mørkekammer-instruks sløres pankromatisk film af både rødt og gult lys – vælg MØRKEGRØN pære! Dyp derefter filmen i de 3 rigtige bade (undgå Kaliumferricyanid / Blegebad, som sletter billedet!): 1) Kar II (Metol-Hydroquinon) -> 2) Kar IV (Eddikesyre-stopbad) -> 3) Kar I (Natriumthiosulfat-fiksér). Startstrimlen afslører arkivkoden AGFA 28 til Eisfeldt!",
            "Trin 2 (Klippebordet): Når Eisfeldt åbner klippebordet med AGFA 28, klipper han spolerne i kronologisk orden: 1) Spole 7 (Rimfrost & skovdæksel = Vinter 44/45) -> 2) Spole 4 (Nattevogn ved vinkelhuset = 8. april) -> 3) Spole 9 (Gråt papir i billedkanten & 3-mandsgruppe i Vejle = 3. maj) -> 4) Spole 2 (Åben modstandsbil ved grænsen & København = Efter kapitulationen). Spolekoden 7492 starter Thormods fremviser!"
        ],
        en: [
            "Step 1 (Darkroom): Thormod's canister reads 'Agfa Isopan ISS (Panchromatic 16mm)'. Eisfeldt's manual states panchromatic film fogs under red or amber light — select DARK GREEN bulb! Dip the film into the 3 proper baths (avoid Potassium Ferricyanide reducer, which erases the image!): 1) Tray II (Metol-Hydroquinone) -> 2) Tray IV (Acetic Acid stop bath) -> 3) Tray I (Sodium Thiosulfate fixer). Reveals leader code AGFA 28 for Eisfeldt!",
            "Step 2 (Splicing): Unlock the bench with AGFA 28, then splice chronologically: 1) Spool 7 (Frost & manhole = Winter 44/45) -> 2) Spool 4 (Night van behind brick building = April 8) -> 3) Spool 9 (Grey paper edge & 3-man squad in Vejle = May 3) -> 4) Spool 2 (Open car at border & Copenhagen = Post-capitulation). Spool code 7492 starts Thormod's projector!"
        ]
    },
    // FASE 1: Fysisk mørkekammer-proces (Sikkerhedslys + 4 kemikaliekar, nul regnearks-tabeller!)
    canisterLabel: {
        da: "RÅFILM PÅ BORDET: 2.800 m »Agfa Isopan ISS« • Pankromatisk 16mm negativfilm.",
        en: "RAW FILM ON BENCH: 2,800m 'Agfa Isopan ISS' • Panchromatic 16mm negative stock."
    },
    lamps: [
        { id: "amber", label: { da: "🟡 Gul-orange pære", en: "🟡 Amber Lamp" } },
        { id: "red",   label: { da: "🔴 Rubinpære (Rød)", en: "🔴 Ruby Red Lamp" } },
        { id: "green", label: { da: "🟢 Mørkegrøn filterpære", en: "🟢 Dark Green Filter" } }
    ],
    correctLamp: "green",
    trays: [
        {
            id: "tray_1",
            tag: { da: "Kar I: Natriumthiosulfat", en: "Tray I: Sodium Thiosulfate" },
            desc: { da: "Klar, svagt syrlig saltvæske (»Hypo«).", en: "Clear, mildly acidic salt solution ('Hypo')." }
        },
        {
            id: "tray_2",
            tag: { da: "Kar II: Metol-Hydroquinon", en: "Tray II: Metol-Hydroquinone" },
            desc: { da: "Alkalisk fremkaldervæske ved 18°C.", en: "Alkaline developing bath at 18°C." }
        },
        {
            id: "tray_3",
            tag: { da: "Kar III: Kaliumferricyanid", en: "Tray III: Potassium Ferricyanide" },
            desc: { da: "Gulrød Farmer-væske til kraftig afblegning.", en: "Orange-red Farmer's solution for bleaching." }
        },
        {
            id: "tray_4",
            tag: { da: "Kar IV: 2% Eddikesyre", en: "Tray IV: 2% Acetic Acid" },
            desc: { da: "Stikkende syrebad der neutraliserer baser.", en: "Sharp acid bath that neutralizes alkali." }
        }
    ],
    correctTraySequence: ["tray_2", "tray_4", "tray_1"],
    darkroomManual: [
        {
            title: { da: "1. VALG AF MØRKEKAMMERLYS", en: "1. SAFELIGHT FILTER SELECTION" },
            text: {
                da: "Almindelig ortokromatisk film tåler rødt rubinlys, og fotopapir tåler gult lys – men PANKROMATISK film (»Isopan«) er følsom for rødt og sløres øjeblikkeligt! Brug udelukkende svagt MØRKEGRØNT sikkerhedslys.",
                en: "Orthochromatic film tolerates ruby red light and contact paper tolerates amber — but PANCHROMATIC stock ('Isopan') is red-sensitive and fogs instantly! Use ONLY dim DARK GREEN safelight."
            }
        },
        {
            title: { da: "2. DE 3 BADE I PRÆCIS ORDEN", en: "2. THE 3 BATHS IN EXACT SEQUENCE" },
            text: {
                da: "Dyp rullerne gennem præcis tre kar: Først den alkaliske fremkalder (Metol-Hydroquinon), dernæst øjeblikkelig standsning i Eddikesyre, og til sidst fiksering i Natriumthiosulfat (Hypo).",
                en: "Pass the reels through exactly three baths: First alkaline developer (Metol-Hydroquinone), second immediate neutralizer in Acetic Acid, and third fixing in Sodium Thiosulfate (Hypo)."
            }
        },
        {
            title: { da: "3. ADVARSEL VED NEGATIVER", en: "3. NEGATIVE HAZARD WARNING" },
            text: {
                da: "Rør ALDRIG Kaliumferricyanid (Farmers blegebad) under fremkaldelsen – det ætser sølvet væk og sletter optagelserne!",
                en: "NEVER immerse raw film in Potassium Ferricyanide (Farmer's bleach) — it dissolves the silver image completely!"
            }
        }
    ],
    leaderUnlockCode: "AGFA 28",
    validLeaderCodes: ["AGFA 28", "AGFA28", "AGFA-28"],

    // FASE 2: 4 nummererede spoler (7, 4, 9, 2) -> rækkefølgen giver den ugættelige 4-cifrede fremviserkode 7492!
    strips: [
        {
            id: "spool_9",
            digit: "9",
            label: { da: "Spole #9", en: "Spool #9" },
            visual: {
                da: "Yderst i billedrammen anes flosset gråt indpakningspapir: Tre unge mænd følges tæt gennem Vejles gader i dagslys og vrister diskret et hylster fra en enlig tysk soldat.",
                en: "Frayed grey wrapping paper edges the frame: Three young men walk Vejle's streets in daylight, discreetly disarming a lone German soldier."
            }
        },
        {
            id: "spool_2",
            digit: "2",
            label: { da: "Spole #2", en: "Spool #2" },
            visual: {
                da: "Filmet frit uden skjul fra forsædet af en åben personbil med frihedskæmper-vimpel: Grænsebommene i Sønderjylland og jublende gader i København.",
                en: "Filmed openly from the front seat of a car flying a resistance pennant: The Southern Jutland border crossing and cheering crowds in Copenhagen."
            }
        },
        {
            id: "spool_7",
            digit: "7",
            label: { da: "Spole #7", en: "Spool #7" },
            visual: {
                da: "Nøgne vintertræer og rimfrost i skovbunden: Et tungt betondæksel skubbes til side, og sække hejses op med reb mellem stammerne.",
                en: "Bare winter trees and frost on the forest floor: A heavy concrete manhole cover slides aside as sacks are hoisted up by rope."
            }
        },
        {
            id: "spool_4",
            digit: "4",
            label: { da: "Spole #4", en: "Spool #4" },
            visual: {
                da: "Grynede nattebilleder ved bagdøren til et lavt vinkelhus i mursten: En lukket vogn med svagt kors på siden tømmes i løb for lange trækasser.",
                en: "Grainy night footage at the back door of a low L-shaped brick building: A van marked with a faint cross is hurriedly unloaded of long crates."
            }
        }
    ],
    logbook: [
        {
            stage: { da: "1. AKT AF FILMEN", en: "ACT 1 OF FILM" },
            title: { da: "Vinterens hemmelige skovdepoter", en: "Winter's Secret Forest Depots" },
            desc: { da: "Optagelser fra dengang Vinterholdet endnu gik på skolen og sprængstoffet lå gemt i Nørreskovens rør.", en: "Footage from the winter term while explosives were cached in Nørreskoven's dry pipes." }
        },
        {
            stage: { da: "2. AKT AF FILMEN", en: "ACT 2 OF FILM" },
            title: { da: "Redningsaktionen efter arrestationerne d. 8. april", en: "The April 8th Rescue Operation" },
            desc: { da: "Natten hvor byens truede depot i sidste øjeblik blev kørt i sikkerhed på Jomsborg.", en: "The night the endangered town cache was rushed to Jomsborg minutes ahead of the Gestapo." }
        },
        {
            stage: { da: "3. AKT AF FILMEN", en: "ACT 3 OF FILM" },
            title: { da: "De spændende dage før kapitulationen (3. maj)", en: "Tense Days Before Capitulation (May 3)" },
            desc: { da: "Thomsen går på gaden i Vejle med »Flæskestegen« i gråt papir, mens 3-mandsgrupper organiserer våben fra enlige tyskere.", en: "Thomsen walks Vejle with 'Flæskestegen' wrapped in grey paper while 3-man squads disarm lone Germans." }
        },
        {
            stage: { da: "4. AKT AF FILMEN", en: "ACT 4 OF FILM" },
            title: { da: "Modstandsbevægelsens bil efter kapitulationen", en: "The Resistance Car After Capitulation" },
            desc: { da: "Efter overgivelsen stilles en bil til Thomsens rådighed, så han filmer både ved grænsen, i København og i Vejle.", en: "Following surrender, the resistance provides Thomsen a car to film at the border, Copenhagen, and Vejle." }
        }
    ],
    correctFilmOrder: ["spool_7", "spool_4", "spool_9", "spool_2"],
    expectedProjectorCode: "7492",
    heroes: [
        {
            name: "Svend Aage Thomsen",
            bio: {
                da: "Skolens grundlægger og forstander. Samlede de 9 politibetjente under jorden, byggede rummet under Ross' seng og optog 2.800 meter film med »Flæskestegen« og revolveren i lommen.",
                en: "Founder and Principal. Connected the 9 underground policemen, built the secret space beneath Ross's bed, and shot 2,800m of film with 'Flæskestegen' and a revolver in his pocket."
            }
        },
        {
            name: "Thormod Petersen",
            bio: {
                da: "Elev på Vinterholdet 1944–45 (2. kompagni) og senere praktisk medarbejder på DJI. Nedskrev hele øjenvidneberetningen i Årsskriftet oktober 1945.",
                en: "Winter Term student 1944–45 (2nd Company) and later staff member at DJI. Authored the primary eyewitness account in the October 1945 Yearbook."
            }
        },
        {
            name: "Willy Eisfeldt",
            bio: {
                da: "Overbetjent under jorden. Ledede politigruppen i efterretningstjenesten (5. kompagni) og stod i spidsen for det legendariske »håndboldkursus« på Jomsborg.",
                en: "Underground Police Inspector. Led the police intelligence group (5th Company) and organized the legendary undercover 'handball course' at Jomsborg."
            }
        },
        {
            name: "Holger Dencker",
            bio: {
                da: "Kornet og chef for 2. kompagni. Ledede afteninstruktionen for »Radiserne« og reddede Jomsborg med koldblodigt tysk snak under razziaen den 3. maj.",
                en: "Cornet and Commander of 2nd Company. Led evening training for 'The Radishes' and saved Jomsborg by talking the German raiding party's ears off on May 3."
            }
        },
        {
            name: "Hans Peter Jensen (»Ole Lind«)",
            bio: {
                da: "Eftersøgt journalist og sabotør fra Sønderjylland. Optaget på holdbilledet under dæknavnet Ole Lind og sekretær for Bylederen i Vejle.",
                en: "Wanted journalist and saboteur from Southern Jutland. Appears on the class photo under the alias Ole Lind and served as secretary to Vejle's City Leader."
            }
        },
        {
            name: "Eigil Aasberg & Jens Ross Sørensen",
            bio: {
                da: "Aasberg var aktiv modstandselev (hvis danske dagbog overlevede tyskernes razzia!), og højskolelærer Ross Sørensen sov uvidende hele vinteren oven på sprængstofdepotet.",
                en: "Aasberg was an active resistance student (whose Danish diary survived the German raid!), while teacher Ross Sørensen unwittingly slept atop the explosives all winter."
            }
        }
    ]
};
