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
        da: "Skolens nye kloakrør i Nørreskoven blev aldrig taget i brug pga. besættelsen og ligger tørre hen som hoveddepot! Men Gestapo har netop arresteret en kontaktmand i Vejle. Tøm de rigtige cementrør uden at krydse tyskernes poster, og åbn lydløst det hemmelige rum under lærer Jens Ross Sørensens seng.",
        en: "The school's new sewer pipes in Nørreskoven halted during the occupation, leaving them bone-dry as the main depot! With a Vejle contact just arrested by the Gestapo, empty the right concrete pipes clear of German posts and silently open the hidden cavity beneath teacher Jens Ross Sørensen's bed."
    },
    hints: {
        da: [
            "Trin 1: Kryds kompas og afstand på Thormods 6 brønddæksler med Løftings noter: Nordvest (Skovridergården = tyske lastbiler), Sydvest (Helligkildevej = tyske lastbiler), 450 m Øst (tysk ammunitionsdepot) og 110 m Nord (moselavning med indsivende vand) må undgås! Kun Dæksel II (90 m Nordøst) og Dæksel V (140 m Sydøst) duer.",
            "Trin 2: Starttilstanden under sengen er [A: Åben, B: Låst, C: Låst, D: Låst]. Tryk først på Rigle D (skifter A, C og D -> så C og D bliver Åbne, mens A låses), og tryk derefter på Rigle A (skifter A og B -> så alle 4 står på ÅBEN på kun 2 klik)!"
        ],
        en: [
            "Step 1: Cross-check compass & distance on Thormod's 6 manholes with Løfting's notes: Avoid NW (Skovridergården trucks), SW (Helligkildevej trucks), 450m East (German ammo dump), and 110m North (flooded marsh hollow)! Only Manhole II (90m NE) and Manhole V (140m SE) are dry and clear.",
            "Step 2: Starting state is [A: Open, B: Locked, C: Locked, D: Locked]. Press Latch D (flips A, C, D) and then Latch A (flips A, B) — all four open silently in 2 clicks!"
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
            place: { da: "Aftalen med forstander Thomsen", en: "Agreement with Principal Thomsen" },
            note: {
                da: "»Hold jer til de to højtliggende, tørre rør tæt ved selve skolen (under 150 meter i den østlige halvdel).«",
                en: "'Stick strictly to the two elevated, dry pipes close to the school itself (within 150 meters in the eastern half).'"
            }
        }
    ],
    initialLatches: [true, false, false, false],
    maxSilentClicks: 3,
    latches: [
        { id: 0, code: "A", name: { da: "Rigle A (Nord-gavl)", en: "Latch A (North End)" }, toggles: [0, 1] },
        { id: 1, code: "B", name: { da: "Rigle B (Midte-Venstre)", en: "Latch B (Center-Left)" }, toggles: [1, 2, 3] },
        { id: 2, code: "C", name: { da: "Rigle C (Midte-Højre)", en: "Latch C (Center-Right)" }, toggles: [0, 1, 2] },
        { id: 3, code: "D", name: { da: "Rigle D (Syd-gavl)", en: "Latch D (South End)" }, toggles: [0, 2, 3] }
    ],
    blueprintRules: [
        { latch: "RIGLE A", effect: { da: "Trækstang skifter tilstand på A og B.", en: "Tie-rod flips states of A and B." } },
        { latch: "RIGLE B", effect: { da: "Tværfjeder skifter tilstand på B, C og D.", en: "Cross-spring flips B, C, and D." } },
        { latch: "RIGLE C", effect: { da: "Vinkelarm skifter tilstand på A, B og C.", en: "Angle-lever flips A, B, and C." } },
        { latch: "RIGLE D", effect: { da: "Bundstang skifter tilstand på A, C og D.", en: "Base-rod flips A, C, and D." } }
    ],
    validPasscodes: ["NØRREMARKSGÅRDEN", "NOERREMARKSGAARDEN", "NORREMARKSGARDEN", "NØRREMARK"],
    revealedDepotWord: {
        da: "NØRREMARKSGÅRDEN",
        en: "NØRREMARKSGÅRDEN"
    }
};
