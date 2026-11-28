// js/data/missions/mission-2.js

export const mission2Data = {
    id: 2,
    banner: "./images/mission-2.jpg",
    title: {
        da: "M2: »Håndboldkurset« & Nattefabrikken",
        en: "M2: The 'Handball Course' & Night Factory"
    },
    period: {
        da: "April 1945 – Jomsborg",
        en: "April 1945 – Jomsborg"
    },
    desc: {
        da: "Vinterholdet er rejst hjem til april, og nu tager modstandsarbejdet for alvor fart! Willy Eisfeldt afholder et todages »håndboldkursus« på Jomsborg, mens Holger Dencker og sabotørerne om natten samler de sprængladninger, der afbryder jernbanerne omkring Vejle.",
        en: "The regular winter students departed in April, and resistance operations are in full swing! Willy Eisfeldt runs a two-day undercover 'handball course' at Jomsborg, while Holger Dencker's saboteurs spend the nights assembling railway charges."
    },
    hints: {
        da: [
            "Trin 1: Thormod ser på kalenderen, termometeret og regnen (Tirsdag, 10°C, regnvejr). På Eisfeldts lektionsoversigt flyttes tirsdagens regnvejrs-time ind på Jomsborg – dørkoden er det førstnævnte skadedyr i titlen: GRÆSHOPPER.",
            "Trin 2: Vådt vejr kræver olieagtig masse med mandellugt (Del III), derefter stål-bøjlerne (Del V) FØR det stødfølsomme kobberhylster No. 27 (Del I). Til sidst: Fra kl. 22:15 til 00:15 er der 120 minutter. Ved 10°C fordobles syretiden, så Hvid lakring (60 min × 2 = 120 min, Del VI) rammer præcis kl. 00:15!"
        ],
        en: [
            "Step 1: Thormod checks the day, temperature, and rain (Tuesday, 10°C, rain). On Eisfeldt's schedule, Tuesday rain moves instruction inside Jomsborg — the passcode is the first named pest: GRASSHOPPERS.",
            "Step 2: Wet rails require almond-scented oily putty (Part III), then magnetic steel arches (Part V) BEFORE the No. 27 copper sleeve (Part I). Finally: 22:15 to 00:15 is 120 minutes. At 10°C acid delay doubles, so White lacquer ring (60m × 2 = 120m, Part VI) hits 00:15!"
        ]
    },
    weatherObservation: {
        da: "🗓️ TIRSDAG • Termometer udenfor Jomsborg: 10°C • Silende regnvejr over skoven!",
        en: "🗓️ TUESDAY • Thermometer outside Jomsborg: 10°C • Pouring rain across the woods!"
    },
    coverSchedule: [
        {
            condition: { da: "Mandag – Tørvejr (Stadion)", en: "Monday – Dry (Stadium)" },
            subject: { da: "Kasteteknik & Målmandsspil", en: "Throwing Drills & Goalkeeping" }
        },
        {
            condition: { da: "Mandag – Regnvejr (Hovedbygningen)", en: "Monday – Rain (Main Building)" },
            subject: { da: "Forebyggelse af Muldvarpe og Mosegrise", en: "Control of Moles and Water Voles" }
        },
        {
            condition: { da: "Tirsdag – Tørvejr (Nørreskoven)", en: "Tuesday – Dry (Nørreskoven)" },
            subject: { da: "Orienteringsløb & Afstandsbedømmelse", en: "Orienteering & Distance Judging" }
        },
        {
            condition: { da: "Tirsdag – Regnvejr (Jomsborg indendørs)", en: "Tuesday – Rain (Jomsborg Indoors)" },
            subject: { da: "Bekæmpelse af Græshopper og andre Skadedyr", en: "Eradication of Grasshoppers and Other Pests" }
        }
    ],
    scheduleNote: {
        da: "Regel for dørvagten: Adgangsordet er altid det førstnævnte dyr/emneord i dagens gældende lektion.",
        en: "Door guard rule: The passcode is always the first named animal/pest in today's active lecture."
    },
    validCourseWords: ["GRÆSHOPPER", "GRAESHOPPER", "GRASSHOPPERS", "GRASSHOPPER"],

    components: [
        {
            id: "cap27",
            icon: "🔩",
            name: { da: "Del I: Blankt kobberhylster (No. 27)", en: "Part I: Small Copper Sleeve (No. 27)" },
            spec: { da: "5 cm tyndt kobberrør med åben munding og fulminat-bund.", en: "5 cm thin copper tube open at one end with a fulminate base." }
        },
        {
            id: "paper_sack",
            icon: "📦",
            name: { da: "Del II: Brunt papirbundt (»Svovlkridt«)", en: "Part II: Brown Paper Parcel ('Sulfur Chalk')" },
            spec: { da: "1 kg gulligt krystallinsk pulver pakket i ubehandlet karduspapir.", en: "1 kg yellowish crystalline powder wrapped in untreated kraft paper." }
        },
        {
            id: "nobel808",
            icon: "🧱",
            name: { da: "Del III: Brunlig voksagtig blok (808)", en: "Part III: Brownish Waxy Block (808)" },
            spec: { da: "Blød, olieagtig masse med svag lugt af bittermandel.", en: "Pliable, oily compound with a faint scent of bitter almonds." }
        },
        {
            id: "pencil_red",
            icon: "🖍️",
            name: { da: "Del IV: Blyantrør med RØD lakring", en: "Part IV: Pencil Tube with RED Lacquer Ring" },
            spec: { da: "Slankt kobberrør med indvendig glasampul og sikkerhedssplit.", en: "Slender copper tube housing an internal glass ampoule and safety pin." }
        },
        {
            id: "magnets",
            icon: "🧲",
            name: { da: "Del V: Dobbelt stålbøjle i ramme", en: "Part V: Double Steel Arch Frame" },
            spec: { da: "Tunge, kraftigt tiltrækkende jernbøjler samlet med messingbolte.", en: "Heavy, high-pull magnetic steel arches bolted to a bracket." }
        },
        {
            id: "pencil_white",
            icon: "✏️",
            name: { da: "Del VI: Blyantrør med HVID lakring", en: "Part VI: Pencil Tube with WHITE Lacquer Ring" },
            spec: { da: "Slankt kobberrør med indvendig glasampul og sikkerhedssplit.", en: "Slender copper tube housing an internal glass ampoule and safety pin." }
        },
        {
            id: "pencil_blue",
            icon: "🖊️",
            name: { da: "Del VII: Blyantrør med BLÅ lakring", en: "Part VII: Pencil Tube with BLUE Lacquer Ring" },
            spec: { da: "Slankt kobberrør med indvendig glasampul og sikkerhedssplit.", en: "Slender copper tube housing an internal glass ampoule and safety pin." }
        }
    ],
    correctAssembly: ["nobel808", "magnets", "cap27", "pencil_white"],
    soeRules: [
        {
            title: { da: "1. HOVEDLADNING", en: "1. MAIN CHARGE" },
            text: {
                da: "Krystallinsk pulver i papirpakning suger fugt og klikker i regnvejr. Brug udelukkende oliebaseret plastisk masse (lugter svagt af mandel) nederst.",
                en: "Paper-wrapped crystalline powder absorbs moisture and misfires in rain. Always lay oil-based plastic compound (faint almond scent) first."
            }
        },
        {
            title: { da: "2. SKINNER & STØDFØLSOMHED", en: "2. RAIL CLAMPING & SHOCK" },
            text: {
                da: "De magnetiske jernbøjler smælder hårdt ved påsætning og SKAL monteres FØR det tynde No. 27 fulminat-kobberhylster sættes i!",
                en: "The magnetic steel arches snap hard during mounting and MUST be attached BEFORE inserting the shock-sensitive No. 27 copper sleeve!"
            }
        },
        {
            title: { da: "3. SYRE-FORSINKELSE & TEMPERATURKORREKTION", en: "3. ACID DELAY & TEMPERATURE CORRECTION" },
            text: {
                da: "Ampullen knuses på sporet kl. 22:15; godstoget passerer kl. 00:15. Ved 20°C ætser Rød lakring på 15 min, Hvid på 60 min og Blå på 120 min – men ved 10°C arbejder syren kun halvt så hurtigt (dobbelt forsinkelsestid)!",
                en: "Ampoule crushed on the rail at 22:15; freight train passes at 00:15. At 20°C: Red = 15 min, White = 60 min, Blue = 120 min — but at 10°C the acid reacts at half speed (doubling the delay time)!"
            }
        }
    ],
    batchStampCode: "RADISERNE",
    validBatchCodes: ["RADISERNE", "THE RADISHES", "RADISHES"]
};
