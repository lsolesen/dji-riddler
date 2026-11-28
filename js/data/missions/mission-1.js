// js/data/missions/mission-1.js

export const mission1Data = {
    id: 1,
    banner: "./images/mission-1.jpg",
    classPhoto: "./images/class-photo-1944.jpg",
    title: {
        da: "M1: Indkvarteringen på Vinterholdet",
        en: "M1: Winter Term Room Allocation"
    },
    period: {
        da: "Efterår 1944 – Hovedbygningen",
        en: "Autumn 1944 – Main Building"
    },
    desc: {
        da: "9 politibetjente under jorden er netop optaget som elever på skolen – uden at kende hinanden på forhånd. Sammen med forstander Thomsen skal I placere de tre nøglefolk i 2. kompagni og Bylederens stab på de rette værelser i Hovedbygningen, uden at uindviede elever eller lærere opdager noget.",
        en: "Nine underground police officers have quietly enrolled as students without knowing one another. Alongside Principal Thomsen, place the three key men of 2nd Company and the City Leader's staff into the right rooms in the Main Building without alerting uninitiated students or staff."
    },
    hints: {
        da: [
            "Thormod ser kun elevernes hverdag på skolen; Eisfeldt kender deres hemmelige profiler. Udeluk først folk fra 5. kompagni (Eisfeldt selv og Eriksson, som går nattevagt til daggry), lærere ovre fra Jomsborg (Ross) og åbenmundede elever på flersengsstuer (Kaj Borre og Værelse 15).",
            "Værelse 12 (Forhallen, tysktalende kornet) = Holger Dencker. Værelse 18 (Bagtrappen mod skoven, sønderjysk skribent) = Ole Lind. Værelse 24 (Kvistkammeret i gavlen, skriver kladdehæfte om aftenen) = Eigil Aasberg. Skuffens formel: (Profil I × 2) + Profil II + Profil III = (12 × 2) + 18 + 24 = 66!"
        ],
        en: [
            "Thormod only sees daily school habits; Eisfeldt holds the underground profiles. Exclude 5th Company night-surveillance policemen (Eisfeldt & Eriksson), Jomsborg staff (Ross), and talkative students or shared dorms (Kaj Borre & Room 15).",
            "Room 12 (Front hall, fluent German ex-cadet) = Holger Dencker. Room 18 (Back stairs to woods, South Jutland typist) = Ole Lind. Room 24 (Secluded gable room, writes nightly notebooks) = Eigil Aasberg. Drawer formula: (Profile I × 2) + Profile II + Profile III = (12 × 2) + 18 + 24 = 66!"
        ]
    },
    portraits: [
        {
            id: "aasberg",
            selectable: true,
            nameOnBoard: "Eigil Aasberg",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Ivrig ung gymnast med jysk tonefald. Sidder næsten hver aften bøjet over sit eget tykke kladdehæfte med fyldepen, når de andre er gået til ro.",
                en: "Eager young gymnast from Jutland. Sits almost every evening bent over a thick personal notebook with his fountain pen after others go to sleep."
            }
        },
        {
            id: "thomsen",
            selectable: false,
            nameOnBoard: "Svend Aage Thomsen",
            roleBadge: { da: "Forstanderboligen", en: "Principal's Residence" },
            visualNote: {
                da: "Skolens grundlægger og forstander. Bor fast med sin hustru Ingrid og børnene i forstanderboligen.",
                en: "Founder and Principal of the school. Lives permanently with his wife Ingrid and their children in the Principal's residence."
            }
        },
        {
            id: "dencker",
            selectable: true,
            nameOnBoard: "Holger Dencker",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Rank holdning, præcis i vendingerne og naturlig autoritet på gymnastikgulvet. Læser tyske aviser uden ordbog i læsestuen.",
                en: "Military bearing, crisp movements, and natural authority on the gym floor. Reads German newspapers effortlessly in the reading room."
            }
        },
        {
            id: "eisfeldt_ref",
            selectable: true,
            nameOnBoard: "Willy Eisfeldt",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Rolig, lidt ældre elev med skarpt blik. Følges ofte lavmælt med de samme otte bestemte holdkammerater efter aftensang.",
                en: "Calm, slightly older student with an observant gaze. Often speaks quietly with the exact same eight fellow students after evening song."
            }
        },
        {
            id: "eriksson",
            selectable: true,
            nameOnBoard: "Eriksson",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Stilfærdig elev, hvis støvler ofte er våde af bysnavs og dug kl. 5 om morgenen. Sover tungt i fritimerne op ad formiddagen.",
                en: "Quiet student whose boots are often damp with town mud and dew at 5 AM. Sleeps heavily during free periods before noon."
            }
        },
        {
            id: "lind",
            selectable: true,
            nameOnBoard: "Ole Lind",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Tilflytter med tydelig sønderjysk dialekt. Hurtig på ti-fingersystem ved skrivemaskinen og cykler jævnligt mod Vejle ad skovstien.",
                en: "Newcomer with a distinct South Jutland accent. Fast touch-typist who frequently cycles toward Vejle via the forest path."
            }
        },
        {
            id: "ross",
            selectable: true,
            nameOnBoard: "Jens Ross Sørensen",
            tag: { da: "Fast stab • Skolen", en: "Faculty • School" },
            visualNote: {
                da: "Pligtopfyldende underviser i højskolefag og idræt. Meget ordentlig med sine ting og glad for sin nattero overalt på skolen.",
                en: "Conscientious folk high school teacher. Meticulous with his belongings and deeply values undisturbed night sleep."
            }
        },
        {
            id: "borre",
            selectable: true,
            nameOnBoard: "Kaj Borre Rasmussen",
            tag: { da: "Elev • Vinterholdet", en: "Student • Winter Term" },
            visualNote: {
                da: "Vellidt og snakkesalig fynbo i idrætstrøje. Fortæller vidt og bredt ved langbordet om alt og alle, han ser på gangene.",
                en: "Popular, talkative student in an athletic jersey. Chats openly at the dining hall table about everything and everyone he sees in the corridors."
            }
        }
    ],
    roomsToFill: [
        {
            roomId: "r12",
            roomNumber: 12,
            label: { da: "Værelse 12 – Forhallen", en: "Room 12 – Front Hall" },
            sub: { da: "Lige ved hoveddøren og telefonen. Man møder straks enhver uanmeldt patrulje.", en: "Right beside the main door and telephone. First to greet any unannounced patrol." },
            correctSuspect: "dencker"
        },
        {
            roomId: "r15",
            roomNumber: 15,
            label: { da: "Værelse 15 – Gårdspladsen (4-mandsstue)", en: "Room 15 – Courtyard (4-berth dorm)" },
            sub: { da: "Store stuevinduer ud mod indkørslen; deles med tre almindelige vinterelever.", en: "Large ground-floor windows facing the driveway; shared with three regular students." },
            correctSuspect: null
        },
        {
            roomId: "r18",
            roomNumber: 18,
            label: { da: "Værelse 18 – Bagtrappen", en: "Room 18 – Back Stairway" },
            sub: { da: "Skjult udgang direkte mod Nørreskovens stier uden udsyn fra vejen.", en: "Hidden exit straight to Nørreskoven's trails, unseen from the road." },
            correctSuspect: "lind"
        },
        {
            roomId: "r24",
            roomNumber: 24,
            label: { da: "Værelse 24 – Kvistkammeret i gavlen", en: "Room 24 – Secluded Gable Room" },
            sub: { da: "Lille aflåseligt enkeltværelse med skrivebord langt fra sovesalene.", en: "Small lockable single room with a desk far from the dormitories." },
            correctSuspect: "aasberg"
        }
    ],
    dossiers: [
        {
            code: "PROFIL I",
            title: { da: "Kompagnichef (2. Kompagni)", en: "Company Commander (2nd Company)" },
            intel: {
                da: "Tidligere kornet i hæren, som behersker tysk på modersmålsniveau. Skal indkvarteres helt fremme ved hovedindgangen som værn ved uventede tyske besøg.",
                en: "Former army Cornet fluent in German. Must be quartered right by the main entrance as a buffer in case of sudden German visits."
            }
        },
        {
            code: "PROFIL II",
            title: { da: "Bylederens Sekretær (Under dæknavn)", en: "City Leader's Secretary (Under Alias)" },
            intel: {
                da: "Eftersøgt journalist og sabotør, hvis gruppe i Sønderjylland netop er revet op af Gestapo. Må aldrig ses fra indkørsel eller gårdsplads og kræver direkte smutvej til skoven.",
                en: "Wanted journalist and saboteur whose Southern Jutland group was torn apart by the Gestapo. Must never be visible from the courtyard and requires direct forest access."
            }
        },
        {
            code: "PROFIL III",
            title: { da: "Ordonnans med farlig vane", en: "Courier with a Dangerous Habit" },
            intel: {
                da: "Ung jyde i 2. kompagni, som desværre fører dagbog over alt, hvad han er med til. Skal bo helt alene bag låst dør, så ingen snakkesalige medelever ser hans optegnelser.",
                en: "Young Jutlander in 2nd Company who carelessly writes a diary of his activities. Must live strictly alone behind a locked door away from talkative classmates."
            }
        },
        {
            code: "SIKKERHEDSNOTAT",
            title: { da: "Hvem der IKKE må flyttes ind her", en: "Who Must NOT Be Placed Here" },
            intel: {
                da: "Politigruppen i 5. kompagni (de natlige skyggere i byen og deres gruppeleder) har allerede egne kvarterer. Lærerstaben bor ovre på Jomsborg, og flersengsstuer med uindviede elever er bandlyst!",
                en: "5th Company's police intelligence unit (the night-shift town trackers and their leader) already have separate quarters. Faculty live over at Jomsborg, and shared dorms with regular students are strictly off-limits!"
            }
        }
    ],
    drawerFormulaNote: {
        da: "Skuffens kodelås beregnes som: (Værelsesnr. for Profil I × 2) + Værelsesnr. for Profil II + Værelsesnr. for Profil III",
        en: "Drawer cipher formula: (Room # of Profile I × 2) + Room # of Profile II + Room # of Profile III"
    },
    safeSumCode: "66",
    validFinalWords: ["HANS PETER JENSEN", "H. P. JENSEN", "HP JENSEN"],
    revealedIdentityDisplay: "HANS PETER JENSEN"
};
