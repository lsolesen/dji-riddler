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
        da: "I foråret 1945 fik Svend Aage Thomsen til opgave af modstandsbevægelsen i Vejle at filme begivenhederne før og efter kapitulationen. Med revolveren klar i lommen og 16mm-kameraet pakket ind i gråt papir med hul til linsen – døbt »Flæskestegen« – optog han i alt 2.800 meter film! Fremkald rullerne og klip den 2-timers film til fordel for Frihedsfonden.",
        en: "In spring 1945, Vejle's resistance tasked Principal Svend Aage Thomsen with filming events before and after capitulation. With a revolver ready in his pocket and his 16mm camera wrapped in grey butcher paper — nicknamed 'Flæskestegen' — he shot 2,800 meters of film! Develop the reels and splice the 2-hour film for the Freedom Fund."
    },
    hints: {
        da: [
            "Trin 1 (Kemibadet): Thormod ser væsketemperatur 18°C, 2.800 meter Agfa-film og genbrugt fremkaldervæske (2. hold). På Eisfeldts tabel giver 18°C grundtiden 13 sek + 2 sek for over 2.500 m film + 3 sek for genbrugt fremkalder = 18 sekunder!",
            "Trin 2 (Klippebordet): Se på detaljerne i optagelserne i forhold til Thormods beretning: 1) Rulle C (Tørre rør i vinter-bøgeskov uden blade = Vinteren 44/45) -> 2) Rulle D (Ambulance i mørke ved Jomsborg = 8. april) -> 3) Rulle A (Grupper af 3 mand i forårsgader med gråpapir-kant i billedet = Dagene lige før kapitulationen / 3. maj) -> 4) Rulle B (Åben bil mod grænsen og København = Efter kapitulationen 5. maj). Rækkefølge: C - D - A - B (CDAB)!"
        ],
        en: [
            "Step 1 (Developer): Thormod reads 18°C bath temperature, 2,800m film, and 2nd-use developer solution. On Eisfeldt's chart: 18°C = 13s base + 2s (>2,500m) + 3s (2nd-use solution) = 18 seconds!",
            "Step 2 (Splicing): Match subtle visual clues to the timeline: 1) Reel C (Leafless winter woods & concrete pipes = Winter 44/45) -> 2) Reel D (Night ambulance behind Jomsborg = April 8) -> 3) Reel A (3-man patrols & grey paper edge around lens in Vejle = Pre-capitulation / May 3) -> 4) Reel B (Open resistance car at the border & Copenhagen = Post-capitulation May 5+). Order: C - D - A - B (CDAB)!"
        ]
    },
    // FASE 1: 3-faktor kemiberegning (Temperatur + Filmlængde + Væskens mætning) = 13 + 2 + 3 = 18 sek!
    darkroomReadings: {
        tempCelsius: 18,
        totalMeters: 2800,
        solutionState: { da: "2. bad (genbrugt Agfa Rodinal)", en: "2nd batch (re-used Agfa Rodinal)" },
        runtimeNote: {
            da: "Mørkekammer-måling: 2.800 m råfilm • Kar-temperatur: 18°C • Væske: Genbrugt Rodinal (2. bad).",
            en: "Darkroom reading: 2,800m raw film • Bath temp: 18°C • Solution: Re-used Rodinal (2nd batch)."
        }
    },
    requiredBathSeconds: 18,
    chemTable: [
        { temp: "16°C", baseSec: "16 sek", lengthAdd: "+2 sek (> 2.500 m)", reuseAdd: "+3 sek (2. bad)" },
        { temp: "18°C", baseSec: "13 sek", lengthAdd: "+2 sek (> 2.500 m)", reuseAdd: "+3 sek (2. bad)" },
        { temp: "20°C", baseSec: "10 sek", lengthAdd: "+1 sek (> 2.500 m)", reuseAdd: "+2 sek (2. bad)" }
    ],
    chemNote: {
        da: "Frisk væske (1. bad) og ruller under 2.500 m udløser intet tillæg.",
        en: "Fresh solution (1st batch) and reels under 2,500m add 0 seconds."
    },

    // FASE 2: Subtile visuelle optagelser baseret 100% på Thormod Petersens egne detaljer om filmen!
    strips: [
        {
            id: "strip_a",
            code: "A",
            label: { da: "Rulle A", en: "Reel A" },
            visual: {
                da: "Yderst i billedrammen anes flosset gråt indpakningspapir: Tre unge mænd følges tæt gennem Vejles gader i dagslys og vriste diskret et hylster fra en enlig tysk soldat.",
                en: "Frayed grey wrapping paper edges the frame: Three young men walk Vejle's streets in daylight, discreetly disarming a lone German soldier."
            }
        },
        {
            id: "strip_b",
            code: "B",
            label: { da: "Rulle B", en: "Reel B" },
            visual: {
                da: "Filmet frit uden skjul fra forsædet af en åben personbil med frihedskæmper-vimpel: Grænsebommene i Sønderjylland og jublende gader i København.",
                en: "Filmed openly from the front seat of a car flying a resistance pennant: The Southern Jutland border crossing and cheering crowds in Copenhagen."
            }
        },
        {
            id: "strip_c",
            code: "C",
            label: { da: "Rulle C", en: "Reel C" },
            visual: {
                da: "Nøgne vintertræer og rimfrost i skovbunden: Et tungt betondæksel skubbes til side, og sække hejses op med reb mellem stammerne.",
                en: "Bare winter trees and frost on the forest floor: A heavy concrete manhole cover slides aside as sacks are hoisted up by rope."
            }
        },
        {
            id: "strip_d",
            code: "D",
            label: { da: "Rulle D", en: "Reel D" },
            visual: {
                da: "Grynede nattebilleder ved bagdøren til et lavt vinkelhus i mursten: En lukket vogn med svagt kors på siden tømmes i løb for lange trækasser.",
                en: "Grainy night footage at the back door of a low L-shaped brick building: A van marked with a faint cross is hurriedly unloaded of long crates."
            }
        }
    ],
    logbook: [
        {
            stage: { da: "1. DEL AF FILMEN", en: "REEL PART 1" },
            title: { da: "Vinterens hemmelige skovdepoter", en: "Winter's Secret Forest Depots" },
            desc: { da: "Optagelser fra dengang Vinterholdet endnu gik på skolen og sprængstoffet lå gemt i Nørreskovens rør.", en: "Footage from the winter term while explosives were cached in Nørreskoven's dry pipes." }
        },
        {
            stage: { da: "2. DEL AF FILMEN", en: "REEL PART 2" },
            title: { da: "Redningsaktionen efter arrestationerne d. 8. april", en: "The April 8th Rescue Operation" },
            desc: { da: "Natten hvor byens truede depot i sidste øjeblik blev kørt i sikkerhed på Jomsborg.", en: "The night the endangered town cache was rushed to Jomsborg minutes ahead of the Gestapo." }
        },
        {
            stage: { da: "3. DEL AF FILMEN", en: "REEL PART 3" },
            title: { da: "De spændende dage før kapitulationen (3. maj)", en: "Tense Days Before Capitulation (May 3)" },
            desc: { da: "Thomsen går på gaden i Vejle med »Flæskestegen« i gråt papir, mens 3-mandsgrupper organiserer våben fra enlige tyskere.", en: "Thomsen walks Vejle with 'Flæskestegen' wrapped in grey paper while 3-man squads disarm lone Germans." }
        },
        {
            stage: { da: "4. DEL AF FILMEN", en: "REEL PART 4" },
            title: { da: "Modstandsbevægelsens bil efter kapitulationen", en: "The Resistance Car After Capitulation" },
            desc: { da: "Efter overgivelsen stilles en bil til Thomsens rådighed, så han filmer både ved grænsen, i København og i Vejle.", en: "Following surrender, the resistance provides Thomsen a car to film at the border, Copenhagen, and Vejle." }
        }
    ],
    correctFilmOrder: ["strip_c", "strip_d", "strip_a", "strip_b"],
    expectedReelLetters: "CDAB",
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
