// js/data/missions/mission-1.js

export const mission1Data = {
    id: 1,
    banner: "./images/mission-1.jpg",
    classPhoto: "./images/class-photo-1944.jpg",
    title: {
        da: "M1: Indkvarteringen i Hovedbygningen",
        en: "M1: Quartering in the Main Building"
    },
    period: {
        da: "Efterår 1944 – Hovedbygningen",
        en: "Autumn 1944 – Main Building"
    },
    desc: {
        da: "Efteråret 1944 er politiet gået under jorden, og 9 politibetjente samt eftersøgte modstandsfolk gemmer sig som elever på Vinterholdet ved Nørreskoven. Fordel de rette mænd på Hovedbygningens værelser – og kobl dæknavn og nøglelås i forstanderens kartotek, så »Ole Lind« trygt kan træde ind i dækrollen.",
        en: "Autumn 1944: with the police underground, 9 policemen and wanted resistance members conceal themselves as Winter Term students by Nørreskoven. Place the right men into the Main Building's rooms — and match alias and key lock in the Principal's card index so 'Ole Lind' can step safely into his cover."
    },
    helpSections: {
        da: [
            {
                id: "m1_t1",
                title: "Trin 1: Værelsesfirkanten",
                hint1: "Begynd med FRASORTERING hos Eisfeldt: Hvem tilhører politigruppen under efterretningstjenesten (natlig skygning i byen), hvem er fast højskolelærer ved Jomsborg, og hvilken stue deles med almindelige elever?",
                hint2: "Match de tre poster én for én: Hvem læser tysk ubesværet (Forhallen), hvem har sønderjysk dialekt og cykler ad skovstien (Bagtrappen), og hvem skriver kladdehæfte om aftenen (Kvistkammeret)?",
                solution: "Vær. 12 = Holger Dencker • Vær. 15 = Tomt • Vær. 18 = Ole Lind • Vær. 24 = Eigil Aasberg."
            },
            {
                id: "m1_t2",
                title: "Trin 2: Nøglelåsen & Protokollen",
                hint1: "Eisfeldt skal lægge værelsesnumrene sammen for de 3 indkvarterede mænd (det tomme 4-mandsværelse tæller ikke med).",
                hint2: "Når Eisfeldt drejer nøglen med summen af de tre værelser, dukker det virkelige borgerlige navn bag dæknavnet »Ole Lind« frem til Thormods protokol.",
                solution: "Nøglelås hos Eisfeldt: 12 + 18 + 24 = 54 ➔ Borgerligt navn hos Thormod: HANS PETER JENSEN."
            }
        ],
        en: [
            {
                id: "m1_t1",
                title: "Step 1: The Room Square",
                hint1: "Start with Eisfeldt's exclusion note: Who belongs to the police intelligence group (night surveillance in town), who is regular Jomsborg faculty, and which room is shared with regular students?",
                hint2: "Match the three posts one by one: Who reads German effortlessly (Front Hall), who has a South Jutland accent by the forest path (Back Stairs), and who writes nightly notebooks (Gable Loft)?",
                solution: "Rm 12 = Holger Dencker • Rm 15 = Empty • Rm 18 = Ole Lind • Rm 24 = Eigil Aasberg."
            },
            {
                id: "m1_t2",
                title: "Step 2: Key Lock & Register",
                hint1: "Eisfeldt adds up the room numbers of the 3 quartered men (excluding the vacant 4-berth dorm).",
                hint2: "Turning the key with that sum reveals the real civilian name behind the alias 'Ole Lind' for Thormod's register.",
                solution: "Key lock for Eisfeldt: 12 + 18 + 24 = 54 ➔ Civilian name for Thormod: HANS PETER JENSEN."
            }
        ]
    },
    hints: {
        da: [
            "Udeluk først politigruppen under efterretningstjenesten (Eisfeldt selv og Eriksson, som går i natlig skygning til daggry), lærere ovre fra Jomsborg (Ross) og snakkesalige elever eller flersengsstuer (Kaj Borre og Værelse 15).",
            "Vær. 12 (Forhallen, tysktalende kornet) = Holger Dencker. Vær. 18 (Bagtrappen mod skoven, sønderjysk skribent) = Ole Lind. Vær. 24 (Kvistkammeret i gavlen, skriver kladdehæfte om aftenen) = Eigil Aasberg. Nøglesummen: Vær. 12 + Vær. 18 + Vær. 24 = 54 (og dæknavnets borgerlige navn er HANS PETER JENSEN)."
        ],
        en: [
            "First exclude the police intelligence night-surveillance officers (Eisfeldt & Eriksson), Jomsborg faculty (Ross), and talkative students or shared dorms (Kaj Borre & Room 15).",
            "Rm 12 (Front hall, fluent German ex-cadet) = Holger Dencker. Rm 18 (Back stairs to woods, South Jutland writer) = Ole Lind. Rm 24 (Secluded gable room, writes nightly notebook) = Eigil Aasberg. Key sum: Rm 12 + Rm 18 + Rm 24 = 54 (and the true civilian name is HANS PETER JENSEN)."
        ]
    },
    portraits: [
        {
            id: "aasberg",
            selectable: true,
            nameOnBoard: "Eigil Aasberg",
            shortName: "Aasberg",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Ung gymnast fra Jylland. Skriver næsten hver aften i sit eget tykke kladdehæfte, når de andre er gået til ro.",
                en: "Young Jutland gymnast. Writes almost every evening in his own thick notebook after lights out."
            }
        },
        {
            id: "thomsen",
            selectable: false,
            nameOnBoard: "Svend Aage Thomsen",
            shortName: "Thomsen",
            roleBadge: { da: "Forstanderboligen", en: "Principal's Residence" },
            visualNote: {
                da: "Forstander for skolen. Bor fast med sin familie i forstanderboligen.",
                en: "Principal of the school. Lives permanently with his family in the Principal's residence."
            }
        },
        {
            id: "dencker",
            selectable: true,
            nameOnBoard: "Holger Dencker",
            shortName: "Dencker",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Rank holdning og klar kommando. Læser tyske aviser ubesværet i læsestuen.",
                en: "Crisp bearing and clear command. Reads German newspapers effortlessly in the reading room."
            }
        },
        {
            id: "eisfeldt_ref",
            selectable: true,
            nameOnBoard: "Willy Eisfeldt",
            shortName: "Eisfeldt",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Rolig elev med skarpt overblik. Følges lavmælt med en fast kreds af holdkammerater efter aftensang.",
                en: "Calm student with sharp situational awareness. Speaks quietly with a fixed circle of classmates after evening song."
            }
        },
        {
            id: "eriksson",
            selectable: true,
            nameOnBoard: "Eriksson",
            shortName: "Eriksson",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Stilfærdig elev med mudrede støvler kl. 5 om morgenen. Sover tungt i formiddagstimerne.",
                en: "Quiet student with muddy boots at 5 AM. Sleeps heavily during morning free periods."
            }
        },
        {
            id: "lind",
            selectable: true,
            nameOnBoard: "Ole Lind",
            shortName: "Ole Lind",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Sønderjysk dialekt og hurtig ved skrivemaskinen. Cykler jævnligt mod Vejle ad skovstien.",
                en: "South Jutland accent and fast on the typewriter. Cycles regularly toward Vejle along the forest path."
            }
        },
        {
            id: "ross",
            selectable: true,
            nameOnBoard: "Jens Ross Sørensen",
            shortName: "Ross",
            tag: { da: "Fast stab • Skolen", en: "Faculty • School" },
            visualNote: {
                da: "Underviser i højskolefag og idræt. Meget ordentlig med sine ting og glad for sin nattero.",
                en: "Faculty teacher in folk high school subjects and sports. Meticulous with belongings and values quiet nights."
            }
        },
        {
            id: "borre",
            selectable: true,
            nameOnBoard: "Kaj Borre Rasmussen",
            shortName: "Kaj Borre",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Snakkesalig elev i idrætstrøje. Fortæller åbent ved langbordet om alt, hvad han ser på gangene.",
                en: "Talkative student in an athletic jersey. Chats openly at the dining table about everything he sees."
            }
        }
    ],
    roomsGrid: [
        {
            roomId: "r12",
            roomNumber: 12,
            shortLabel: { da: "Vær. 12 • Forhallen", en: "Rm 12 • Front Hall" },
            label: { da: "Værelse 12 – Forhallen", en: "Room 12 – Front Hall" },
            sub: { da: "Lige ved hoveddøren og telefonen; første møde med uanmeldte besøg.", en: "Right by the front door and phone; first contact for unannounced visitors." },
            correctSuspect: "dencker"
        },
        {
            roomId: "r15",
            roomNumber: 15,
            shortLabel: { da: "Vær. 15 • Gårdsplads", en: "Rm 15 • Courtyard" },
            label: { da: "Værelse 15 – Gårdspladsen (4-mandsstue)", en: "Room 15 – Courtyard (4-berth dorm)" },
            sub: { da: "Udsyn fra stuevinduerne mod indkørslen; deles med tre almindelige elever.", en: "Ground-floor windows facing the driveway; shared with three regular students." },
            correctSuspect: null
        },
        {
            roomId: "r18",
            roomNumber: 18,
            shortLabel: { da: "Vær. 18 • Bagtrappen", en: "Rm 18 • Back Stairs" },
            label: { da: "Værelse 18 – Bagtrappen", en: "Room 18 – Back Stairway" },
            sub: { da: "Skjult udgang direkte mod Nørreskovens stier uden indblik fra vejen.", en: "Hidden exit straight to Nørreskoven's trails, unseen from the road." },
            correctSuspect: "lind"
        },
        {
            roomId: "r24",
            roomNumber: 24,
            shortLabel: { da: "Vær. 24 • Kvistkammer", en: "Rm 24 • Gable Loft" },
            label: { da: "Værelse 24 – Kvistkammeret i gavlen", en: "Room 24 – Secluded Gable Room" },
            sub: { da: "Lille enkeltværelse med skrivebord, afskærmet fra de store sovesale.", en: "Small single room with a desk, tucked away from the dormitories." },
            correctSuspect: "aasberg"
        }
    ],
    dossiers: [
        {
            code: "POST I",
            title: { da: "Forpost ved hoveddøren", en: "Front-Door Outpost" },
            intel: {
                da: "Kræver en rank, tysktalende tidligere kornet, der kan tage imod ved hovedindgangen, hvis tyske folk dukker op.",
                en: "Requires a composed, German-speaking former cornet stationed by the front entrance in case Germans arrive."
            }
        },
        {
            code: "POST II",
            title: { da: "Dæknavnet »Ole Lind«", en: "Cover Alias 'Ole Lind'" },
            intel: {
                da: "Eftersøgt sønderjysk skribent og sabotør, som ikke må ses fra indkørsel eller gårdsplads og har brug for hurtig vej ud mod skovstierne.",
                en: "Wanted South Jutland writer and saboteur who must stay out of sight from the driveway and have quick access to the forest paths."
            }
        },
        {
            code: "POST III",
            title: { da: "Eneplads til skribenten", en: "Solo Quarters for the Note-Taker" },
            intel: {
                da: "Ung jyde på Vinterholdet, som skriver aftennotater i sit kladdehæfte. Skal have et roligt enkeltværelse væk fra snakkesalige holdkammerater.",
                en: "Young Jutlander in the Winter Term who keeps nightly notes. Needs a quiet single room away from talkative classmates."
            }
        },
        {
            code: "FRASORTERING",
            title: { da: "Hold ude af værelserne", en: "Keep Out of These Rooms" },
            intel: {
                da: "Politigruppen under efterretningstjenesten (natlig skygning i byen) og faste lærere ved Jomsborg skal ikke flyttes ind her – og 4-mandsstuen mod gårdspladsen står tom for hemmelige folk.",
                en: "Police intelligence officers (night surveillance in town) and regular Jomsborg faculty do not move in here — and the 4-berth courtyard room stays vacant for covert men."
            }
        }
    ],
    keyLockNote: {
        da: "Forstanderens nøglelås: Læg værelsesnumrene sammen for de 3 indkvarterede mænd (Vær. 12 + Vær. 18 + Vær. 24) og kobl det med dæknavnet »Ole Lind«.",
        en: "Principal's key lock: Add the room numbers of the 3 quartered men (Rm 12 + Rm 18 + Rm 24) and pair it with the alias 'Ole Lind'."
    },
    keySumCode: "54",
    validFinalWords: ["HANS PETER JENSEN", "H. P. JENSEN", "HP JENSEN"],
    revealedIdentityDisplay: "HANS PETER JENSEN"
};
