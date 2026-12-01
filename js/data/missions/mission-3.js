// js/data/missions/mission-3.js

export const mission3Data = {
    id: 3,
    banner: "./images/mission-3.jpg",
    title: {
        da: "M3: De tørre rør & Ross Sørensens seng",
        en: "M3: The Dry Pipes & Ross Sørensen's Bed"
    },
    period: {
        da: "April 1945 – Nørreskoven & Jomsborg",
        en: "April 1945 – Nørreskoven & Jomsborg"
    },
    desc: {
        da: "Skolens nye kloakrør i Nørreskoven blev aldrig taget i brug pga. besættelsen og ligger tørre hen som hoveddepot! Men Gestapo har netop arresteret en kontaktmand i Vejle. Eisfeldts folk i skoven skal tømme de rigtige rør i mørket ud fra Thormods lokalkendskab, hvorefter Thormod lydløst åbner det hemmelige rum under lærer Jens Ross Sørensens seng.",
        en: "The school's new sewer pipes in Nørreskoven halted during the occupation, leaving them bone-dry as the main depot! With a Vejle contact just arrested by the Gestapo, Eisfeldt's men must empty the right pipes in the dark using Thormod's local terrain notes, before Thormod silently opens the hidden cavity beneath teacher Jens Ross Sørensen's bed."
    },
    helpSections: {
        da: [
            {
                id: "m3_t1",
                title: "Trin 1: Kloakrørene i Nørreskoven",
                hint1: "Krydstjek Eisfeldts 6 brønddæksler (afstand og verdenshjørne) mod Thormods lokalkendskab om tyske poster og våde lavninger i skoven.",
                hint2: "Udeluk Nordvest (Skovridergården), Sydvest (Helligkildevej), 450 m Øst (tysk ammunitionsdepot) og 110 m Nord (oversvømmet mosehul) – tilbage står kun de to tørre og sikre rør.",
                solution: "Vælg Brønddæksel II (90 m Nordøst) og Brønddæksel V (180 m Sydøst) hos Eisfeldt ➔ Kassestempel til Thormod: STEN MK II."
            },
            {
                id: "m3_t2",
                title: "Trin 2: Rummet under Ross Sørensens seng",
                hint1: "Thormod ser startstatus [A: Låst, B: Låst, C: Låst, D: Åben], mens Eisfeldt ser hvilke andre rigler der skifter med, når man trykker på én rigle. Alle 4 skal ende som ÅBEN på højst 3 klik.",
                hint2: "Rigle C skifter automatisk med, når man påvirker nabofjedrene – find den kombination af tre forskellige rigler, der vender A, B og C til Åben og lader D ende Åben igen.",
                solution: "Tryk på Rigle A, Rigle B og Rigle D hos Thormod (3 klik) ➔ Gårdnavn til Eisfeldt: NØRREMARKSGÅRDEN."
            }
        ],
        en: [
            {
                id: "m3_t1",
                title: "Step 1: Sewer Pipes in Nørreskoven",
                hint1: "Cross-check Eisfeldt's 6 manholes (distance and bearing) against Thormod's terrain and German patrol notes.",
                hint2: "Exclude Northwest, Southwest, 450 m East (German ammo dump), and 110 m North (flooded marsh) — leaving the two dry, safe pipes.",
                solution: "Select Manhole II (90 m NE) and Manhole V (180 m SE) on Eisfeldt's screen ➔ Crate stamp for Thormod: STEN MK II."
            },
            {
                id: "m3_t2",
                title: "Step 2: Beneath Ross Sørensen's Bed",
                hint1: "Thormod sees [A: Locked, B: Locked, C: Locked, D: Open], while Eisfeldt holds the spring coupling diagram. All 4 latches must end OPEN within 3 clicks.",
                hint2: "Latch C flips via its linked springs — pick the three latches that leave A, B, C, and D all Open after 3 silent clicks.",
                solution: "Click Latch A, Latch B, and Latch D on Thormod's screen ➔ Farm name for Eisfeldt: NØRREMARKSGÅRDEN."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1 (Nørreskoven): Eisfeldt står ved de 6 brønddæksler med kompas og afstand; Thormod har skovkortets noter om tyskernes vognpark og terræn. Undgå Nordvest (Skovridergården), Sydvest (Helligkildevej), 450 m Øst (ammunitionsdepot) og 110 m Nord (oversvømmet moselavning). Vælg Dæksel II og Dæksel V hos Eisfeldt -> kassekoden STEN MK II kommer til syne til Thormod!",
            "Trin 2 (Ross' seng): Når Thormod har indtastet STEN MK II, ser han riglerne [A: Låst, B: Låst, C: Låst, D: Åben], mens Eisfeldt har fjederskitsen. Tryk Rigle A, Rigle B og Rigle D på 3 lydløse klik -> gårdnavnet NØRREMARKSGÅRDEN låser Eisfeldts depotlog op!"
        ],
        en: [
            "Step 1 (Nørreskoven): Eisfeldt stands at the 6 manholes with compass & distance; Thormod holds the local patrol & terrain notes. Avoid NW, SW, 450m East, and 110m North (flooded marsh). Select Manhole II and Manhole V on Eisfeldt's screen -> crate stamp STEN MK II unlocks Thormod's step 2!",
            "Step 2 (Ross's bed): Once Thormod enters STEN MK II, he sees [A: Locked, B: Locked, C: Locked, D: Open] while Eisfeldt holds the spring blueprint. Press Latch A, Latch B, and Latch D in 3 silent clicks -> farm name NØRREMARKSGÅRDEN completes Eisfeldt's log!"
        ]
    },
    pipes: [
        {
            id: "p1",
            label: { da: "Brønddæksel I", en: "Manhole I" },
            location: { da: "220 m Nordvest – op mod skovfogedens vejkryds", en: "220 m Northwest — toward the forester's crossroads" }
        },
        {
            id: "p2",
            label: { da: "Brønddæksel II", en: "Manhole II" },
            location: { da: "90 m Nordøst – højtliggende bøgeskrænt bag skolen", en: "90 m Northeast — high beech ridge behind the school" }
        },
        {
            id: "p3",
            label: { da: "Brønddæksel III", en: "Manhole III" },
            location: { da: "180 m Sydvest – nede langs den brede skovvej", en: "180 m Southwest — down along the wide forest road" }
        },
        {
            id: "p4",
            label: { da: "Brønddæksel IV", en: "Manhole IV" },
            location: { da: "110 m Nord – dyb moselavning ved bækudløbet", en: "110 m North — low marsh hollow by the creek outlet" }
        },
        {
            id: "p5",
            label: { da: "Brønddæksel V", en: "Manhole V" },
            location: { da: "140 m Sydøst – tør grusryg på stien mod avlsgården", en: "140 m Southeast — dry gravel ridge on the farm trail" }
        },
        {
            id: "p6",
            label: { da: "Brønddæksel VI", en: "Manhole VI" },
            location: { da: "450 m Øst – lysningen dybt inde i yderskoven", en: "450 m East — clearing deep in the outer woods" }
        }
    ],
    correctPipes: ["p2", "p5"],
    crateStampReveal: "STEN MK II",
    validCrateStamps: ["STEN MK II", "STEN MKII", "STEN"],
    loftingNotes: [
        {
            place: { da: "Værnemagtens vognpark", en: "Wehrmacht Motor Pool" },
            note: {
                da: "»Tyskerne har deres lastvogne holdende både oppe ved Skovridergården (nordvest for skolen) og langs hele Helligkildevejen (den brede skovvej mod sydvest).«",
                en: "'The Germans park military trucks both up by Skovridergården (northwest of the school) and all along Helligkildevej (the wide road to the southwest).'"
            }
        },
        {
            place: { da: "Spærrezone & Vandstand", en: "Restricted Zone & Seepage" },
            note: {
                da: "»Over 400 meter mod øst har regulære tyske tropper indrettet et skarpt bevogtet ammunitionsdepot. Røret i moselavningen mod nord er desuden oversvømmet af bæk-vand efter tøbruddet.«",
                en: "'Beyond 400m east, regular German troops guard an ammunition dump. Furthermore, the pipe in the northern marsh hollow is flooded with creek water.'"
            }
        },
        {
            place: { da: "Skolens tørre strækning", en: "The School's Dry Ridge" },
            note: {
                da: "»Kun de højtliggende, tørre rør tæt ved selve skolen (under 150 meter i den østlige halvdel) ligger helt fri af både vand og tyske patruljer.«",
                en: "'Only the elevated, dry pipes close to the school itself (within 150 meters in the eastern half) remain completely clear of both water and German patrols.'"
            }
        }
    ],
    initialLatches: [false, false, false, true],
    maxSilentClicks: 3,
    latches: [
        { id: 0, code: "A", name: { da: "Rigle A (Nord-gavl)", en: "Latch A (North End)" }, toggles: [0, 1] },
        { id: 1, code: "B", name: { da: "Rigle B (Midte-Venstre)", en: "Latch B (Center-Left)" }, toggles: [1, 2, 3] },
        { id: 2, code: "C", name: { da: "Rigle C (Midte-Højre)", en: "Latch C (Center-Right)" }, toggles: [0, 2] },
        { id: 3, code: "D", name: { da: "Rigle D (Syd-gavl)", en: "Latch D (South End)" }, toggles: [1, 3] }
    ],
    blueprintRules: [
        { latch: "RIGLE A", effect: { da: "Trækstang skifter tilstand på A og B.", en: "Tie-rod flips states of A and B." } },
        { latch: "RIGLE B", effect: { da: "Tværfjeder skifter tilstand på B, C og D.", en: "Cross-spring flips B, C, and D." } },
        { latch: "RIGLE C", effect: { da: "Langsgående arm skifter tilstand på A og C.", en: "Longitudinal arm flips A and C." } },
        { latch: "RIGLE D", effect: { da: "Bundstang skifter tilstand på B og D.", en: "Base-rod flips B and D." } }
    ],
    validPasscodes: ["NØRREMARKSGÅRDEN", "NOERREMARKSGAARDEN", "NORREMARKSGARDEN", "NØRREMARK"],
    revealedDepotWord: {
        da: "NØRREMARKSGÅRDEN",
        en: "NØRREMARKSGÅRDEN"
    }
};
