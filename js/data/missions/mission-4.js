// js/data/missions/mission-4.js

export const mission4Data = {
    id: 4,
    banner: "./images/mission-4.jpg",
    title: {
        da: "M4: Ambulancen – 5 minutter før Gestapo",
        en: "M4: The Ambulance – 5 Minutes Before the Gestapo"
    },
    period: {
        da: "8. april 1945 – Vejle til Jomsborg",
        en: "April 8, 1945 – Vejle to Jomsborg"
    },
    desc: {
        da: "Den 8. april fanger Gestapo og danske håndlangere 12 mand i Vejle! Et våbendepot i byen er i akut fare. Man får i en fart fat på en ambulance med våben og en radiosender – led vognen gennem mørket ud til Jomsborg, hvor forstander Thomsen tager imod 5 minutter før Gestapo når gemmestedet i byen!",
        en: "On April 8, the Gestapo and Danish collaborators arrest 12 men in Vejle! A town weapons depot is minutes from discovery. An ambulance loaded with weapons and a radio transmitter rushes out to Jomsborg, where Principal Thomsen receives it 5 minutes ahead of the Gestapo!"
    },
    helpSections: {
        da: [
            {
                id: "m4_t1",
                title: "Trin 1: Kørekortet & Mørklægningen",
                hint1: "Sammenhold Eisfeldts vognmål (2,9 t og 1,95 m bred) med Thormods pejlekort: Udeluk Gestapo-projektøren mod sydøst og 2,0 t træbroen i midten (Etape 1), derefter hulvejen på 1,70 m og konvojen i midten (Etape 2), samt patruljen på forpladsen og de bløde slagger på løbebanen (Etape 3).",
                hint2: "På Eisfeldts rute passerer vognen Nørremarksgården (sluk Gårdlygten ved avlsgården!) og drejer ind ad Bagsporet (tænd Grøn skærmlygte ved kloaksporet!), før Thormod åbner porten med nummerpladen.",
                solution: "Eisfeldts rute: Nørrebro ➔ Markvejen ➔ Bagsporet (giver nummerplade V 4192). Thormod slukker Kreds II (Nørremarksgårdens gårdlygte), sætter Grøn skærmlygte ved Bagsporet og taster V 4192."
            },
            {
                id: "m4_t2",
                title: "Trin 2: 5-minutters aflæsning ved Jomsborg",
                hint1: "Alle 6 depoter hos Thormod ser solide ud, så tjek mål, temperatur og tæthed mod Eisfeldts lastrum: Alfa er 145 cm lang og fylder 3,4 m³. Beta kræver frostfri 15–20°C uden damp. Gamma (radiorør) kræver støvtæt stålskab.",
                hint2: "Alfa (145 cm, 3,4 m³): Redskabsrummet har kun 2,1 m³ og Skihopskuret kun 120 cm luge ➔ Nørremarksgårdens lade (6,0 m³). Beta (15–20°C, 0% damp): Badstuen har 85% damp ➔ Ross' bjælkelag (18°C, tørt). Gamma (støvtæt): Kartoteksboksen er kun 28 cm dyb (senderen er 48 cm) ➔ Forstanderens stålskab (65 cm).",
                solution: "Hos Thormod: Sending Alfa = Nørremarksgårdens lade • Sending Beta = Ross Sørensens bjælkelag • Sending Gamma = Forstanderens stålskab ➔ Kvittering til Eisfeldt: RASK NIELSEN."
            }
        ],
        en: [
            {
                id: "m4_t1",
                title: "Step 1: Road Map & Blackout Panel",
                hint1: "Cross-check Eisfeldt's ambulance specs (2.9 t, 1.95 m wide) with Thormod's patrol map: Avoid the SE searchlight and 2.0 t bridge (Stage 1), the 1.70 m stone lane and central truck convoy (Stage 2), and the front patrol and soft stadium cinders (Stage 3).",
                hint2: "Along Eisfeldt's route, the van passes Nørremarksgården (cut the Farmyard Lamp!) and arrives at the Rear Sewer Track (set Green Hooded Lantern at the Rear Track!) before entering the plate.",
                solution: "Eisfeldt's route: Nørrebro ➔ Farm Lane ➔ Rear Track (reveals plate V 4192). Thormod cuts Circuit II (Nørremarksgården's Yard Lamp), sets Green Lantern at Rear Track, and enters V 4192."
            },
            {
                id: "m4_t2",
                title: "Step 2: 5-Minute Unloading at Jomsborg",
                hint1: "Check dimensions, temperature, and humidity between Eisfeldt's cargo bay and Thormod's 6 depots: Alpha is 145 cm long and 3.4 m³. Beta requires heated 15–20°C with zero steam. Gamma requires a dust-tight cabinet.",
                hint2: "Alpha (145 cm, 3.4 m³) only fits Nørremarksgården Barn (6.0 m³). Beta (15–20°C, dry) only fits Ross's Bed Joists (Sauna has steam). Gamma (48 cm radio) only fits Principal's Steel Cabinet (Index Box is 28 cm).",
                solution: "Thormod places: Alpha = Nørremarksgården Barn • Beta = Ross Sørensen's Joists • Gamma = Principal's Steel Cabinet ➔ Receipt for Eisfeldt: RASK NIELSEN."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1: Nørrebro ➔ Markvejen ➔ Bagsporet (V 4192). Thormod slukker Nørremarksgårdens gårdlygte + sætter Grøn lygte ved Bagsporet.",
            "Trin 2: Alfa = Nørremarksgårdens lade • Beta = Ross Sørensens bjælkelag • Gamma = Forstanderens stålskab ➔ RASK NIELSEN."
        ],
        en: [
            "Step 1: Nørrebro ➔ Farm Lane ➔ Rear Track (V 4192). Thormod cuts Farmyard Lamp + sets Green lantern at Rear Track.",
            "Step 2: Alpha = Nørremarksgården Barn • Beta = Ross Sørensen's Joists • Gamma = Principal's Steel Cabinet ➔ RASK NIELSEN."
        ]
    },

    ambulanceSpecs: {
        weight: "2,9 t",
        width: "1,95 m",
        clearanceNote: {
            da: "Kræver fast bund, bæreevne over 2,9 t og fri bredde over 1,95 m",
            en: "Requires firm ground, load rating > 2.9 t, and width > 1.95 m"
        }
    },

    // Forgrenet vejnet på Eisfeldts mørklagte kørekort (ikke alt-til-alt!)
    mapNodes: [
        { id: "start", x: 54, y: 205, label: { da: "BYDEPOT", en: "TOWN CACHE" }, isStart: true },
        // Etape 1
        { id: "n1_north", stage: 1, x: 178, y: 82,  tag: { da: "NØRREBRO", en: "NØRREBRO" }, sign: { da: "Stenbro • 8,0 t", en: "Stone bridge • 8.0 t" } },
        { id: "n1_mid",   stage: 1, x: 184, y: 186, tag: { da: "Å-SPANGEN", en: "CREEK BRIDGE" }, sign: { da: "Trædæk • Maks 2,0 t", en: "Timber • Max 2.0 t" } },
        { id: "n1_south", stage: 1, x: 178, y: 278, tag: { da: "FJORDVEJEN", en: "FJORD HILL" }, sign: { da: "Asfalt • 12,0 t", en: "Asphalt • 12.0 t" } },
        // Etape 2
        { id: "n2_west",  stage: 2, x: 336, y: 66,  tag: { da: "STENKLEV", en: "STONE HOLLOW" }, sign: { da: "Stengærde • 1,70 m", en: "Stone walls • 1.70 m" } },
        { id: "n2_mid",   stage: 2, x: 336, y: 170, tag: { da: "HELLIGKILDE", en: "HELLIGKILDE" }, sign: { da: "Skovvej • 4,50 m", en: "Forest road • 4.50 m" } },
        { id: "n2_east",  stage: 2, x: 336, y: 268, tag: { da: "MARKVEJEN", en: "FARM LANE" }, sign: { da: "Om avlsgård • 2,80 m", en: "Via farmyard • 2.80 m" } },
        // Etape 3
        { id: "n3_front", stage: 3, x: 496, y: 76,  tag: { da: "HOVEDPORT", en: "MAIN GATE" }, sign: { da: "Perlegrus • 4,0 m", en: "Gravel court • 4.0 m" } },
        { id: "n3_back",  stage: 3, x: 496, y: 174, tag: { da: "BAGSPORET", en: "REAR TRACK" }, sign: { da: "Tørt kloakspor • 2,5 m", en: "Dry pipe track • 2.5 m" } },
        { id: "n3_track", stage: 3, x: 496, y: 272, tag: { da: "STADION", en: "STADIUM" }, sign: { da: "Våde, bløde slagger", en: "Wet, soft cinders" } }
    ],
    // Realistiske vejforbindelser (så kun sammenhængende ruter kan køres)
    roadEdges: [
        ["start", "n1_north"], ["start", "n1_mid"], ["start", "n1_south"],
        ["n1_north", "n2_west"], ["n1_north", "n2_mid"], ["n1_north", "n2_east"],
        ["n1_mid", "n2_mid"], ["n1_mid", "n2_east"],
        ["n1_south", "n2_mid"], ["n1_south", "n2_east"],
        ["n2_west", "n3_front"], ["n2_west", "n3_back"],
        ["n2_mid", "n3_front"], ["n2_mid", "n3_back"], ["n2_mid", "n3_track"],
        ["n2_east", "n3_back"], ["n2_east", "n3_track"]
    ],
    correctPath: ["n1_north", "n2_east", "n3_back"],
    plateCode: "V 4192",
    validPlateCodes: ["V 4192", "V4192", "4192"],

    // Thormods aktive mørklægnings- og signalpanel ved skolen (Trin 1)
    blackoutBreakers: [
        {
            id: "b_hall",
            label: { da: "Kreds I: Gymnastiksalen", en: "Circuit I: Gymnasium" },
            sub: { da: "Mørklægger vinduer mod nordvest", en: "Darkens NW windows" }
        },
        {
            id: "b_farm",
            label: { da: "Kreds II: Nørremarksgårdens gårdlygte", en: "Circuit II: Nørremarksgården's Yard Lamp" },
            sub: { da: "Mørklægger passagen om avlsgården", en: "Darkens passage around farmyard" }
        },
        {
            id: "b_tower",
            label: { da: "Kreds III: Hopbakkens projektør", en: "Circuit III: Ski-Jump Floodlight" },
            sub: { da: "Mørklægger slugten mod øst", en: "Darkens eastern ravine" }
        }
    ],
    lanternPosts: [
        { id: "l_front", label: { da: "Grøn skærmlygte ved Hovedporten", en: "Green lantern at Main Gate" } },
        { id: "l_back",  label: { da: "Grøn skærmlygte ved Bagsporet", en: "Green lantern at Rear Track" } },
        { id: "l_track", label: { da: "Grøn skærmlygte ved Stadion", en: "Green lantern at Stadium" } }
    ],
    expectedBreaker: "b_farm",
    expectedLantern: "l_back",

    // Trin 2: De 3 sendinger bagi Ford V8-ambulancen (Eisfeldt ser specifikationerne)
    shipments: [
        {
            id: "alfa",
            badge: "ALFA",
            shortLabel: { da: "Sending Alfa", en: "Shipment Alpha" },
            title: { da: "14 Våbenkasser (Kompagni-udrustning)", en: "14 Rifle Crates (Company Gear)" },
            dims: "3,4 m³ • Længde 145 cm",
            envReq: { da: "Tåler frost (-10°C), kræver tør plads", en: "Frost-proof (-10°C), needs dry space" }
        },
        {
            id: "beta",
            badge: "BETA",
            shortLabel: { da: "Sending Beta", en: "Shipment Beta" },
            title: { da: "4 Kasser Fulminat & Sprængstof", en: "4 Crates Fulminate & Explosives" },
            dims: "0,5 m³ • Længde 60 cm",
            envReq: { da: "SKAL stå i 15–20°C uden vanddamp", en: "MUST stay at 15–20°C, zero steam" }
        },
        {
            id: "gamma",
            badge: "GAMMA",
            shortLabel: { da: "Sending Gamma", en: "Shipment Gamma" },
            title: { da: "Kortbølge-radiosender (Gløderør)", en: "Shortwave Transmitter (Vacuum Tubes)" },
            dims: "0,08 m³ • Dybde 48 cm",
            envReq: { da: "Kræver støvtæt, aflåst stål-/trækabinet", en: "Requires dust-tight locked cabinet" }
        }
    ],

    // Trin 2: 6 troværdige gemmesteder på skolens grundplan hos Thormod (ingen åbenlyst ubrugelige!)
    depotCards: [
        {
            id: "d_barn",
            name: { da: "Nørremarksgårdens lade", en: "Nørremarksgården Barn" },
            zone: { da: "Sydøst • Under halmen", en: "Southeast • Under straw" },
            metrics: { da: "6,0 m³ • Port 240 cm • 4°C • Tørt (halmstøv)", en: "6.0 m³ • 240 cm door • 4°C • Dry (straw dust)" },
            expectedShipment: "alfa"
        },
        {
            id: "d_tools",
            name: { da: "Gymnastiksalens redskabsrum", en: "Gymnasium Gear Room" },
            zone: { da: "Hovedbygning • Aflåst", en: "Main Bldg • Locked" },
            metrics: { da: "2,1 m³ • Dør 160 cm • 11°C • Tørt", en: "2.1 m³ • 160 cm door • 11°C • Dry" },
            expectedShipment: null
        },
        {
            id: "d_ski",
            name: { da: "Skihopbakkens tømmerrum", en: "Ski-Jump Timber Loft" },
            zone: { da: "Skovskrænt • Taglem", en: "Forest ridge • Hatch" },
            metrics: { da: "4,2 m³ • Luge maks. 120 cm • 3°C • Tørt", en: "4.2 m³ • Max 120 cm hatch • 3°C • Dry" },
            expectedShipment: null
        },
        {
            id: "d_ross",
            name: { da: "Ross Sørensens bjælkelag", en: "Ross Sørensen's Bed Joists" },
            zone: { da: "Jomsborg • Gulvlem", en: "Jomsborg • Floor hatch" },
            metrics: { da: "0,9 m³ • Luge 110 cm • 18°C • Tørt (lidt gulvstøv)", en: "0.9 m³ • 110 cm hatch • 18°C • Dry (floor dust)" },
            expectedShipment: "beta"
        },
        {
            id: "d_sauna",
            name: { da: "Den Finske Badstue", en: "The Finnish Sauna" },
            zone: { da: "Skovbryn • Bænkmagasin", en: "Forest edge • Under bench" },
            metrics: { da: "1,8 m³ • Dør 90 cm • 19°C • 85% restdamp", en: "1.8 m³ • 90 cm door • 19°C • 85% steam humidity" },
            expectedShipment: null
        },
        {
            id: "d_cabinet",
            name: { da: "Forstanderens stålskab", en: "Principal's Steel Cabinet" },
            zone: { da: "Kontoret • Privat nøgle", en: "Office • Private key" },
            metrics: { da: "0,25 m³ • Dybde 65 cm • 18°C • Støvtæt", en: "0.25 m³ • 65 cm deep • 18°C • Dust-tight" },
            expectedShipment: "gamma"
        }
    ],
    receiptSignoff: "RASK NIELSEN",
    validReceiptWords: ["RASK NIELSEN", "NIELSEN", "RASK"]
};
