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
        da: "Vinterholdet er rejst hjem i april, men på skolen dækker et todages »håndboldkursus« med landets skarpeste instruktører over våbentræning og nattens jernbanesabotage. Læg det rigtige kursusskema ud fra vejrudsigten og undervisernes tider for at åbne Jomsborg – og saml derefter nattens sprængladning.",
        en: "The winter students have gone home in April, while a two-day 'handball course' with top Danish instructors covers weapons training and railway sabotage. Build the valid course timetable from the weather forecast and instructor availability to unlock Jomsborg — then assemble tonight's charge."
    },
    helpSections: {
        da: [
            {
                id: "m2_t1",
                title: "Trin 1: Håndboldkursets skema & Døren",
                hint1: "Sammenhold Thormods vejrmelding med banereglen: Udendørs moduler kræver 0 mm nedbør, og Stadion kan kun bruges i dagtimer. Hvilke to tidsrum regner væk om tirsdagen?",
                hint2: "Tirsdag eftermiddag (6 mm) og tirsdag aften (4 mm) regner skovturene væk, så Dencker (regnfuld dagtime) og Eisfeldt (tirsdag aften) rykker ind på Jomsborg. Fordel de fire tørvejrs-timer efter undervisernes tider.",
                solution: "Man form. = Brøchner [S] • Man efterm. = Gyntler [K] • Man aften = Ross [J] • Tir form. = Aksel Pedersen [O] • Tir efterm. = Dencker [L] • Tir aften = Eisfeldt [D] ➔ Kodeord ved døren: SKJOLD."
            },
            {
                id: "m2_t2",
                title: "Trin 2: Arbejdsbænken på Jomsborg",
                hint1: "I regnvejr dur papirpakket pulver ikke – vælg den olieagtige masse med mandellugt først, og montér de magnetiske stålbøjler FØR det stødfølsomme No. 27 kobberhylster.",
                hint2: "Fra kl. 22:15 til 00:15 er der 120 minutter. Tirsdag aften er temperaturen 10°C, så syren arbejder halvt så hurtigt (dobbelt forsinkelsestid i forhold til 20°C-tabellen).",
                solution: "Rækkefølge: 1) Del III (808-blok) ➔ 2) Del V (Stålbøjler) ➔ 3) Del I (Kobberhylster No. 27) ➔ 4) Del VI (Hvid lakring: 60 min × 2 = 120 min) ➔ Kodenavn til Eisfeldt: RADISERNE."
            }
        ],
        en: [
            {
                id: "m2_t1",
                title: "Step 1: Course Timetable & Outer Door",
                hint1: "Match Thormod's weather report with the pitch rule: Outdoor modules require 0 mm rain, and the Stadium is daytime-only. Which two Tuesday slots are rained out?",
                hint2: "Tuesday PM (6 mm) and Tuesday Eve (4 mm) rain out the forest modules, moving Dencker (rainy daytime) and Eisfeldt (Tuesday eve) inside Jomsborg. Place the remaining four dry slots by instructor availability.",
                solution: "Mon AM = Brøchner [S] • Mon PM = Gyntler [H] • Mon Eve = Ross [I] • Tue AM = Aksel Pedersen [E] • Tue PM = Dencker [L] • Tue Eve = Eisfeldt [D] ➔ Door passcode: SHIELD."
            },
            {
                id: "m2_t2",
                title: "Step 2: Jomsborg Workbench",
                hint1: "In wet weather, paper-wrapped powder fails — start with the almond-scented oily block, and attach the steel arches BEFORE inserting the shock-sensitive No. 27 copper sleeve.",
                hint2: "From 22:15 to 00:15 is 120 minutes. Tuesday evening is 10°C, doubling the acid delay time compared to the 20°C chart.",
                solution: "Order: 1) Part III (808 block) ➔ 2) Part V (Steel arches) ➔ 3) Part I (No. 27 sleeve) ➔ 4) Part VI (White lacquer ring: 60m × 2 = 120m) ➔ Codename for Eisfeldt: RADISERNE."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1: Udendørs-moduler (Stadion & Nørreskoven) kræver 0 mm nedbør, og Stadion kan kun bruges i dagtimer. Sammenhold undervisernes tider hos Thormod med vejret: Tirsdag eftermiddag (6 mm) og tirsdag aften (4 mm) regner skovturene væk, så Dencker og Eisfeldt overtager Jomsborg indendørs.",
            "Trin 1 rækkefølge: Man form. = Eigil Brøchner (S), Man efterm. = Leo Gyntler (K), Man aften = Jens Ross Sørensen (J), Tir form. = Aksel Pedersen (O), Tir efterm. = Holger Dencker (L), Tir aften = Willy Eisfeldt – Græshopper (D) ➔ Kodeord: SKJOLD. Trin 2: Del III (808) ➔ Del V (stålbøjler) ➔ Del I (No. 27) ➔ Del VI (Hvid lakring, 60 min × 2 ved 10°C = 120 min)."
        ],
        en: [
            "Step 1: Outdoor modules (Stadium & Nørreskoven) require 0 mm precipitation, and the Stadium is daytime-only. Match Thormod's instructor list with the forecast: Tuesday afternoon (6 mm) and Tuesday evening (4 mm) rain out the forest sessions, letting Dencker and Eisfeldt take Jomsborg indoors.",
            "Step 1 order: Mon AM = Eigil Brøchner (S), Mon PM = Leo Gyntler (H), Mon Eve = Jens Ross Sørensen (I), Tue AM = Aksel Pedersen (E), Tue PM = Holger Dencker (L), Tue Eve = Willy Eisfeldt – Grasshoppers (D) ➔ Passcode: SHIELD. Step 2: Part III (808) ➔ Part V (arches) ➔ Part I (No. 27) ➔ Part VI (White lacquer ring, 60m × 2 at 10°C = 120m)."
        ]
    },
    // 6 tidsrum hen over mandag og tirsdag (nøgterne tal uden overtydelige stikord)
    weatherForecast: [
        {
            slotId: "mon_am",
            timeLabel: { da: "MAN • FORM.", en: "MON • AM" },
            tempText: "11°C",
            precipText: "0 mm",
            weatherKind: "sun"
        },
        {
            slotId: "mon_pm",
            timeLabel: { da: "MAN • EFTERM.", en: "MON • PM" },
            tempText: "13°C",
            precipText: "0 mm",
            weatherKind: "sun_cloud"
        },
        {
            slotId: "mon_eve",
            timeLabel: { da: "MAN • AFTEN", en: "MON • EVE" },
            tempText: "8°C",
            precipText: "0 mm",
            weatherKind: "night_clear"
        },
        {
            slotId: "tue_am",
            timeLabel: { da: "TIR • FORM.", en: "TUE • AM" },
            tempText: "11°C",
            precipText: "0 mm",
            weatherKind: "cloud"
        },
        {
            slotId: "tue_pm",
            timeLabel: { da: "TIR • EFTERM.", en: "TUE • PM" },
            tempText: "9°C",
            precipText: "6 mm",
            weatherKind: "rain"
        },
        {
            slotId: "tue_eve",
            timeLabel: { da: "TIR • AFTEN", en: "TUE • EVE" },
            tempText: "10°C",
            precipText: "4 mm",
            weatherKind: "rain"
        }
    ],
    facilityRule: {
        da: "Baneregel på skolen: Udendørs moduler (Stadion & Nørreskoven) kræver tørvejr (0 mm). Stadion har intet lysanlæg og kan kun bruges formiddag og eftermiddag.",
        en: "School pitch rule: Outdoor modules (Stadium & Nørreskoven) require dry weather (0 mm). The Stadium has no floodlights (morning and afternoon only)."
    },
    staffAvailability: [
        {
            name: "Eigil Brøchner",
            role: { da: "DHF-instruktør, Silkeborg", en: "DHF Instructor, Silkeborg" },
            when: { da: "Kun mandag formiddag", en: "Monday morning only" }
        },
        {
            name: "Leo Gyntler",
            role: { da: "Dansk Håndbold Forbund", en: "Danish Handball Fed." },
            when: { da: "Mandag efterm. el. tirsdag efterm.", en: "Monday PM or Tuesday PM" }
        },
        {
            name: "Jens Ross Sørensen",
            role: { da: "Højskolelærer, DJI", en: "School Faculty, DJI" },
            when: { da: "Kun mandag aften", en: "Monday evening only" }
        },
        {
            name: "Aksel Pedersen",
            role: { da: "Landstræner i håndbold", en: "National Handball Coach" },
            when: { da: "Tirsdag form. el. eftermiddag", en: "Tuesday AM or PM" }
        },
        {
            name: "Svend Aage Thomsen",
            role: { da: "Forstander", en: "Principal" },
            when: { da: "Kun tirsdag eftermiddag", en: "Tuesday afternoon only" }
        },
        {
            name: "Holger Dencker",
            role: { da: "2. kompagni (Jomsborg)", en: "2nd Company (Jomsborg)" },
            when: { da: "Kun dagtime med regn (øde baner)", en: "Rainy daytime only (empty pitches)" }
        },
        {
            name: "Willy Eisfeldt",
            role: { da: "Kursusleder (Jomsborg)", en: "Course Leader (Jomsborg)" },
            when: { da: "I Vejle mandag aften – kun tirsdag aften", en: "In Vejle Mon eve — Tuesday eve only" }
        }
    ],
    scheduleSlots: [
        { slotId: "mon_am", label: { da: "Man • Formiddag", en: "Mon • Morning" }, expectedCard: "brochner_cast" },
        { slotId: "mon_pm", label: { da: "Man • Eftermiddag", en: "Mon • Afternoon" }, expectedCard: "gyntler_keep" },
        { slotId: "mon_eve", label: { da: "Man • Aften", en: "Mon • Evening" }, expectedCard: "ross_tactics" },
        { slotId: "tue_am", label: { da: "Tir • Formiddag", en: "Tue • Morning" }, expectedCard: "pedersen_attack" },
        { slotId: "tue_pm", label: { da: "Tir • Eftermiddag", en: "Tue • Afternoon" }, expectedCard: "dencker_pipes" },
        { slotId: "tue_eve", label: { da: "Tir • Aften", en: "Tue • Evening" }, expectedCard: "eisfeldt_pests" }
    ],
    // 8 lektionsbrikker i blandet rækkefølge (6 skal i skemaet, 2 udendørs skov-timer regner væk!)
    courseCards: [
        {
            id: "pedersen_attack",
            letter: { da: "O", en: "E" },
            title: { da: "Angrebssystemer i 11-mandshåndbold", en: "Attacking Systems in 11-a-side Handball" },
            instructor: "Aksel Pedersen",
            venueType: "outdoor",
            venueLabel: { da: "Udendørs • Stadion", en: "Outdoor • Stadium" }
        },
        {
            id: "thomsen_woods",
            letter: { da: "B", en: "B" },
            title: { da: "Terrænløb & Boldleg", en: "Cross-Country Run & Ball Games" },
            instructor: "Svend Aage Thomsen",
            venueType: "outdoor",
            venueLabel: { da: "Udendørs • Nørreskoven (dagtime)", en: "Outdoor • Nørreskoven (daytime)" }
        },
        {
            id: "gyntler_keep",
            letter: { da: "K", en: "H" },
            title: { da: "Målmandsspil & Frikast", en: "Goalkeeping & Free Throws" },
            instructor: "Leo Gyntler",
            venueType: "outdoor",
            venueLabel: { da: "Udendørs • Stadion", en: "Outdoor • Stadium" }
        },
        {
            id: "eisfeldt_night",
            letter: { da: "R", en: "R" },
            title: { da: "Afstandsbedømmelse i Mørke", en: "Night Distance Judging" },
            instructor: "Willy Eisfeldt",
            venueType: "outdoor",
            venueLabel: { da: "Udendørs • Nørreskoven (aften)", en: "Outdoor • Nørreskoven (evening)" }
        },
        {
            id: "eisfeldt_pests",
            letter: { da: "D", en: "D" },
            title: { da: "Bekæmpelse af Græshopper og Skadedyr", en: "Control of Grasshoppers and Pests" },
            instructor: "Willy Eisfeldt • Dække: Tændmidler",
            venueType: "indoor",
            venueLabel: { da: "Indendørs • Jomsborg (aften)", en: "Indoor • Jomsborg (evening)" }
        },
        {
            id: "brochner_cast",
            letter: { da: "S", en: "S" },
            title: { da: "Kasteteknik & Fløjspil", en: "Throwing Technique & Wing Play" },
            instructor: "Eigil Brøchner",
            venueType: "outdoor",
            venueLabel: { da: "Udendørs • Stadion", en: "Outdoor • Stadium" }
        },
        {
            id: "dencker_pipes",
            letter: { da: "L", en: "L" },
            title: { da: "Rensning af Markrør & Ståldele", en: "Cleaning Field Pipes & Steel Parts" },
            instructor: "Holger Dencker • Dække: Maskinpistol",
            venueType: "indoor",
            venueLabel: { da: "Indendørs • Jomsborg (dagtime)", en: "Indoor • Jomsborg (daytime)" }
        },
        {
            id: "ross_tactics",
            letter: { da: "J", en: "I" },
            title: { da: "Taktik ved Tavlen & Spilregler", en: "Chalkboard Tactics & Rules" },
            instructor: "Jens Ross Sørensen",
            venueType: "indoor",
            venueLabel: { da: "Indendørs • Hovedbygningen (aften)", en: "Indoor • Main Building (evening)" }
        }
    ],
    doorPasscodeDisplay: { da: "SKJOLD", en: "SHIELD" },
    validCourseWords: ["SKJOLD", "SHIELD"],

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
