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
        da: "Den 8. april fanger Gestapo og danske håndlangere 12 mand i Vejle! Et våbendepot i byen er i akut fare. En Ford V8-ambulance er læsset med våben og en radiosender – navigér vognen ad det mørklagte vejkort frem til Jomsborg og få hele lasten af vejen på 5 minutter!",
        en: "On April 8, the Gestapo arrests 12 men in Vejle! A town weapons depot is minutes from discovery. A Ford V8 ambulance is loaded with weapons and a radio transmitter — navigate the darkened road map to Jomsborg and hide the entire cargo in 5 minutes!"
    },
    helpSections: {
        da: [
            {
                id: "m4_t1",
                title: "Trin 1: Ambulanceruten til Jomsborg",
                hint1: "Ford V8-ambulancen vejer 2,9 tons og er 1,95 m bred! Sammenhold skiltene på Eisfeldts vejkort (brovægt, vejbredde, underlag) med Thormods meldinger om tyske projektører og spærringer.",
                hint2: "Etape 1: Undgå projektøren mod øst og 2,0-tons broen mod syd. Etape 2: Undgå hulvejen på 1,70 m og lastbilerne på Helligkildevej. Etape 3: Undgå patruljen på forpladsen og de bløde slagger ved stadion.",
                solution: "Rute: Nørrebro (Nord) ➔ Markvejen (Øst) ➔ Skovsporet bag Jomsborg ➔ Nummerplade til Thormod: V 4192."
            },
            {
                id: "m4_t2",
                title: "Trin 2: Aflæsning på 5 minutter",
                hint1: "Match Eisfeldts tre forsendelser (Alfa, Beta, Gamma) med rummenes størrelse, temperatur og tæthed på Thormods oversigt over gemmesteder.",
                hint2: "Alfa fylder 3,4 m³ (kræver stort tørt rum), Beta kræver frostfri 15–20°C under gulv, og Gamma (radiorør) kræver et støvtæt aflåst skab.",
                solution: "Alfa = Depot 3 • Beta = Depot 8 • Gamma = Depot 4 ➔ Kode hos Thormod: 384 ➔ Kvittering til Eisfeldt: RASK NIELSEN."
            }
        ],
        en: [
            {
                id: "m4_t1",
                title: "Step 1: Ambulance Route to Jomsborg",
                hint1: "The Ford V8 ambulance weighs 2.9 tons and is 1.95 m wide! Combine Eisfeldt's map signs (bridge load, road width, surface) with Thormod's patrol reports.",
                hint2: "Stage 1: Avoid the east searchlight and the 2.0t south bridge. Stage 2: Avoid the 1.70m west lane and trucks on Helligkildevej. Stage 3: Avoid the front patrol and soft stadium cinders.",
                solution: "Route: Nørrebro (North) ➔ Farm Lane (East) ➔ Forest Track behind Jomsborg ➔ License plate for Thormod: V 4192."
            },
            {
                id: "m4_t2",
                title: "Step 2: 5-Minute Unloading",
                hint1: "Match Eisfeldt's three shipments (Alpha, Beta, Gamma) to the volume, temperature, and dust-seal specs on Thormod's depot list.",
                hint2: "Alpha needs >3.4 m³ dry space, Beta needs heated 15–20°C underfloor storage, and Gamma (radio tubes) needs a dust-tight locked cabinet.",
                solution: "Alpha = Depot 3 • Beta = Depot 8 • Gamma = Depot 4 ➔ Code for Thormod: 384 ➔ Receipt for Eisfeldt: RASK NIELSEN."
            }
        ]
    },
    hints: {
        da: [
            "Trin 1 (Vejkortet): Ambulancen vejer 2,9 tons og er 1,95 m bred! Fra Vejle Midtby (Start): Østvejen langs fjorden/bakken har Gestapo-projektør, og den sydlige å-bro bærer kun 2,0 tons -> kør mod NORD (Nørrebro). Derfra er vest-hulvejen kun 1,70 m bred og midtervejen (Helligkildevej) spærret af lastbiler -> kør mod ØST (Markvejen om gården). Til sidst: undgå hovedalléen mod vest (motorcykelpatrulje) og stadion-banen mod syd (bløde slagger) -> vælg SKOVSPORET bag Jomsborg! Nummerpladen V 4192 lukker porten op hos Thormod.",
            "Trin 2 (Aflæsning): Thormod matcher Forsending Alfa (3,4 m³) -> Depot 3, Beta (15–20°C under gulv) -> Depot 8, Gamma (radiorør bag støvtæt lås) -> Depot 4 = kode 384! Derefter giver Thormod kvitteringsordet RASK NIELSEN retur til Eisfeldt."
        ],
        en: [
            "Step 1 (Road Map): The ambulance weighs 2.9t and is 1.95m wide! From Vejle Center: East hill has Gestapo searchlights and the creek timber bridge holds max 2.0t -> click NORTH (Nørrebro). From there, the west hollow is 1.70m narrow and center road (Helligkildevej) has German trucks -> click EAST (Farm lane). Finally, avoid the front drive (patrol) and stadium track (soft cinders) -> click FOREST TRACK behind Jomsborg! Plate V 4192 opens Thormod's gate.",
            "Step 2 (Unloading): Thormod matches Alpha (3.4 m³) -> Depot 3, Beta (heated below floor) -> Depot 8, Gamma (dust-tight cabinet) -> Depot 4 = code 384! That reveals receipt RASK NIELSEN for Eisfeldt."
        ]
    },
    // Interaktivt vejkort med knudepunkter på Eisfeldts skærm (kun terræn/skilte uden patruljeviden)
    mapNodes: [
        { id: "start", x: 65, y: 215, label: { da: "BYDEPOT", en: "TOWN CACHE" }, isStart: true },
        // Etape 1 knudepunkter (fra start)
        { id: "n1_north", stage: 1, x: 175, y: 95, tag: "KRYDS NORD", sign: { da: "Brosten • 8t bæreevne", en: "Cobbles • 8t limit" } },
        { id: "n1_mid",   stage: 1, x: 185, y: 185, tag: "Å-BROEN", sign: { da: "Træbro • Maks 2,0t", en: "Timber • Max 2.0t" } },
        { id: "n1_south", stage: 1, x: 175, y: 270, tag: "BAKKESVING", sign: { da: "Bred asfalt • 12t", en: "Wide asphalt • 12t" } },
        // Etape 2 knudepunkter
        { id: "n2_west",  stage: 2, x: 325, y: 65,  tag: "HULVEJEN", sign: { da: "Stengærde • 1,70m", en: "Stone walls • 1.70m" } },
        { id: "n2_mid",   stage: 2, x: 330, y: 165, tag: "SKOVALLEEN", sign: { da: "Fast grus • 4,5m", en: "Firm gravel • 4.5m" } },
        { id: "n2_east",  stage: 2, x: 335, y: 255, tag: "LÆHEGNET", sign: { da: "Stampet ler • 2,8m", en: "Packed clay • 2.8m" } },
        // Etape 3 knudepunkter (Ankomst Jomsborg)
        { id: "n3_front", stage: 3, x: 485, y: 80,  tag: "FORPLADSEN", sign: { da: "Perlegrus ved port", en: "Front gravel court" } },
        { id: "n3_back",  stage: 3, x: 495, y: 175, tag: "BAGSPORET", sign: { da: "Tørt kloakspor • 2,5m", en: "Dry earth track • 2.5m" } },
        { id: "n3_track", stage: 3, x: 485, y: 268, tag: "LØBEBANEN", sign: { da: "Våde, bløde slagger", en: "Wet, soft cinders" } }
    ],
    correctPath: ["n1_north", "n2_east", "n3_back"],
    plateCode: "V 4192",
    validPlateCodes: ["V 4192", "V4192", "4192"],

    // Thormods spejdermeldinger (bruger geografiske pejlemærker frem for A/B/C-bogstaver!)
    lookoutReports: [
        {
            area: { da: "1. Udkørslen fra Vejle kl. 21:10", en: "1. Leaving Vejle Town at 21:10" },
            report: {
                da: "»To Gestapo-vogne holder med tændt søgeprojektør midt på den brede asfaltbakke mod sydøst (Horsensvej). Både å-overgangen i midten og de nordlige brostensgader om Nørrebro ligger derimod helt mørklagte og uden vagter.«",
                en: "'Two Gestapo cars sit with a searchlight on the wide southeastern asphalt hill. Both the central creek crossing and the northern cobbled streets via Nørrebro are dark and unguarded.'"
            }
        },
        {
            area: { da: "2. Passagen gennem Nørreskovens bryn", en: "2. Crossing the Edge of Nørreskoven" },
            report: {
                da: "»Tyske militærlastvogne spærrer den brede skovallé i midten (Helligkildevejen)! Hulvejen mod nordvest er helt øde, og nede bag læhegnet mod sydøst har medforstander Rask Nielsen slukket gårdlygten for fri passage.«",
                en: "'German military trucks block the wide central forest road! The northwestern hollow lane is deserted, and behind the southeastern hedgerows co-principal Rask Nielsen has extinguished the yard light for clear passage.'"
            }
        },
        {
            area: { da: "3. Indkørslen ved Idrætsskolen", en: "3. Final Approach to the School" },
            report: {
                da: "»En tysk motorcykelpatrulje cirkler med frit udsyn ind over forpladsen mod nord! Stadion-løbebanen mod syd og arbejdssporet fra kloakgravningen bag Jomsborg i midten er begge skærmet for indblik.«",
                en: "'A German motorcycle patrol circles with full view of the northern forecourt! Both the southern stadium cinder track and the central sewer-work track behind Jomsborg are hidden from sight.'"
            }
        }
    ],

    ambulanceCrates: [
        {
            order: 1,
            title: { da: "FORSENDING ALFA: 14 aflange trækasser (Kompagni-udrustning)", en: "SHIPMENT ALPHA: 14 Long Wooden Crates (Company Gear)" },
            detail: { da: "Volumen: 3,4 m³ indfedtede våben. Tåler frost ned til -10°C, men kræver et stort, tørt dække hvor 1,4 m kasser kan ligge samlet.", en: "Volume: 3.4 m³ greased steel arms. Frost-proof down to -10°C, requires spacious dry cover fitting 1.4m crates." }
        },
        {
            order: 2,
            title: { da: "FORSENDING BETA: 4 pakkasser med tændmidler & sprængstof", en: "SHIPMENT BETA: 4 Crates of Detonators & Explosives" },
            detail: { da: "Volumen: 0,5 m³. Kviksølvfulminat krystalliserer i nattefrost – SKAL ligge i opvarmet bygning (15–20°C) skjult under gulvniveau.", en: "Volume: 0.5 m³. Mercury fulminate crystallizes in frost — MUST stay inside a heated building (15–20°C) below floor level." }
        },
        {
            order: 3,
            title: { da: "FORSENDING GAMMA: Kortbølge-radiosender", en: "SHIPMENT GAMMA: Shortwave Radio Transmitter" },
            detail: { da: "Volumen: 0,08 m³. Skrøbelige gløderør – tåler hverken halmstøv, damp eller jordfugt. Skal låses støvtæt inde indtil kapitulationen.", en: "Volume: 0.08 m³. Fragile vacuum tubes — intolerant of straw dust, steam, or dampness. Lock away dust-tight until capitulation." }
        }
    ],
    hidingSpots: [
        { code: "2", name: { da: "DEPOT 2: Skihopbakkens redskabsskur", en: "DEPOT 2: Ski-Jump Tool Shed" }, spec: { da: "Uopvarmet bræddeskur på 1,1 m³ med utæt tag og åben haspe.", en: "Unheated 1.1 m³ plank shed with a leaky roof and unguarded latch." } },
        { code: "3", name: { da: "DEPOT 3: Laden på Nørremarksgården", en: "DEPOT 3: Barn at Nørremarksgården" }, spec: { da: "Uopvarmet, men knastørt rum under dybe lag løs halm (kapacitet over 6 m³).", en: "Unheated, bone-dry space under thick layers of loose straw (capacity > 6 m³)." } },
        { code: "4", name: { da: "DEPOT 4: Forstanderens aflåste arkivskab", en: "DEPOT 4: Principal's Locked Filing Cabinet" }, spec: { da: "Støvtæt, opvarmet stålskab (kapacitet 0,25 m³) med personlig nøgle.", en: "Dust-tight, heated steel cabinet (capacity 0.25 m³) with private key." } },
        { code: "6", name: { da: "DEPOT 6: Den Finske Badstue", en: "DEPOT 6: The Finnish Sauna" }, spec: { da: "2,5 m³ bænk-rum i træhytten, men jævnlig vanddamp og daglig elevtrafik.", en: "2.5 m³ under-bench space, but frequent steam humidity and student traffic." } },
        { code: "8", name: { da: "DEPOT 8: Bjælkelaget under Ross Sørensens seng", en: "DEPOT 8: Joist Cavity under Ross Sørensen's Bed" }, spec: { da: "Opvarmet stuetemperatur (18°C), tørt hulrum på maks. 0,9 m³ mellem gulvstrøerne.", en: "Heated room temperature (18°C), dry cavity of max 0.9 m³ between floor joists." } }
    ],
    finalManifestCode: "384",
    receiptSignoff: "RASK NIELSEN",
    validReceiptWords: ["RASK NIELSEN", "NIELSEN", "RASK"]
};
