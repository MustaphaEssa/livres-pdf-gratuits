// Programmes scolaires (par pays et par niveau) et œuvres qu'ils mettent au programme.
// Sert la page /preparer : chaque œuvre renvoie à son parcours de révision s'il existe,
// sinon à la fiche du livre sur le site, ou n'a pas de lien si l'œuvre est protégée.

export interface ProgrammeWork {
  title: string;
  author: string;
  /** Clé du parcours dans STUDY_PATHS, s'il est en ligne */
  path?: string;
  /** Adresse du livre sur le site (fiche /livre/<slug>) quand il n'y a pas encore de parcours */
  bookSlug?: string;
  /** Œuvre encore protégée par le droit d'auteur : ni lien, ni PDF */
  protectedWork?: boolean;
  /** Précision affichée sous le titre (parcours, voie…) */
  note?: string;
}

export interface StudyProgramme {
  id: string;
  country: string;
  /** Drapeau, pour l'œil */
  flag: string;
  title: string;
  level: string;
  /** Pour le filtre de l'accueil */
  stage: "college" | "lycee" | "universite";
  intro: string;
  /** Source publique de la liste, si elle existe */
  source?: { label: string; url: string };
  works: ProgrammeWork[];
}

export const STUDY_PROGRAMMES: StudyProgramme[] = [
  {
    id: "bac-france-2027",
    stage: "lycee",
    country: "France",
    flag: "🇫🇷",
    title: "Bac de français 2027",
    level: "Première, voies générale et technologique",
    intro:
      "Douze œuvres au programme de l'épreuve anticipée de français, réparties en quatre objets d'étude. Pour chaque œuvre libre de droits, le parcours donne un planning de lecture, un résumé par partie, un quiz qui renvoie à la page du livre, des citations à apprendre et des questions d'oral.",
    works: [
      { title: "Cahier de Douai", author: "Arthur Rimbaud", path: "cahier-de-douai", note: "Poésie : émancipations créatrices" },
      { title: "Le Menteur", author: "Pierre Corneille", path: "le-menteur", note: "Théâtre : mensonge et comédie" },
      {
        title: "On ne badine pas avec l'amour",
        author: "Alfred de Musset",
        path: "on-ne-badine-pas-avec-l-amour",
        note: "Théâtre : les jeux du cœur et de la parole",
      },
      { title: "Pot-Bouille", author: "Émile Zola", path: "pot-bouille", note: "Roman, voie générale : dévoiler les rouages de la société" },
      { title: "Thérèse Raquin", author: "Émile Zola", path: "therese-raquin", note: "Roman, voie technologique : anatomie des passions" },
      {
        title: "Discours de la servitude volontaire",
        author: "Étienne de La Boétie",
        note: "Littérature d'idées : défendre et entretenir la liberté",
      },
      {
        title: "Entretiens sur la pluralité des mondes",
        author: "Fontenelle",
        note: "Littérature d'idées : le goût de la science",
      },
      {
        title: "Lettres d'une Péruvienne",
        author: "Françoise de Graffigny",
        note: "Littérature d'idées : la découverte d'un nouvel univers",
      },
      { title: "Le Chevalier de la charrette", author: "Chrétien de Troyes", note: "Roman : étudié en édition bilingue" },
      { title: "La rage de l'expression", author: "Francis Ponge", protectedWork: true },
      { title: "Mes forêts", author: "Hélène Dorion", protectedWork: true },
      { title: "Pluie et vent sur Télumée Miracle", author: "Simone Schwarz-Bart", protectedWork: true },
      { title: "Pour un oui ou pour un non", author: "Nathalie Sarraute", protectedWork: true },
    ],
  },
  {
    id: "college-france",
    stage: "college",
    country: "France",
    flag: "🇫🇷",
    title: "Collège : des classiques souvent étudiés",
    level: "De la sixième à la troisième",
    intro:
      "Au collège, aucune liste d'œuvres n'est imposée : le programme fixe des thèmes et chaque professeur choisit ses livres. Voici des classiques libres de droits souvent lus en classe, à lire ici en entier.",
    works: [
      { title: "Fables", author: "Jean de La Fontaine", bookSlug: "fables-de-la-fontaine", note: "Récits et morales" },
      { title: "Le Médecin malgré lui", author: "Molière", bookSlug: "le-medecin-malgre-lui", note: "Théâtre : la farce" },
      { title: "L'Avare", author: "Molière", bookSlug: "l-avare", note: "Théâtre : la comédie" },
      { title: "Boule de suif", author: "Guy de Maupassant", bookSlug: "boule-de-suif", note: "Nouvelle réaliste" },
      { title: "Le Horla", author: "Guy de Maupassant", bookSlug: "le-horla", note: "Nouvelle fantastique" },
      { title: "Claude Gueux", author: "Victor Hugo", bookSlug: "claude-gueux", note: "Récit contre l'injustice" },
    ],
  },
  {
    id: "college-maroc",
    stage: "college",
    country: "Maroc",
    flag: "🇲🇦",
    title: "Collège : contes, théâtre et nouvelles",
    level: "Les trois années du collège",
    intro:
      "Au collège marocain, il n'y a pas de liste unique de livres : le français s'étudie surtout à partir des manuels. Ces textes libres de droits correspondent aux genres abordés (théâtre, nouvelle) et préparent au lycée.",
    works: [
      { title: "L'Avare", author: "Molière", bookSlug: "l-avare", note: "Théâtre" },
      { title: "Le Médecin malgré lui", author: "Molière", bookSlug: "le-medecin-malgre-lui", note: "Théâtre" },
      { title: "Fables", author: "Jean de La Fontaine", bookSlug: "fables-de-la-fontaine", note: "Récit et morale" },
      { title: "Le Horla", author: "Guy de Maupassant", bookSlug: "le-horla", note: "Nouvelle fantastique" },
      { title: "Le Bourgeois gentilhomme", author: "Molière", bookSlug: "le-bourgeois-gentilhomme-moliere", note: "Théâtre" },
    ],
  },
  {
    id: "maroc-tronc-commun",
    stage: "lycee",
    country: "Maroc",
    flag: "🇲🇦",
    title: "Tronc commun",
    level: "Lycée marocain, première année du cycle qualifiant",
    intro:
      "Les œuvres de français lues en tronc commun : des nouvelles du XIXe siècle, réalistes ou fantastiques, et une comédie de Molière. Ce sont des textes courts, idéaux pour apprendre à résumer, à repérer le schéma narratif et à commenter un passage.",
    works: [
      { title: "Aux champs", author: "Guy de Maupassant", path: "aux-champs", note: "Nouvelle réaliste, dans les Contes de la Bécasse" },
      { title: "La Ficelle", author: "Guy de Maupassant", bookSlug: "miss-harriet-l-orient-un-million", note: "Nouvelle réaliste, dans le recueil Miss Harriet" },
      { title: "La Vénus d'Ille", author: "Prosper Mérimée", path: "la-venus-d-ille", bookSlug: "la-venus-d-ille", note: "Nouvelle fantastique" },
      { title: "Le Chevalier double", author: "Théophile Gautier", bookSlug: "romans-et-contes", note: "Nouvelle fantastique, dans Romans et contes" },
      { title: "Le Bourgeois gentilhomme", author: "Molière", bookSlug: "le-bourgeois-gentilhomme-moliere", note: "Comédie-ballet" },
    ],
  },
  {
    id: "maroc-1-bac",
    stage: "lycee",
    country: "Maroc",
    flag: "🇲🇦",
    title: "1re année du baccalauréat",
    level: "Lycée marocain, examen régional de français",
    intro:
      "Trois œuvres intégrales sont au programme de l'examen régional. Une seule est libre de droits et disponible ici en entier : le plaidoyer de Victor Hugo contre la peine de mort.",
    works: [
      {
        title: "Le Dernier Jour d'un condamné",
        author: "Victor Hugo",
        path: "le-dernier-jour-d-un-condamne",
        bookSlug: "le-dernier-jour-d-un-condamne",
        note: "Roman à thèse contre la peine de mort",
      },
      { title: "La Boîte à merveilles", author: "Ahmed Sefrioui", protectedWork: true },
      { title: "Antigone", author: "Jean Anouilh", protectedWork: true },
    ],
  },
  {
    id: "maroc-2-bac",
    stage: "lycee",
    country: "Maroc",
    flag: "🇲🇦",
    title: "2e année du baccalauréat",
    level: "Lycée marocain",
    intro:
      "En deuxième année du baccalauréat, les élèves lisent un conte philosophique des Lumières et un grand roman réaliste, à côté d'un récit marocain contemporain.",
    works: [
      { title: "Candide ou l'optimisme", author: "Voltaire", note: "Conte philosophique" },
      { title: "Le Père Goriot", author: "Honoré de Balzac", bookSlug: "le-pere-goriot", note: "Roman réaliste" },
      { title: "Il était une fois un vieux couple heureux", author: "Mohammed Khaïr-Eddine", protectedWork: true },
    ],
  },
  {
    id: "universite-maroc",
    stage: "universite",
    country: "Maroc",
    flag: "🇲🇦",
    title: "Université : études françaises",
    level: "Licence, facultés des lettres",
    intro:
      "À l'université, il n'y a pas de liste nationale : chaque professeur choisit ses œuvres selon les modules. Voici, à titre indicatif, de grands romans du XIXe siècle souvent cités pour la licence, à lire ici en entier.",
    works: [
      { title: "Madame Bovary", author: "Gustave Flaubert", bookSlug: "madame-bovary", note: "Roman réaliste" },
      { title: "Le Rouge et le Noir", author: "Stendhal", bookSlug: "le-rouge-et-le-noir", note: "Roman" },
      { title: "Germinal", author: "Émile Zola", bookSlug: "germinal", note: "Roman naturaliste" },
    ],
  },
  {
    id: "gcse-english-literature",
    stage: "lycee",
    country: "Royaume-Uni",
    flag: "🇬🇧",
    title: "GCSE English Literature",
    level: "Fin du collège anglais (14-16 ans), liste AQA des romans du XIXe siècle",
    intro:
      "Au GCSE d'AQA, chaque élève étudie un roman du XIXe siècle choisi dans une liste de sept. Tous ces romans sont libres de droits. Les parcours sont en anglais, comme l'examen.",
    works: [
      { title: "A Christmas Carol", author: "Charles Dickens", path: "a-christmas-carol" },
      { title: "The Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson", path: "jekyll-and-hyde" },
      { title: "Great Expectations", author: "Charles Dickens" },
      { title: "Jane Eyre", author: "Charlotte Brontë" },
      { title: "Frankenstein", author: "Mary Shelley" },
      { title: "Pride and Prejudice", author: "Jane Austen" },
      { title: "The Sign of Four", author: "Arthur Conan Doyle" },
    ],
  },
  {
    id: "leaving-cert-irlande",
    stage: "lycee",
    country: "Irlande",
    flag: "🇮🇪",
    title: "Leaving Certificate English 2027",
    level: "Dernière année du lycée irlandais",
    intro:
      "Chaque élève étudie une œuvre seule, puis trois autres en les comparant. Voici les textes de la liste 2027 disponibles ici en anglais et en entier.",
    source: {
      label: "Prescribed Material for the Leaving Certificate English Examination 2027",
      url: "https://curriculumonline.ie/getmedia/ee4aa8b9-06c6-4091-974b-ea444dbae0af/Prescribed-Material-for-the-Leaving-Certificate-English-Examination-2027.pdf",
    },
    works: [
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", bookSlug: "the-great-gatsby-f-scott-fitzgerald", note: "Étude seule ou comparée" },
      { title: "Othello", author: "William Shakespeare", bookSlug: "othello-william-shakespeare", note: "Étude seule ou comparée" },
      { title: "Dracula", author: "Bram Stoker", bookSlug: "dracula-bram-stoker", note: "Étude seule ou comparée" },
      { title: "Wuthering Heights", author: "Emily Brontë", bookSlug: "wuthering-heights-emily-bronte", note: "Étude comparée" },
      { title: "Macbeth", author: "William Shakespeare", bookSlug: "macbeth-william-shakespeare", note: "Étude comparée" },
    ],
  },
  {
    id: "portugal-10-ano",
    stage: "lycee",
    country: "Portugal",
    flag: "🇵🇹",
    title: "Português : 10.º ano",
    level: "Première année du lycée portugais",
    intro:
      "La liste d'éducation littéraire de la dixième année comprend notamment l'épopée de Camões, disponible ici en portugais.",
    source: { label: "Aprendizagens Essenciais, Português 10.º ano (DGE, mars 2026)", url: "https://www.dge.mec.pt/sites/default/files/es_10_portugues.pdf" },
    works: [
      { title: "Os Lusíadas", author: "Luís de Camões", bookSlug: "os-lusiadas", note: "Épopée : les réflexions du poète" },
    ],
  },
  {
    id: "portugal-11-ano",
    stage: "lycee",
    country: "Portugal",
    flag: "🇵🇹",
    title: "Português : 11.º ano",
    level: "Deuxième année du lycée portugais",
    intro:
      "Théâtre, roman et poésie du XIXe siècle. Pour certains auteurs, la classe choisit une œuvre parmi trois.",
    source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE, mars 2026)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
    works: [
      { title: "Frei Luís de Sousa", author: "Almeida Garrett", bookSlug: "frei-luiz-de-sousa", note: "Drame, lecture intégrale" },
      { title: "Os Maias", author: "Eça de Queirós", bookSlug: "os-maias-episodios-da-vida-romantica", note: "Roman, au choix" },
      { title: "A Cidade e as Serras", author: "Eça de Queirós", bookSlug: "a-cidade-e-as-serras", note: "Roman, au choix" },
      { title: "A Ilustre Casa de Ramires", author: "Eça de Queirós", bookSlug: "a-illustre-casa-de-ramires", note: "Roman, au choix" },
      { title: "Amor de Perdição", author: "Camilo Castelo Branco", bookSlug: "amor-de-perdicao-memorias-d-uma-familia", note: "Roman, au choix" },
      { title: "Sonetos completos", author: "Antero de Quental", bookSlug: "os-sonetos-completos-de-anthero-de-quental", note: "Poésie : quatre sonnets à choisir" },
    ],
  },
  {
    id: "abitur-allemagne",
    stage: "lycee",
    country: "Allemagne",
    flag: "🇩🇪",
    title: "Abitur Deutsch 2026 à 2028",
    level: "Lycée allemand, lectures communes à plusieurs Länder",
    intro:
      "Pour les Abitur 2026 à 2028, les lectures communes sont une pièce de Kleist et un roman de Jenny Erpenbeck. La pièce est libre de droits et disponible ici en allemand. Cette édition ne contient pas la variante du douzième « Auftritt », que l'examen demande aussi de connaître : prenez-la dans votre édition scolaire.",
    source: {
      label: "lettre du ministère de Bavière sur les lectures communes (en allemand)",
      url: "https://deutschabitur.bayern.de/fileadmin/user_upload/deutschabitur/KMS_Laendergemeinsame_Lektueren_2026-2028.pdf",
    },
    works: [
      { title: "Der zerbrochne Krug", author: "Heinrich von Kleist", bookSlug: "der-zerbrochne-krug-heinrich-von-kleist", note: "Comédie" },
      { title: "Heimsuchung", author: "Jenny Erpenbeck", protectedWork: true },
    ],
  },
  {
    id: "italie-licei",
    stage: "lycee",
    country: "Italie",
    flag: "🇮🇹",
    title: "Liceo : lettere italiane",
    level: "Lycée italien",
    intro:
      "Les « Indicazioni nazionali » des licei demandent de lire I promessi sposi de Manzoni, au cours des deux premières années, et la Commedia de Dante pendant les trois dernières. Les deux œuvres sont ici en italien.",
    source: {
      label: "Indicazioni nazionali, D.M. 211 de 2010 (en italien)",
      url: "https://it.wikisource.org/wiki/D.M._7_ottobre_2010,_n._211/Liceo_Classico",
    },
    works: [
      { title: "I promessi sposi", author: "Alessandro Manzoni", bookSlug: "i-promessi-sposi-alessandro-manzoni", note: "Roman" },
      { title: "La Divina Commedia", author: "Dante Alighieri", bookSlug: "la-divina-commedia-di-dante-dante-alighieri", note: "Poésie" },
    ],
  },
  {
    id: "espagne-pau-catalogne-2026",
    stage: "lycee",
    country: "Espagne",
    flag: "🇪🇸",
    title: "PAU 2026, littérature castillane (Catalogne)",
    level: "Fin du Bachillerato, examen d'entrée à l'université",
    intro:
      "La Catalogne publie chaque année les lectures de l'épreuve de littérature castillane. Les autres régions d'Espagne ont leurs propres listes. Quatre des six lectures de 2026 sont libres de droits et disponibles ici en espagnol.",
    source: {
      label: "liste des lectures PAU 2026, Generalitat de Catalunya (PDF)",
      url: "https://www.gencat.cat/recercaiuniversitats/accesuniversitat/centres/PAU_2026_lectures_literatura_castellana.pdf",
    },
    works: [
      { title: "Don Quijote de la Mancha", author: "Miguel de Cervantes", bookSlug: "don-quijote", note: "Chapitres choisis" },
      { title: "La vida es sueño", author: "Pedro Calderón de la Barca", bookSlug: "teatro-selecto-tomo-1-de-4-calderon-de-la-barca", note: "Théâtre, dans le tome 1 du Teatro selecto" },
      { title: "Los pazos de Ulloa", author: "Emilia Pardo Bazán", bookSlug: "los-pazos-de-ulloa-g18005", note: "Roman" },
      { title: "Luces de Bohemia", author: "Ramón del Valle-Inclán", bookSlug: "luces-de-bohemia-esperpento", note: "Théâtre" },
      { title: "Luciérnagas", author: "Ana María Matute", protectedWork: true },
    ],
  },
  {
    id: "malte-am-italien-2027",
    stage: "lycee",
    country: "Malte",
    flag: "🇲🇹",
    title: "MATSEC Advanced, italien 2027",
    level: "Fin du secondaire",
    intro:
      "L'examen d'italien de niveau avancé porte sur une anthologie d'extraits de Dante à Pirandello. Trois des œuvres citées sont ici en entier : le programme précise les chants, les poèmes et les passages à préparer.",
    source: {
      label: "programme AM Italian 2027, université de Malte (PDF, en anglais et en italien)",
      url: "https://www.um.edu.mt/media/um/docs/directorates/matsec/syllabi/2027/am/Syllabus-AM20Italian2027.pdf",
    },
    works: [
      { title: "La Divina Commedia : Inferno", author: "Dante Alighieri", bookSlug: "la-divina-commedia-di-dante-dante-alighieri", note: "Chants I, III, V, XXVI et XXXIII, en partie" },
      { title: "I Canti", author: "Giacomo Leopardi", bookSlug: "i-canti-giacomo-leopardi", note: "L'infinito, A Silvia, Il sabato del villaggio" },
      { title: "I promessi sposi", author: "Alessandro Manzoni", bookSlug: "i-promessi-sposi-alessandro-manzoni", note: "Extraits des chapitres I, VIII et XXI" },
    ],
  },
  {
    id: "australie-vce-2027",
    stage: "lycee",
    country: "Australie",
    flag: "🇦🇺",
    title: "VCE 2027, English et Literature (Victoria)",
    level: "Année 12",
    intro:
      "Listes de textes de l'État de Victoria, les écoles en choisissent une partie. Les autres États australiens ont leurs propres listes. Voici les textes libres de droits disponibles sur le site, en anglais ; les textes récents de la liste sont protégés et ne figurent pas ici.",
    source: {
      label: "VCE Literature Text List 2027, VCAA (document Word, en anglais)",
      url: "https://www.vcaa.vic.edu.au/sites/default/files/2026-04/2027VCELiteratureTextList1.1.docx",
    },
    works: [
      { title: "Jane Eyre", author: "Charlotte Brontë", bookSlug: "jane-eyre-an-autobiography-charlotte-bronte", note: "Literature" },
      { title: "Twelfth Night", author: "William Shakespeare", path: "twelfth-night", note: "Literature" },
      { title: "Oedipus the King", author: "Sophocles", bookSlug: "plays-of-sophocles-oedipus-the-king-oedipus-at-colonus-antigone", note: "Literature, traduction de F. Storr" },
      { title: "Gooseberries", author: "Anton Chekhov", bookSlug: "the-wife-and-other-stories-anton-chekhov", note: "Literature, nouvelle du recueil The Wife" },
      { title: "Silas Marner", author: "George Eliot", bookSlug: "silas-marner-george-eliot", note: "English" },
      { title: "Lady Audley's Secret", author: "Mary Elizabeth Braddon", bookSlug: "lady-audley-s-secret-mary-elizabeth-braddon", note: "English" },
      { title: "The Age of Innocence", author: "Edith Wharton", bookSlug: "the-age-of-innocence-edith-wharton", note: "English" },
      { title: "As You Like It", author: "William Shakespeare", bookSlug: "as-you-like-it-william-shakespeare", note: "English" },
      { title: "King Lear", author: "William Shakespeare", bookSlug: "king-lear-william-shakespeare", note: "English" },
      { title: "Mrs Warren's Profession", author: "George Bernard Shaw", bookSlug: "mrs-warren-s-profession-bernard-shaw", note: "English" },
    ],
  },
  {
    id: "afrique-ouest-wassce-2030",
    stage: "lycee",
    country: "Afrique de l'Ouest",
    flag: "🌍",
    title: "WASSCE 2026 à 2030, Literature-in-English",
    level: "Nigeria, Ghana, Sierra Leone, Gambie et Liberia",
    intro:
      "Une seule liste, fixée par le conseil des examens d'Afrique de l'Ouest (WAEC), vaut pour ces cinq pays. La pièce de Shakespeare est libre de droits ; la plupart des autres textes sont protégés.",
    source: {
      label: "liste officielle WAEC 2026-2030 (PDF, en anglais)",
      url: "https://waecnigeria.org/sites/default/files/2023-06/LITERATURE-IN-ENG%202026-2030.pdf",
    },
    works: [
      { title: "Antony and Cleopatra", author: "William Shakespeare", path: "antony-and-cleopatra", note: "Théâtre" },
      { title: "To Kill a Mockingbird", author: "Harper Lee", protectedWork: true },
      { title: "An Inspector Calls", author: "J. B. Priestley", protectedWork: true },
      { title: "A Man for All Seasons", author: "Robert Bolt", protectedWork: true },
    ],
  },
  {
    id: "ecosse-english-2026",
    stage: "lycee",
    country: "Royaume-Uni",
    flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    title: "Écosse : National 5 et Higher English",
    level: "Fin du secondaire, textes écossais",
    intro:
      "L'Écosse a sa propre liste de textes écossais, renouvelée pour les examens à partir de 2026. Le roman de Stevenson y figure aux deux niveaux.",
    source: {
      label: "Scottish texts for National 5 and Higher English (PDF, en anglais)",
      url: "https://sqa.org.uk/sqa/files_ccc/202411-scottish-texts-n5-h-english.pdf",
    },
    works: [
      { title: "The Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson", path: "jekyll-and-hyde", note: "Roman" },
    ],
  },
];
