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
      { title: "Aux champs", author: "Guy de Maupassant", bookSlug: "contes-de-la-becasse", note: "Nouvelle réaliste, dans les Contes de la Bécasse" },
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
      { title: "The Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson" },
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
];
