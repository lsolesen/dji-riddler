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
        da: "Den 8. april fanger Gestapo og danske håndlangere 12 mand i Vejle! Et våbendepot i byen er i akut fare. En Ford V8-ambulance på 2,9 tons med 1,95 m akselbredde er læsset med alle våben og en radiosender – få den uset frem til Jomsborg og gem lasten på 5 minutter!",
        en: "On April 8, the Gestapo arrests 12 men in Vejle! A town weapons depot is minutes from discovery. A 2.9-ton Ford V8 ambulance (1.95m width) is loaded with all weapons and a radio transmitter — guide it unseen to Jomsborg and hide the cargo in 5 minutes!"
    },
    hints: {
        da: [
            "Trin 1: Ambulancen vejer 2,9 tons og er 1,95 m bred! Etape 1: C er patruljeret af Gestapo, B har 2,0 tons træbro (braser sammen!) -> kun A holder. Etape 2: A har lastvogne ved Helligkildevej, B er kun 1,75 m smal gangsti -> kun C går. Etape 3: A er oplyst fra vejen, C er bløde slagger -> kun B er både farbar og mørklagt!",
            "Trin 2: Match kasserne med depoterne (pas på Depot 6 og Depot 9!): Forsending Alfa (3,4 m³ stål, tåler kulde) -> Depot 3 (Nørremarksgårdens halmlade). Forsending Beta (stuetemperatur 15–20°C, fugtfølsom) -> Depot 8 (Under Ross' seng). Forsending Gamma (radiorør, støvfri lås uden spænding) -> Depot 4 (Forstanderens stålskab). Kode: 384!"
        ],
        en: [
            "Step 1: The ambulance weighs 2.9 tons and is 1.95m wide! Stage 1: C has Gestapo cars, B has a 2.0-ton bridge limit -> pick A. Stage 2: A has Wehrmacht trucks, B is a 1.75m footpath -> pick C. Stage 3: A is exposed to road patrols, C has soft cinders -> pick B!",
            "Step 2: Match shipments to depots: Shipment Alpha (3.4 m³ steel crates, frost-tolerant) -> Depot 3 (Straw barn). Shipment Beta (15–20°C indoor warmth required) -> Depot 8 (Under Ross's bed). Shipment Gamma (vacuum tubes, dust-free lock) -> Depot 4 (Principal's steel cabinet). Code: 384!"
        ]
    },
    // FASE 1: Ingen grønne/røde farvetags på skærmen! Begge spillere skal læse tallene og observationerne nøje!
    routes: [
        {
            stage: 1,
            title: { da: "Etape 1: Ud af Vejle kl. 21:10", en: "Stage 1: Leaving Vejle at 21:10" },
            resistanceChoices: [
                { id: "A", name: { da: "Rute A: Blegbanken – Nørrebrogade", en: "Route A: Blegbanken – Nørrebrogade" }, note: { da: "Bred brostensbelægning, bæreevne 8 tons, fri højde.", en: "Wide cobblestones, 8-ton load limit, full clearance." } },
                { id: "B", name: { da: "Rute B: Å-stien over Møllebroen", en: "Route B: Creek path over Mill Bridge" }, note: { da: "Skærmet af træer; gammel træbro mærket maks. 2,0 tons akseltryk.", en: "Tree-screened; old timber bridge rated max 2.0 tons." } },
                { id: "C", name: { da: "Rute C: Horsensvej op ad bakken", en: "Route C: Horsensvej up the hill" }, note: { da: "Fast asfalt, bæreevne 12 tons, hurtigste stigning ud af byen.", en: "Solid asphalt, 12-ton limit, fastest climb out of town." } }
            ],
            schoolIntel: [
                { id: "A", name: { da: "Rute A: Blegbanken – Nørrebrogade", en: "Route A: Blegbanken – Nørrebrogade" }, status: { da: "Vægteren ved Nørrebro melder mørklagt og tom gade de næste 12 min.", en: "Night watchman at Nørrebro reports dark, empty street for the next 12 mins." } },
                { id: "B", name: { da: "Rute B: Å-stien over Møllebroen", en: "Route B: Creek path over Mill Bridge" }, status: { da: "Ingen tyske vagter ved åen i aften.", en: "No German sentries posted by the creek tonight." } },
                { id: "C", name: { da: "Rute C: Horsensvej op ad bakken", en: "Route C: Horsensvej up the hill" }, status: { da: "To udrykningsvogne fra Gestapo holder med søgeprojektør midt på bakken.", en: "Two Gestapo cars are parked halfway up the hill with a searchlight." } }
            ],
            safeChoice: "A"
        },
        {
            stage: 2,
            title: { da: "Etape 2: Ind mod skovbrynet", en: "Stage 2: Approaching the Forest Edge" },
            resistanceChoices: [
                { id: "A", name: { da: "Rute A: Helligkildevejen", en: "Route A: Helligkildevej" }, note: { da: "4,5 meter bred skovvej med fast grus hele vejen.", en: "4.5m wide forest road with compacted gravel throughout." } },
                { id: "B", name: { da: "Rute B: Kilde-hulvejen", en: "Route B: Spring Hollow Path" }, note: { da: "Stengærder på begge sider med 1,70 meter fri bredde mellem pælene.", en: "Stone walls on both sides leaving 1.70m width between posts." } },
                { id: "C", name: { da: "Rute C: Markvejen om Nørremarksgården", en: "Route C: Field lane past Nørremarksgården" }, note: { da: "2,8 meter hjulspor bag høje læhegn, hårdt stampet ler.", en: "2.8m wheel track behind tall hedgerows, hard-packed clay." } }
            ],
            schoolIntel: [
                { id: "A", name: { da: "Rute A: Helligkildevejen", en: "Route A: Helligkildevej" }, status: { da: "Tyske lastvogne holder parkeret med vagtposter langs vejkanten.", en: "German military trucks parked with sentries along the roadside." } },
                { id: "B", name: { da: "Rute B: Kilde-hulvejen", en: "Route B: Spring Hollow Path" }, status: { da: "Helt øde – ingen patruljer kommer her.", en: "Completely deserted — patrols never pass through here." } },
                { id: "C", name: { da: "Rute C: Markvejen om Nørremarksgården", en: "Route C: Field lane past Nørremarksgården" }, status: { da: "Medforstander Rask Nielsen har slukket gårdlygten – fri passage.", en: "Co-principal Rask Nielsen switched off the yard lamp — clear passage." } }
            ],
            safeChoice: "C"
        },
        {
            stage: 3,
            title: { da: "Etape 3: De sidste 200 meter til Jomsborg", en: "Stage 3: Final 200 Meters to Jomsborg" },
            resistanceChoices: [
                { id: "A", name: { da: "Rute A: Hovedindkørslen foran skolen", en: "Route A: Main Driveway in Front" }, note: { da: "Bred perlegrus-allé lige til hovedtrappen.", en: "Wide gravel drive straight to the front steps." } },
                { id: "B", name: { da: "Rute B: Arbejdssporet bag Jomsborg", en: "Route B: Construction Track behind Jomsborg" }, note: { da: "2,5 meter tørt jordspor fra kloakgravningen helt hen til bagdøren.", en: "2.5m dry earth track from the sewer work right up to the back door." } },
                { id: "C", name: { da: "Rute C: Tværs over Stadion-løbebanen", en: "Route C: Across the Stadium Cinder Track" }, note: { da: "Opblødte slagger efter regnen – tunge vogne sætter sig fast i svinget.", en: "Rain-soaked loose cinders — heavy vehicles bog down on the curve." } }
            ],
            schoolIntel: [
                { id: "A", name: { da: "Rute A: Hovedindkørslen foran skolen", en: "Route A: Main Driveway in Front" }, status: { da: "Fuldt indblik fra indfaldsvejen, hvor en tysk motorcykelpatrulje cirkler.", en: "Fully visible from the approach road where a German motorcycle patrol circles." } },
                { id: "B", name: { da: "Rute B: Arbejdssporet bag Jomsborg", en: "Route B: Construction Track behind Jomsborg" }, status: { da: "Skærmet af skovkanten; Svend Aage Thomsen venter ved døren.", en: "Screened by the treeline; Principal Thomsen is waiting by the door." } },
                { id: "C", name: { da: "Rute C: Tværs over Stadion-løbebanen", en: "Route C: Across the Stadium Cinder Track" }, status: { da: "Ligger hen i totalt mørke uden tyske poster.", en: "Lies in pitch darkness with no German sentries." } }
            ],
            safeChoice: "B"
        }
    ],

    // FASE 2: Teknisk fragtseddel uden ord-match mod 5 depoter (2 fælder!)
    ambulanceCrates: [
        {
            order: 1,
            title: { da: "FORSENDING ALFA: 14 aflange træ-kasser (Udrustning til et kompagni)", en: "SHIPMENT ALPHA: 14 Long Wooden Crates (Company Gear)" },
            detail: { da: "Samlet volumen: 3,4 m³ indfedtede våben. Tåler frost ned til -10°C, men kræver et stort, tørt dække hvor lange kasser på 1,4 meter kan ligge samlet.", en: "Total volume: 3.4 m³ greased steel arms. Frost-proof down to -10°C, but requires spacious dry cover fitting 1.4m crates." }
        },
        {
            order: 2,
            title: { da: "FORSENDING BETA: 4 pakkasser med følsomme tændmidler & sprængstof", en: "SHIPMENT BETA: 4 Crates of Sensitive Detonators & Explosives" },
            detail: { da: "Volumen: 0,5 m³. Kviksølvfulminat krystalliserer i nattefrost – SKAL ligge i opvarmet bygning (15–20°C) helt skjult under gulvniveau.", en: "Volume: 0.5 m³. Mercury fulminate crystallizes in frost — MUST stay inside a heated building (15–20°C) concealed below floor level." }
        },
        {
            order: 3,
            title: { da: "FORSENDING GAMMA: Bærbar kortbølge-radiosender", en: "SHIPMENT GAMMA: Portable Shortwave Transmitter" },
            detail: { da: "Volumen: 0,08 m³. Skrøbelige gløderør – tåler hverken halmstøv, damp eller jordfugt. Må først tages frem ved tysk kapitulation og skal låses inde bag stål/træ.", en: "Volume: 0.08 m³. Fragile vacuum tubes — intolerant of straw dust, steam, or dampness. Reserved strictly for capitulation behind a dust-free lock." }
        }
    ],
    hidingSpots: [
        { code: "2", name: { da: "DEPOT 2: Skihopbakkens redskabsskur", en: "DEPOT 2: Ski-Jump Tool Shed" }, spec: { da: "Uopvarmet bræddeskur på 1,1 m³ med utæt tag og åben haspe.", en: "Unheated 1.1 m³ plank shed with a leaky roof and unguarded latch." } },
        { code: "3", name: { da: "DEPOT 3: Laden på Nørremarksgården", en: "DEPOT 3: Barn at Nørremarksgården" }, spec: { da: "Uopvarmet, men knastørt rum under dybe lag løs halm (kapacitet over 6 m³).", en: "Unheated, bone-dry space under thick layers of loose straw (capacity > 6 m³)." } },
        { code: "4", name: { da: "DEPOT 4: Forstanderens aflåste arkivskab", en: "DEPOT 4: Principal's Locked Filing Cabinet" }, spec: { da: "Støvtæt, opvarmet stålskab (kapacitet 0,25 m³) med personlig nøgle.", en: "Dust-tight, heated steel cabinet (capacity 0.25 m³) with private key." } },
        { code: "6", name: { da: "DEPOT 6: Den Finske Badstue", en: "DEPOT 6: The Finnish Sauna" }, spec: { da: "2,5 m³ bænk-rum i træhytten, men jævnlig vanddamp og daglig elevtrafik.", en: "2.5 m³ under-bench space, but frequent steam humidity and student traffic." } },
        { code: "8", name: { da: "DEPOT 8: Bjælkelaget under Ross Sørensens seng", en: "DEPOT 8: Joist Cavity under Ross Sørensen's Bed" }, spec: { da: "Opvarmet stuetemperatur (18°C), tørt hulrum på maks. 0,9 m³ mellem gulvstrøerne.", en: "Heated room temperature (18°C), dry cavity of max 0.9 m³ between floor joists." } }
    ],
    finalManifestCode: "384"
};
