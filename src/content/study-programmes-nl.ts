// Textes néerlandais de la page /preparer et de la section « Au programme » de l'accueil.
import type { ProgrammesLanguage } from "./study-programmes-i18n";

export const NL: ProgrammesLanguage = {
  ui: {
    metaTitle: (n) => `Literatuurexamen voorbereiden: leeslijsten uit ${n} landen`,
    metaDescription: (n) => `Leeslijsten voor literatuur uit ${n} landen, met de bron van elke lijst, gratis leerroutes en rechtenvrije boeken om online te lezen.`,
    crumb: "Examen voorbereiden",
    eyebrow: "Gratis leren, zonder account",
    h1: "Ik bereid mijn literatuurexamen voor",
    lead: "Kies je land en je niveau, en daarna het werk op je lijst. Bij elk rechtenvrij boek helpt de leerroute je om de hele tekst in je eigen tempo te lezen, controleert of je hem begrijpt en laat je oefenen voor het examen. Elk antwoord in de quiz en elk citaat verwijst naar de juiste pagina van het boek, dat je hier gratis kunt lezen.",
    count: (n) => `${n} volledige leerroutes online, meer in voorbereiding.`,
    toc: "Leeslijsten",
    source: "Bron van de lijst:",
    study: "Dit boek instuderen",
    read: "Boek lezen",
    soon: "Leerroute volgt binnenkort",
    protectedWork: "Nog beschermd: lees het in je eigen uitgave",
    outro: "Leeslijsten veranderen van jaar tot jaar: controleer altijd die van je school. Ontbreekt er een werk of is een lijst veranderd?",
    outroLink: "Schrijf ons",
    sep: ": ",
  },
  inLanguage: {
    fr: "in het Frans",
    en: "in het Engels",
    pt: "in het Portugees",
    de: "in het Duits",
    it: "in het Italiaans",
    es: "in het Spaans",
  },
  home: {
    eyebrow: "Leeslijsten",
    title: "De boeken van je literatuurlessen",
    lead: "Kies een land, open het werk en lees het helemaal. Als de leerroute klaar is, oefen je met een quiz die verwijst naar de pagina in het boek.",
    study: "Instuderen",
    soon: "Leerroute volgt binnenkort",
    read: "Boek lezen",
    report: "Staat er een fout in een lijst of heb je een klacht?",
    reportLink: "Laat het ons weten",
    reportSubject: "Klacht: onderdeel Leeslijsten",
    countries: "Land",
    levels: "Niveau",
    stages: { all: "Alle niveaus", college: "Onderbouw", lycee: "Bovenbouw", universite: "Universiteit" },
    source: "Bron:",
    unsourced: "Selectie ter oriëntatie: controleer de lijst van je school.",
    live: "{shown} van {total} werken getoond voor {country}",
    more: "Hele lijst bekijken: {country}",
    shown: "{shown} van {total} werken",
  },
  texts: {
    "bac-france-2027": {
      country: "Frankrijk",
      title: "Bac de français 2027",
      level: "Voorlaatste jaar van het lycée, algemene en technologische richting",
      intro:
        "Het programma van het vervroegde examen Frans telt twaalf werken, verdeeld over vier thema's. De leerroutes bij deze boeken zijn in het Frans, net als het examen.",
    },
    "college-france": {
      country: "Frankrijk",
      title: "Collège: vaak gelezen klassiekers",
      level: "11 tot 15 jaar",
      intro:
        "Op het Franse collège bestaat geen verplichte lijst: het leerplan noemt thema's en elke docent kiest de boeken. Hier staan rechtenvrije klassiekers die vaak in de klas worden gelezen, volledig en in het Frans.",
    },
    "college-maroc": {
      country: "Marokko",
      title: "Collège: sprookjes, toneel en verhalen",
      level: "De drie jaren van het collège",
      intro:
        "Op het Marokkaanse collège bestaat geen vaste boekenlijst: Frans wordt vooral met leerboeken geleerd. Deze rechtenvrije teksten passen bij de behandelde genres (toneel, verhaal) en bereiden voor op het lycée.",
    },
    "maroc-tronc-commun": {
      country: "Marokko",
      title: "Tronc commun",
      level: "Eerste jaar van het Marokkaanse lycée",
      intro:
        "De Franse werken van het eerste jaar: realistische of fantastische verhalen uit de 19e eeuw en een komedie van Molière. De teksten zijn kort en geschikt om samenvatten en tekstuitleg te oefenen.",
    },
    "maroc-1-bac": {
      country: "Marokko",
      title: "1e jaar van het baccalauréat",
      level: "Marokkaans lycée, regionaal examen Frans",
      intro:
        "Voor het regionale examen worden drie volledige werken gelezen. Slechts één ervan is rechtenvrij en staat hier compleet: de tekst van Victor Hugo tegen de doodstraf.",
    },
    "maroc-2-bac": {
      country: "Marokko",
      title: "2e jaar van het baccalauréat",
      level: "Marokkaans lycée",
      intro:
        "In het tweede jaar van het baccalauréat lezen de leerlingen een filosofisch verhaal uit de verlichting en een grote realistische roman, met daarnaast een hedendaagse Marokkaanse tekst.",
    },
    "universite-maroc": {
      country: "Marokko",
      title: "Universiteit: Franse studies",
      level: "Bacheloropleiding, letterenfaculteiten",
      intro:
        "Aan de universiteit bestaat geen landelijke lijst: elke docent kiest de werken. Ter oriëntatie staan hier grote romans uit de 19e eeuw die vaak voor de bachelor worden genoemd, in volledige tekst.",
    },
    "gcse-english-literature": {
      country: "Verenigd Koninkrijk",
      title: "GCSE English Literature",
      level: "14 tot 16 jaar, AQA-lijst met 19e-eeuwse romans",
      intro:
        "Voor het GCSE van AQA lees je één roman uit de 19e eeuw, gekozen uit een lijst van zeven. Ze zijn allemaal rechtenvrij. De leerroutes zijn in het Engels, net als het examen.",
    },
    "a-level-french": {
      country: "Verenigd Koninkrijk",
      title: "A-level French: Franse literatuur",
      level: "16 tot 18 jaar, Frans als vreemde taal",
      intro:
        "Hier worden Franse werken in het Frans gelezen: twee teksten, of een tekst en een film, uit de lijst van het examen (AQA of Edexcel). Je vindt hier de rechtenvrije teksten met een leerroute in het Frans, en enkele werken die nog beschermd zijn.",
      sourceLabel: "lijst met werken voor A-level French, AQA (in het Engels)",
    },
    "leaving-cert-irlande": {
      country: "Ierland",
      title: "Leaving Certificate English 2027",
      level: "Laatste jaar van de Ierse middelbare school",
      intro:
        "Eén werk wordt afzonderlijk bestudeerd en drie andere worden met elkaar vergeleken. Dit zijn de teksten van de lijst van 2027 die volledig en in het Engels beschikbaar zijn.",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027 (in het Engels)",
    },
    "portugal-10-ano": {
      country: "Portugal",
      title: "Português: 10.º ano",
      level: "Eerste jaar van de bovenbouw",
      intro:
        "Op de leeslijst van het 10e schooljaar staat het epos van Camões, dat je hier in het Portugees kunt lezen.",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano (DGE, maart 2026, in het Portugees)",
    },
    "portugal-11-ano": {
      country: "Portugal",
      title: "Português: 11.º ano",
      level: "Tweede jaar van de bovenbouw",
      intro:
        "Toneel, roman en poëzie uit de 19e eeuw. Bij sommige auteurs kiest de klas één van drie werken.",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano (DGE, maart 2026, in het Portugees)",
    },
    "abitur-allemagne": {
      country: "Duitsland",
      title: "Abitur Deutsch 2026 tot 2028",
      level: "Bovenbouw, gemeenschappelijke werken van verschillende deelstaten",
      intro:
        "Voor het Abitur van 2026 tot 2028 zijn de gemeenschappelijke werken een blijspel van Kleist en een roman van Jenny Erpenbeck. Het blijspel is rechtenvrij en staat hier in het Duits. Deze uitgave bevat niet de versie van het twaalfde toneel die ‘Variant’ heet en die ook voor het examen nodig is: lees die in je schooluitgave.",
      sourceLabel: "brief van het Beierse ministerie van Onderwijs over de gemeenschappelijke werken",
    },
    "italie-licei": {
      country: "Italië",
      title: "Liceo: lettere italiane",
      level: "Italiaanse middelbare school",
      intro:
        "De ‘Indicazioni nazionali’ voor de licei schrijven in de eerste twee jaren I promessi sposi van Manzoni voor en in de laatste drie jaren de Commedia van Dante. Beide werken staan hier in het Italiaans.",
      sourceLabel: "Indicazioni nazionali, D.M. 211 van 2010 (in het Italiaans)",
    },
    "espagne-pau-catalogne-2027": {
      country: "Spanje",
      title: "PAU 2027, Literatura castellana (Catalonië)",
      level: "Einde van het bachillerato, toegang tot de universiteit",
      intro:
        "Catalonië publiceert elk jaar de leeslijst voor het examen Literatura castellana. In 2027 vervangen Fuenteovejuna en Romancero gitano de werken La vida es sueño en Luces de bohemia. Voor vijf van de zes werken is er hier een leerroute in het Spaans.",
      sourceLabel: "leeslijst PAU 2027, Generalitat de Catalunya (pdf, in het Catalaans)",
    },
    "espagne-pau-baleares-2027": {
      country: "Spanje",
      title: "PAU 2027, Lengua Castellana y Literatura II (Balearen)",
      level: "Einde van het bachillerato, toegang tot de universiteit",
      intro:
        "De universiteit van de Balearen stelt werken voor voor het gemeenschappelijke examen Spaans. Op de lijst staan ook gedichten van Machado, Salinas, Lorca, Cernuda, Figuera en González.",
      sourceLabel: "voorgestelde werken PAU 2027, Universitat de les Illes Balears (pdf, in het Spaans)",
    },
    "espagne-pau-pays-basque-2027": {
      country: "Spanje",
      title: "PAU 2027, Lengua Castellana y Literatura II (Baskenland)",
      level: "Einde van het bachillerato, toegang tot de universiteit",
      intro:
        "In Baskenland zijn drie werken verplicht: een roman, een toneelstuk en een keuze van gedichten. Het examen gaat over twee van de drie.",
      sourceLabel: "presentatie van het examen PAU 2027, Universiteit van Baskenland (pdf, in het Spaans)",
    },
    "espagne-pau-canaries-2027": {
      country: "Spanje",
      title: "PAU 2027, Lengua Castellana y Literatura II (Canarische Eilanden)",
      level: "Einde van het bachillerato, toegang tot de universiteit",
      intro:
        "De officiële bloemlezing van de Canarische Eilanden noemt voor elk genre en elke periode meerdere titels. Dit zijn de bekendste. Je school vertelt je welke je leest.",
      sourceLabel: "Antología literaria PAU 2027, Gobierno de Canarias (pdf, in het Spaans)",
    },
    "espagne-bachibac-2027": {
      country: "Spanje",
      title: "Bachibac 2027 en 2028: Franse literatuur",
      level: "Einde van het bachillerato, Spaans-Frans dubbeldiploma",
      intro:
        "Voor het Bachibac wordt Franse literatuur in het Frans gelezen. Voor 2027 en 2028 heeft de overheid het thema identiteit en twee recentere romans vastgelegd. Die zijn nog beschermd en kunnen hier niet worden aangeboden.",
      sourceLabel: "besluit van 17 juli 2026, Boletín Oficial del Estado (pdf, in het Spaans)",
    },
    "malte-am-italien-2027": {
      country: "Malta",
      title: "MATSEC Advanced, Italiaans 2027",
      level: "Einde van de middelbare school",
      intro:
        "Het examen Italiaans op gevorderd niveau gaat uit van een selectie teksten van Dante tot Pirandello. Drie van de genoemde werken staan hier volledig: het programma vermeldt welke zangen, gedichten en fragmenten je moet voorbereiden.",
      sourceLabel: "programma AM Italian 2027, Universiteit van Malta (pdf, in het Engels en Italiaans)",
    },
    "australie-vce-2027": {
      country: "Australië",
      title: "VCE 2027, English en Literature (Victoria)",
      level: "Laatste schooljaar (Year 12)",
      intro:
        "Dit zijn lijsten van de deelstaat Victoria, waaruit elke school kiest. De andere Australische deelstaten hebben hun eigen lijsten. Je vindt hier de rechtenvrije teksten in het Engels; recente teksten zijn beschermd en ontbreken.",
      sourceLabel: "VCE Literature Text List 2027, VCAA (Word-document, in het Engels)",
    },
    "afrique-ouest-wassce-2030": {
      country: "West-Afrika",
      title: "WASSCE 2026 tot 2030, Literature-in-English",
      level: "Nigeria, Ghana, Sierra Leone, Gambia en Liberia",
      intro:
        "Voor deze vijf landen geldt één lijst van de West-Afrikaanse examenraad (WAEC). Het stuk van Shakespeare is rechtenvrij, de meeste andere teksten zijn beschermd.",
      sourceLabel: "officiële lijst WAEC 2026-2030 (pdf, in het Engels)",
    },
    "ecosse-english-2026": {
      country: "Verenigd Koninkrijk",
      title: "Schotland: National 5 en Higher English",
      level: "Einde van de middelbare school, Schotse teksten",
      intro:
        "Schotland heeft een eigen lijst met Schotse teksten, die voor de examens vanaf 2026 is vernieuwd. De roman van Stevenson staat op beide niveaus.",
      sourceLabel: "Scottish texts for National 5 and Higher English (pdf, in het Engels)",
    },
    "etats-unis-ap-literature": {
      country: "Verenigde Staten",
      title: "AP English Literature",
      level: "Einde van de Amerikaanse high school",
      intro:
        "Selectie ter oriëntatie: in de Verenigde Staten bestaat geen landelijke lijst en bij het AP-examen is de keuze van de werken vrij. Dit zijn rechtenvrije klassiekers in het Engels die vaak in de opgaven worden voorgesteld. De lijst van je docent gaat altijd voor.",
      sourceLabel: "AP Literature Reading List, PrepScholar (oefensite, niet officieel, in het Engels)",
    },
    "canada-cegep-quebec": {
      country: "Canada",
      title: "Cégep in Quebec: Frans en literatuur",
      level: "Na de middelbare school, gemeenschappelijke cursussen Frans",
      intro:
        "Selectie ter oriëntatie: op het cégep kiest elke docent de werken van de cursus. Dit zijn Franse klassiekers en een roman uit Quebec, rechtenvrij en in het Frans. Kijk in het programma van je cursus.",
    },
    "bresil-fuvest": {
      country: "Brazilië",
      title: "Fuvest: verplichte werken",
      level: "Toelatingsexamen van de Universiteit van São Paulo",
      intro:
        "Fuvest kondigt de verplichte werken enkele jaren van tevoren aan. Twee rechtenvrije romans van Machado de Assis staan op de lijsten en zijn hier in het Portugees te lezen. De recentere werken van deze lijsten zijn beschermd en ontbreken.",
      sourceLabel: "aankondiging van de lijsten, Jornal da USP (in het Portugees)",
    },
    "pologne-matura": {
      country: "Polen",
      title: "Matura, język polski: buitenlandse werken",
      level: "Einde van de Poolse middelbare school",
      intro:
        "De verplichte werken van de matura zijn vooral Poolse boeken, die wij nog niet hebben. Dit zijn de buitenlandse werken van de lijst die op deze site staan, in het Frans of Engels. In Polen worden ze in vertaling gelezen.",
      sourceLabel: "officiële examengids, CKE (pdf, in het Pools)",
    },
    "suisse-maturite-professionnelle": {
      country: "Zwitserland",
      title: "Beroepsmaturiteit: federaal examen Frans",
      level: "Federaal examen voor de beroepsmaturiteit",
      intro:
        "De officiële lijst bevat tientallen werken, waaruit je zelf kiest. Dit zijn de werken die je op deze site kunt instuderen, en een toneelstuk uit de 20e eeuw dat nog beschermd is. De volledige lijst en de regels vind je via de link.",
      sourceLabel: "officiële lijst van literaire werken, SEFRI (pdf, in het Frans)",
    },
    "senegal-terminale": {
      country: "Senegal",
      title: "Frans in het eindexamenjaar",
      level: "Laatste schooljaar, richtingen L en S",
      intro:
        "Voor elk genre leest de klas één Frans en één Afrikaans werk uit de lijst. De rechtenvrije Franse werken hebben hier een leerroute. De Afrikaanse werken zijn nog beschermd: lees ze in je eigen uitgave.",
      sourceLabel: "leerplan Frans voor het eindexamenjaar, Office du bac (pdf, in het Frans)",
    },
    "cambridge-o-level-2027": {
      country: "Internationaal",
      title: "Cambridge O Level: Literature in English (2010)",
      level: "Examen 2027, rond 16 jaar",
      intro:
        "Dit diploma wordt in veel landen behaald. Elke school kiest haar teksten uit de lijst. Dit zijn de drie rechtenvrije klassiekers van de lijst van 2027 en enkele werken die nog beschermd zijn.",
      sourceLabel: "leerplan 2027, Cambridge International (pdf, in het Engels)",
    },
    "cambridge-a-level-2027": {
      country: "Internationaal",
      title: "Cambridge International AS & A Level: Literature in English (9695)",
      level: "Examens 2027 en 2028, einde van de middelbare school",
      intro:
        "Elke school kiest haar teksten uit de officiële lijst, waarop ook Shakespeare, Chaucer, George Eliot en Thomas Hardy staan. Wij beginnen met Mansfield Park, een van de werken van vóór 1900.",
      sourceLabel: "leerplan 2027-2028, Cambridge International (pdf, in het Engels)",
    },
  },
  notes: {
    Roman: "Roman",
    "Court roman": "Korte roman",
    "Roman réaliste": "Realistische roman",
    "Roman naturaliste": "Naturalistische roman",
    "Roman du Québec": "Roman uit Quebec",
    "Roman, au choix": "Roman, naar keuze",
    "Roman à thèse contre la peine de mort": "Roman tegen de doodstraf",
    "Roman : étudié en édition bilingue": "Middeleeuwse roman, gelezen in een tweetalige uitgave",
    "Roman, voie générale : dévoiler les rouages de la société": "Roman, algemene richting: laten zien hoe de samenleving werkt",
    "Roman, voie technologique : anatomie des passions": "Roman, technologische richting: anatomie van de hartstochten",
    Théâtre: "Toneel",
    "Théâtre : la farce": "Toneel: de klucht",
    "Théâtre : la comédie": "Toneel: de komedie",
    "Théâtre : mensonge et comédie": "Toneel: leugen en komedie",
    "Théâtre : les jeux du cœur et de la parole": "Toneel: het spel van hart en woord",
    "Théâtre, traduction de F. Storr": "Toneel, vertaling van F. Storr",
    "Théâtre, dans le tome 1 du Teatro selecto": "Toneel, in deel 1 van Teatro selecto",
    Comédie: "Blijspel",
    "Comédie-ballet": "Balletkomedie",
    "Drame, lecture intégrale": "Drama, volledig te lezen",
    Poésie: "Poëzie",
    "Poésie : émancipations créatrices": "Poëzie: creatieve bevrijding",
    "Poésie : quatre sonnets à choisir": "Poëzie: vier sonnetten naar keuze",
    "Épopée : les réflexions du poète": "Epos: de overpeinzingen van de dichter",
    "Littérature d'idées : défendre et entretenir la liberté": "Ideeënliteratuur: de vrijheid verdedigen en in stand houden",
    "Littérature d'idées : le goût de la science": "Ideeënliteratuur: plezier in de wetenschap",
    "Littérature d'idées : la découverte d'un nouvel univers": "Ideeënliteratuur: de ontdekking van een nieuwe wereld",
    "Poésie : dix poèmes de la liste, sept dans notre parcours": "Poëzie: tien gedichten van de lijst, zeven in onze leerroute",
    "Conte philosophique": "Filosofisch verhaal",
    "Récits et morales": "Verhalen met een moraal",
    "Récit et morale": "Verhaal met een moraal",
    "Récit contre l'injustice": "Verhaal tegen het onrecht",
    "Nouvelle réaliste": "Realistische novelle",
    "Nouvelle réaliste, dans les Contes de la Bécasse": "Realistische novelle, in Contes de la Bécasse",
    "Nouvelle réaliste, dans le recueil Miss Harriet": "Realistische novelle, in de bundel Miss Harriet",
    "Nouvelle fantastique": "Fantastische novelle",
    "Nouvelle fantastique, dans Romans et contes": "Fantastische novelle, in Romans et contes",
    "Étude seule ou comparée": "Afzonderlijk of vergelijkend gelezen",
    "Étude comparée": "Vergelijkend gelezen",
    English: "English",
    Literature: "Literature",
    "Literature, traduction de F. Storr": "Literature, vertaling van F. Storr",
    "Literature, nouvelle du recueil The Wife": "Literature, verhaal uit de bundel The Wife",
    "Chapitres choisis": "Gekozen hoofdstukken",
    "Poèmes choisis": "Gekozen gedichten",
    "Extraits des chapitres I, VIII et XXI": "Fragmenten uit de hoofdstukken I, VIII en XXI",
    "Chants I, III, V, XXVI et XXXIII, en partie": "Zangen I, III, V, XXVI en XXXIII, gedeeltelijk",
    "L'infinito, A Silvia, Il sabato del villaggio": "L'infinito, A Silvia, Il sabato del villaggio",
    "Annoncé pour la Fuvest 2029": "Aangekondigd voor Fuvest 2029",
    "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest": "Aangekondigd voor latere lijsten; controleer het jaar bij Fuvest",
    "Niveau de base": "Basisniveau",
    "AQA et Edexcel": "AQA en Edexcel",
    "AQA et Edexcel, avec d'autres contes de guerre": "AQA en Edexcel, met andere oorlogsverhalen",
    AQA: "AQA",
    "Thème : l'identité": "Thema: identiteit",
    "Niveau de base, en anglais": "Basisniveau",
    "Niveau de base, en anglais dans le recueil des pièces de Sophocle": "Basisniveau, in de bundel met stukken van Sophocles",
    "Niveau avancé, un roman européen au choix": "Gevorderd niveau, een Europese roman naar keuze",
  },
};
