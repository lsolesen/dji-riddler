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
                solution: "Vælg Brønddæksel II (90 m Nordøst) og Brønddæksel V (140 m Sydøst) hos Eisfeldt ➔ Kassestempel til Thormod: STEN MK II."
            },
            {
                id: "m3_t2",
                title: "Trin 2: Blåtrykket & Sengeriglerne",
                hint1: "På Eisfeldts blåtryk er Tværfjederen (48 kg) startleddet (nr. 1). Kig derefter på hjørnesamlingerne på Thormods tegning af sengerammen: Hvilken stang ligger øverst og spærrer den næste?",
                hint2: "På Thormods ramme ligger C (Skrå trækstang) over A (Bundstang), og A ligger over D (Krogarm). Læg kæden 1–4 hos Eisfeldt for at udlæse snittenes bevægelser (Skub, Drej, Løft) til Thormods 4 rigler.",
                solution: "Eisfeldts kæde: 1) Tværfjeder ➔ 2) Skrå trækstang ➔ 3) Bundstang ➔ 4) Krogarm. Thormods rigler: B (Skub ind) ➔ C (Drej fri) ➔ A (Løft op) ➔ D (Skub ind) ➔ Gårdnavn: NØRREMARKSGÅRDEN."
            }
        ],
        en: [
            {
                id: "m3_t1",
                title: "Step 1: Sewer Pipes in Nørreskoven",
                hint1: "Cross-check Eisfeldt's 6 manholes (distance and bearing) against Thormod's terrain and German patrol notes.",
                hint2: "Exclude Northwest, Southwest, 450 m East (German ammo dump), and 110 m North (flooded marsh) — leaving the two dry, safe pipes.",
                solution: "Select Manhole II (90 m NE) and Manhole V (140 m SE) on Eisfeldt's screen ➔ Crate stamp for Thormod: STEN MK II."
            },
            {
                id: "m3_t2",
                title: "Step 2: Blueprint & Bed Latches",
                hint1: "On Eisfeldt's blueprint, the Cross-Spring (48 kg) is #1. Next, inspect the corner overlaps on Thormod's bed-frame drawing to see which bar lies on top of the next.",
                hint2: "On Thormod's bed frame, C (Tie-Rod) crosses over A (Base-Rod), and A crosses over D (Hook-Arm). Lock that 1–4 chain on Eisfeldt's blueprint to reveal the exact Push/Turn/Lift vectors for Thormod.",
                solution: "Eisfeldt's chain: 1) Cross-Spring ➔ 2) Tie-Rod ➔ 3) Base-Rod ➔ 4) Hook-Arm. Thormod's latches: B (Push in) ➔ C (Turn free) ➔ A (Lift up) ➔ D (Push in) ➔ Farm name: NØRREMARKSGÅRDEN."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1: Vælg Brønddæksel II og Brønddæksel V hos Eisfeldt ➔ STEN MK II.",
            "Trin 2: Eisfeldts kæde: Tværfjeder ➔ Skrå trækstang ➔ Bundstang ➔ Krogarm. Thormods rigler: B (Skub) ➔ C (Drej) ➔ A (Løft) ➔ D (Skub) ➔ NØRREMARKSGÅRDEN."
        ],
        en: [
            "Step 1: Select Manhole II and Manhole V on Eisfeldt's screen ➔ STEN MK II.",
            "Step 2: Eisfeldt's chain: Cross-Spring ➔ Tie-Rod ➔ Base-Rod ➔ Hook-Arm. Thormod's latches: B (Push) ➔ C (Turn) ➔ A (Lift) ➔ D (Push) ➔ NØRREMARKSGÅRDEN."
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

    // De 4 fysiske sengerigler hos Thormod
    bedLatches: [
        {
            id: "A",
            title: { da: "Rigle A • Hovedgavl", en: "Latch A • Headboard" },
            partLabel: { da: "Bundstang ved fodlisten", en: "Base-rod by baseboard" }
        },
        {
            id: "B",
            title: { da: "Rigle B • Vægside", en: "Latch B • Wall Side" },
            partLabel: { da: "Tværfjeder af stål", en: "Steel cross-spring" }
        },
        {
            id: "C",
            title: { da: "Rigle C • Vinduesside", en: "Latch C • Window Side" },
            partLabel: { da: "Skrå trækstang", en: "Angled tie-rod" }
        },
        {
            id: "D",
            title: { da: "Rigle D • Fodende", en: "Latch D • Footboard" },
            partLabel: { da: "Krogarm ved hængslet", en: "Hook-arm at hinge" }
        }
    ],
    latchActions: [
        { id: "push", icon: "⇢", label: { da: "Skub ind", en: "Push in" } },
        { id: "turn", icon: "↻", label: { da: "Drej fri", en: "Turn free" } },
        { id: "lift", icon: "⇡", label: { da: "Løft op", en: "Lift up" } }
    ],
    expectedLatchSteps: [
        { latchId: "B", action: "push" }, // 1. Tværfjeder -> Skub ind
        { latchId: "C", action: "turn" }, // 2. Skrå trækstang -> Drej fri
        { latchId: "A", action: "lift" }, // 3. Bundstang -> Løft op
        { latchId: "D", action: "push" }  // 4. Krogarm -> Skub ind
    ],

    // Eisfeldts 4 tekniske blåtryks-brikker (blandet rækkefølge i poolen)
    blueprintParts: [
        {
            id: "hook_arm",
            name: { da: "Krogarm", en: "Hook-Arm" },
            spec: { da: "Lem-hængsel", en: "Hatch hinge" },
            vectorLabel: { da: "⇢ SKUB IND", en: "⇢ PUSH IN" },
            vectorSub: { da: "Glider lydløst af tør tap", en: "Slides off dry hinge pin" }
        },
        {
            id: "base_rod",
            name: { da: "Bundstang", en: "Base-Rod" },
            spec: { da: "Fodliste-hak", en: "Baseboard notch" },
            vectorLabel: { da: "⇡ LØFT OP", en: "⇡ LIFT UP" },
            vectorSub: { da: "Løftes lodret fri af hak", en: "Lifts clear of notch" }
        },
        {
            id: "cross_spring",
            name: { da: "Tværfjeder", en: "Cross-Spring" },
            spec: { da: "48 kg hovedspænd", en: "48 kg main load" },
            vectorLabel: { da: "⇢ SKUB IND", en: "⇢ PUSH IN" },
            vectorSub: { da: "Tryk bladfjeder i bund", en: "Press leaf spring inward" }
        },
        {
            id: "tie_rod",
            name: { da: "Skrå trækstang", en: "Angled Tie-Rod" },
            spec: { da: "Ø12 gevindled", en: "Ø12 threaded rod" },
            vectorLabel: { da: "↻ DREJ FRI", en: "↻ TURN FREE" },
            vectorSub: { da: "Drejes ¼ omgang fri", en: "Quarter-turn release" }
        }
    ],
    expectedBlueprintChain: ["cross_spring", "tie_rod", "base_rod", "hook_arm"],

    validPasscodes: ["NØRREMARKSGÅRDEN", "NOERREMARKSGAARDEN", "NORREMARKSGARDEN", "NØRREMARK"],
    revealedDepotWord: {
        da: "NØRREMARKSGÅRDEN",
        en: "NØRREMARKSGÅRDEN"
    }
};
