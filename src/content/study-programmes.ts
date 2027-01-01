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
        path: "discours-de-la-servitude-volontaire",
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
        path: "lettres-d-une-peruvienne",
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
      { title: "Fables", author: "Jean de La Fontaine", path: "fables-de-la-fontaine", note: "Récits et morales" },
      { title: "Le Médecin malgré lui", author: "Molière", path: "le-medecin-malgre-lui", note: "Théâtre : la farce" },
      { title: "L'Avare", author: "Molière", path: "l-avare", note: "Théâtre : la comédie" },
      { title: "Boule de suif", author: "Guy de Maupassant", path: "boule-de-suif", note: "Nouvelle réaliste" },
      { title: "Le Horla", author: "Guy de Maupassant", path: "le-horla", note: "Nouvelle fantastique" },
      { title: "Claude Gueux", author: "Victor Hugo", path: "claude-gueux", note: "Récit contre l'injustice" },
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
      { title: "L'Avare", author: "Molière", path: "l-avare", note: "Théâtre" },
      { title: "Le Médecin malgré lui", author: "Molière", path: "le-medecin-malgre-lui", note: "Théâtre" },
      { title: "Fables", author: "Jean de La Fontaine", path: "fables-de-la-fontaine", note: "Récit et morale" },
      { title: "Le Horla", author: "Guy de Maupassant", path: "le-horla", note: "Nouvelle fantastique" },
      { title: "Le Bourgeois gentilhomme", author: "Molière", path: "le-bourgeois-gentilhomme", note: "Théâtre" },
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
      { title: "La Ficelle", author: "Guy de Maupassant", path: "la-ficelle", note: "Nouvelle réaliste, dans le recueil Miss Harriet" },
      { title: "La Vénus d'Ille", author: "Prosper Mérimée", path: "la-venus-d-ille", bookSlug: "la-venus-d-ille", note: "Nouvelle fantastique" },
      { title: "Le Chevalier double", author: "Théophile Gautier", path: "le-chevalier-double", note: "Nouvelle fantastique, dans Romans et contes" },
      { title: "Le Bourgeois gentilhomme", author: "Molière", path: "le-bourgeois-gentilhomme", note: "Comédie-ballet" },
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
      { title: "Candide ou l'optimisme", author: "Voltaire", path: "candide", note: "Conte philosophique" },
      { title: "Le Père Goriot", author: "Honoré de Balzac", path: "le-pere-goriot", note: "Roman réaliste" },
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
      { title: "Madame Bovary", author: "Gustave Flaubert", path: "madame-bovary", note: "Roman réaliste" },
      { title: "Le Rouge et le Noir", author: "Stendhal", path: "le-rouge-et-le-noir", note: "Roman" },
      { title: "Germinal", author: "Émile Zola", path: "germinal", note: "Roman naturaliste" },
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
      { title: "Great Expectations", author: "Charles Dickens", path: "great-expectations" },
      { title: "Jane Eyre", author: "Charlotte Brontë", path: "jane-eyre" },
      { title: "Frankenstein", author: "Mary Shelley", path: "frankenstein" },
      { title: "Pride and Prejudice", author: "Jane Austen", path: "pride-and-prejudice" },
      { title: "The Sign of Four", author: "Arthur Conan Doyle", path: "the-sign-of-four" },
    ],
  },
  {
    id: "a-level-french",
    stage: "lycee",
    country: "Royaume-Uni",
    flag: "🇬🇧",
    title: "A-level French : littérature française",
    level: "Fin du lycée anglais (16-18 ans), élèves qui apprennent le français",
    intro:
      "Ces élèves étudient des œuvres françaises, en français : deux textes, ou un texte et un film, choisis dans la liste de leur examen (AQA ou Edexcel). Voici les textes libres de droits, avec leur parcours, et quelques œuvres encore protégées.",
    source: {
      label: "liste des œuvres de l'A-level French, AQA",
      url: "https://www.aqa.org.uk/subjects/french/a-level/french-7652/specification/subject-content/works",
    },
    works: [
      { title: "Le Tartuffe", author: "Molière", path: "le-tartuffe", bookSlug: "le-tartuffe-ou-l-imposteur", note: "AQA et Edexcel" },
      { title: "Boule de suif", author: "Guy de Maupassant", path: "boule-de-suif", note: "AQA et Edexcel, avec d'autres contes de guerre" },
      { title: "Candide ou l'optimisme", author: "Voltaire", path: "candide", note: "AQA" },
      { title: "L'Étranger", author: "Albert Camus", protectedWork: true, note: "AQA et Edexcel" },
      { title: "No et moi", author: "Delphine de Vigan", protectedWork: true, note: "AQA et Edexcel" },
      { title: "Un sac de billes", author: "Joseph Joffo", protectedWork: true, note: "AQA et Edexcel" },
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
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", path: "the-great-gatsby", note: "Étude seule ou comparée" },
      { title: "Othello", author: "William Shakespeare", path: "othello", note: "Étude seule ou comparée" },
      { title: "Dracula", author: "Bram Stoker", path: "dracula", note: "Étude seule ou comparée" },
      { title: "Wuthering Heights", author: "Emily Brontë", path: "wuthering-heights", note: "Étude comparée" },
      { title: "Macbeth", author: "William Shakespeare", path: "macbeth", note: "Étude comparée" },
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
      { title: "Os Lusíadas", author: "Luís de Camões", path: "os-lusiadas", bookSlug: "os-lusiadas", note: "Épopée : les réflexions du poète" },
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
      { title: "Frei Luís de Sousa", author: "Almeida Garrett", path: "frei-luis-de-sousa", bookSlug: "frei-luiz-de-sousa", note: "Drame, lecture intégrale" },
      { title: "Os Maias", author: "Eça de Queirós", path: "os-maias", bookSlug: "os-maias-episodios-da-vida-romantica", note: "Roman, au choix" },
      { title: "A Cidade e as Serras", author: "Eça de Queirós", path: "a-cidade-e-as-serras", bookSlug: "a-cidade-e-as-serras", note: "Roman, au choix" },
      { title: "A Ilustre Casa de Ramires", author: "Eça de Queirós", path: "a-ilustre-casa-de-ramires", bookSlug: "a-illustre-casa-de-ramires", note: "Roman, au choix" },
      { title: "Amor de Perdição", author: "Camilo Castelo Branco", path: "amor-de-perdicao", bookSlug: "amor-de-perdicao-memorias-d-uma-familia", note: "Roman, au choix" },
      { title: "Sonetos completos", author: "Antero de Quental", path: "sonetos-antero-de-quental", bookSlug: "os-sonetos-completos-de-anthero-de-quental", note: "Poésie : quatre sonnets à choisir" },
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
      { title: "Der zerbrochne Krug", author: "Heinrich von Kleist", bookSlug: "der-zerbrochne-krug-heinrich-von-kleist", path: "der-zerbrochne-krug", note: "Comédie" },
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
      { title: "I promessi sposi", author: "Alessandro Manzoni", bookSlug: "i-promessi-sposi-alessandro-manzoni", path: "i-promessi-sposi", note: "Roman" },
      { title: "La Divina Commedia", author: "Dante Alighieri", bookSlug: "la-divina-commedia-di-dante-dante-alighieri", path: "divina-commedia-inferno", note: "Poésie" },
    ],
  },
  {
    id: "espagne-pau-catalogne-2027",
    stage: "lycee",
    country: "Espagne",
    flag: "🇪🇸",
    title: "PAU 2027, littérature castillane (Catalogne)",
    level: "Fin du Bachillerato, examen d'entrée à l'université",
    intro:
      "La Catalogne publie chaque année les lectures de l'épreuve de littérature castillane. En 2027, Fuenteovejuna et le Romancero gitano remplacent La vida es sueño et Luces de bohemia. Cinq des six lectures ont leur parcours ici, en espagnol.",
    source: {
      label: "liste des lectures PAU 2027, Generalitat de Catalunya (PDF)",
      url: "https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/literatura-castellana/02_PAU27_LiteCastellana_Lectures-Obligatories.pdf",
    },
    works: [
      { title: "Fuenteovejuna", author: "Lope de Vega", path: "fuenteovejuna", bookSlug: "fuente-ovejuna", note: "Théâtre" },
      { title: "Don Quijote de la Mancha", author: "Miguel de Cervantes", path: "don-quijote", bookSlug: "don-quijote", note: "Chapitres choisis" },
      { title: "Los pazos de Ulloa", author: "Emilia Pardo Bazán", path: "los-pazos-de-ulloa", bookSlug: "los-pazos-de-ulloa-g18005", note: "Roman" },
      { title: "Romancero gitano", author: "Federico García Lorca", path: "romancero-gitano", bookSlug: "romancero-gitano-federico-garcia-lorca", note: "Poésie" },
      { title: "Antología poética del Siglo de Oro", author: "Garcilaso, Góngora, Lope de Vega, Quevedo…", path: "antologia-poetica-siglo-de-oro", bookSlug: "antologia-poetica-del-siglo-de-oro", note: "Poèmes choisis" },
      { title: "Luciérnagas", author: "Ana María Matute", protectedWork: true, note: "Roman" },
    ],
  },
  {
    id: "espagne-pau-baleares-2027",
    stage: "lycee",
    country: "Espagne",
    flag: "🇪🇸",
    title: "PAU 2027, langue castillane et littérature II (Baléares)",
    level: "Fin du Bachillerato, examen d'entrée à l'université",
    intro:
      "L'université des Baléares propose des lectures pour l'épreuve commune de castillan. La liste comprend aussi des poèmes de Machado, Salinas, Lorca, Cernuda, Figuera et González.",
    source: {
      label: "lectures proposées PAU 2027, Universitat de les Illes Balears (PDF, en espagnol)",
      url: "https://estudis.uib.es/documents/d/estudis-de-la-uib/lecturas_propuestas",
    },
    works: [
      { title: "Luces de bohemia", author: "Ramón del Valle-Inclán", path: "luces-de-bohemia", bookSlug: "luces-de-bohemia-esperpento", note: "Théâtre" },
      { title: "La Regenta", author: "Leopoldo Alas, Clarín", path: "la-regenta", bookSlug: "la-regenta", note: "Roman" },
      { title: "La casa de Bernarda Alba", author: "Federico García Lorca", note: "Théâtre" },
      { title: "Nada", author: "Carmen Laforet", protectedWork: true, note: "Roman" },
      { title: "Últimas tardes con Teresa", author: "Juan Marsé", protectedWork: true, note: "Roman" },
      { title: "Como agua para chocolate", author: "Laura Esquivel", protectedWork: true, note: "Roman" },
      { title: "¡Ay, Carmela!", author: "José Sanchis Sinisterra", protectedWork: true, note: "Théâtre" },
    ],
  },
  {
    id: "espagne-pau-pays-basque-2027",
    stage: "lycee",
    country: "Espagne",
    flag: "🇪🇸",
    title: "PAU 2027, langue castillane et littérature II (Pays basque)",
    level: "Fin du Bachillerato, examen d'entrée à l'université",
    intro:
      "Trois lectures sont obligatoires au Pays basque : un roman, une pièce et un choix de poèmes. À l'examen, les questions portent sur deux de ces trois œuvres.",
    source: {
      label: "présentation de l'épreuve PAU 2027, Université du Pays basque (PDF, en espagnol)",
      url: "https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/-gabe-_presentacion-pau-2027_lengua-castellana-y-literatura-ii",
    },
    works: [
      { title: "Bodas de sangre", author: "Federico García Lorca", note: "Théâtre" },
      { title: "Poemas", author: "Miguel Hernández", note: "Poèmes choisis" },
      { title: "Nada", author: "Carmen Laforet", protectedWork: true, note: "Roman" },
    ],
  },
  {
    id: "espagne-pau-canaries-2027",
    stage: "lycee",
    country: "Espagne",
    flag: "🇪🇸",
    title: "PAU 2027, langue castillane et littérature II (Canaries)",
    level: "Fin du Bachillerato, examen d'entrée à l'université",
    intro:
      "L'anthologie officielle des Canaries propose plusieurs titres pour chaque genre et chaque période. Voici les plus connus. Votre lycée vous dira lesquels vous étudiez.",
    source: {
      label: "Antología literaria PAU 2027, Gobierno de Canarias (PDF, en espagnol)",
      url: "https://www.gobiernodecanarias.org/cmsgob1/export/sites/educacion/web/bachillerato/_galerias/descargas/pau-2026/20260622_antologia-literaria-pau-27.pdf",
    },
    works: [
      { title: "Luces de bohemia", author: "Ramón del Valle-Inclán", path: "luces-de-bohemia", bookSlug: "luces-de-bohemia-esperpento", note: "Théâtre" },
      { title: "San Manuel Bueno, mártir", author: "Miguel de Unamuno", note: "Roman" },
      { title: "La casa de Bernarda Alba", author: "Federico García Lorca", note: "Théâtre" },
      { title: "Bodas de sangre", author: "Federico García Lorca", note: "Théâtre" },
      { title: "Yerma", author: "Federico García Lorca", note: "Théâtre" },
      { title: "El árbol de la ciencia", author: "Pío Baroja", protectedWork: true, note: "Roman" },
      { title: "Nada", author: "Carmen Laforet", protectedWork: true, note: "Roman" },
      { title: "Crónica de una muerte anunciada", author: "Gabriel García Márquez", protectedWork: true, note: "Roman" },
    ],
  },
  {
    id: "espagne-bachibac-2027",
    stage: "lycee",
    country: "Espagne",
    flag: "🇪🇸",
    title: "Bachibac 2027 et 2028 : littérature française",
    level: "Fin du Bachillerato, double diplôme espagnol et français",
    intro:
      "Les élèves du Bachibac étudient la littérature française en français. Pour 2027 et 2028, l'État espagnol a fixé le thème « L'identité » et deux romans récents, encore protégés : ils ne peuvent pas être proposés ici.",
    source: {
      label: "résolution du 17 juillet 2026, Boletín Oficial del Estado (PDF, en espagnol)",
      url: "https://www.boe.es/boe/dias/2026/07/31/pdfs/BOE-A-2026-16727.pdf",
    },
    works: [
      { title: "La Place", author: "Annie Ernaux", protectedWork: true, note: "Thème : l'identité" },
      { title: "Stupeur et tremblements", author: "Amélie Nothomb", protectedWork: true, note: "Thème : l'identité" },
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
      { title: "La Divina Commedia : Inferno", author: "Dante Alighieri", bookSlug: "la-divina-commedia-di-dante-dante-alighieri", path: "divina-commedia-inferno", note: "Chants I, III, V, XXVI et XXXIII, en partie" },
      { title: "I Canti", author: "Giacomo Leopardi", bookSlug: "i-canti-giacomo-leopardi", path: "canti-leopardi", note: "L'infinito, A Silvia, Il sabato del villaggio" },
      { title: "I promessi sposi", author: "Alessandro Manzoni", bookSlug: "i-promessi-sposi-alessandro-manzoni", path: "i-promessi-sposi", note: "Extraits des chapitres I, VIII et XXI" },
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
      { title: "Jane Eyre", author: "Charlotte Brontë", path: "jane-eyre", note: "Literature" },
      { title: "Twelfth Night", author: "William Shakespeare", path: "twelfth-night", note: "Literature" },
      { title: "Oedipus the King", author: "Sophocles", path: "oedipus-the-king", note: "Literature, traduction de F. Storr" },
      { title: "Gooseberries", author: "Anton Chekhov", path: "gooseberries", note: "Literature, nouvelle du recueil The Wife" },
      { title: "Silas Marner", author: "George Eliot", path: "silas-marner", note: "English" },
      { title: "Lady Audley's Secret", author: "Mary Elizabeth Braddon", path: "lady-audleys-secret", note: "English" },
      { title: "The Age of Innocence", author: "Edith Wharton", path: "the-age-of-innocence", note: "English" },
      { title: "As You Like It", author: "William Shakespeare", path: "as-you-like-it", note: "English" },
      { title: "King Lear", author: "William Shakespeare", path: "king-lear", note: "English" },
      { title: "Mrs Warren's Profession", author: "George Bernard Shaw", path: "mrs-warren", note: "English" },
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
  {
    id: "etats-unis-ap-literature",
    stage: "lycee",
    country: "États-Unis",
    flag: "🇺🇸",
    title: "AP English Literature",
    level: "Fin du lycée américain (high school)",
    intro:
      "Sélection indicative : il n'existe pas de liste nationale aux États-Unis, et l'examen AP laisse le choix des œuvres. Voici des classiques souvent proposés dans ses sujets, libres de droits et lisibles ici en anglais. Suivez d'abord la liste de votre professeur.",
    source: {
      label: "AP Literature Reading List, PrepScholar (site de préparation, non officiel, en anglais)",
      url: "https://blog.prepscholar.com/ap-literature-reading-list",
    },
    works: [
      { title: "Pride and Prejudice", author: "Jane Austen", path: "pride-and-prejudice", bookSlug: "pride-and-prejudice-jane-austen", note: "Roman" },
      { title: "The Scarlet Letter", author: "Nathaniel Hawthorne", path: "the-scarlet-letter", bookSlug: "the-scarlet-letter-nathaniel-hawthorne", note: "Roman" },
      { title: "Frankenstein", author: "Mary Shelley", path: "frankenstein", bookSlug: "frankenstein-or-the-modern-prometheus-mary-shelley", note: "Roman" },
      { title: "Great Expectations", author: "Charles Dickens", path: "great-expectations", bookSlug: "great-expectations-charles-dickens", note: "Roman" },
      { title: "Adventures of Huckleberry Finn", author: "Mark Twain", path: "huckleberry-finn", bookSlug: "adventures-of-huckleberry-finn-mark-twain", note: "Roman" },
      { title: "Heart of Darkness", author: "Joseph Conrad", path: "heart-of-darkness", bookSlug: "heart-of-darkness-joseph-conrad", note: "Court roman" },
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", path: "the-great-gatsby", note: "Roman" },
      { title: "Jane Eyre", author: "Charlotte Brontë", path: "jane-eyre", note: "Roman" },
      { title: "Wuthering Heights", author: "Emily Brontë", path: "wuthering-heights", note: "Roman" },
      { title: "The Age of Innocence", author: "Edith Wharton", path: "the-age-of-innocence", note: "Roman" },
      { title: "King Lear", author: "William Shakespeare", path: "king-lear", note: "Théâtre" },
      { title: "Othello", author: "William Shakespeare", path: "othello", note: "Théâtre" },
      { title: "Oedipus the King", author: "Sophocles", path: "oedipus-the-king", note: "Théâtre, traduction de F. Storr" },
    ],
  },
  {
    id: "canada-cegep-quebec",
    stage: "lycee",
    country: "Canada",
    flag: "🇨🇦",
    title: "Cégep au Québec : français et littérature",
    level: "Après le secondaire, cours communs de français",
    intro:
      "Sélection indicative : au cégep, chaque enseignant choisit les œuvres de ses cours. Voici des classiques français et un roman du Québec, libres de droits et lisibles sur le site. Vérifiez votre plan de cours.",
    works: [
      { title: "Maria Chapdelaine", author: "Louis Hémon", path: "maria-chapdelaine", bookSlug: "maria-chapdelaine", note: "Roman du Québec" },
      { title: "Le Tartuffe", author: "Molière", path: "le-tartuffe", bookSlug: "le-tartuffe-ou-l-imposteur", note: "Théâtre" },
      { title: "L'Avare", author: "Molière", path: "l-avare", note: "Théâtre" },
      { title: "Zadig", author: "Voltaire", path: "zadig", bookSlug: "zadig-ou-la-destinee-histoire-orientale", note: "Conte philosophique" },
      { title: "Le Père Goriot", author: "Honoré de Balzac", path: "le-pere-goriot", note: "Roman" },
      { title: "Madame Bovary", author: "Gustave Flaubert", path: "madame-bovary", note: "Roman" },
    ],
  },
  {
    id: "bresil-fuvest",
    stage: "lycee",
    country: "Brésil",
    flag: "🇧🇷",
    title: "Fuvest : lectures obligatoires",
    level: "Examen d'entrée à l'université de São Paulo",
    intro:
      "La Fuvest annonce ses lectures obligatoires plusieurs années à l'avance. Deux romans de Machado de Assis, libres de droits, y figurent et se lisent ici en portugais. Les œuvres récentes de ces listes sont protégées et ne figurent pas ici.",
    source: {
      label: "annonce des listes, Jornal da USP (en portugais)",
      url: "https://jornal.usp.br/?p=969487",
    },
    works: [
      { title: "Dom Casmurro", author: "Machado de Assis", path: "dom-casmurro", bookSlug: "dom-casmurro", note: "Annoncé pour la Fuvest 2029" },
      { title: "Esaú e Jacó", author: "Machado de Assis", path: "esau-e-jaco", bookSlug: "esau-e-jacob", note: "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest" },
    ],
  },
  {
    id: "pologne-matura",
    stage: "lycee",
    country: "Pologne",
    flag: "🇵🇱",
    title: "Matura, język polski : œuvres étrangères",
    level: "Fin du lycée polonais",
    intro:
      "Les lectures obligatoires de la matura comptent surtout des œuvres polonaises, que nous n'avons pas encore. Voici les œuvres étrangères de la liste disponibles sur le site, en français ou en anglais. Les élèves polonais les étudient en traduction.",
    source: {
      label: "guide officiel de l'examen, CKE (PDF, en polonais)",
      url: "http://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EM2024_jezyk_polski_pp.pdf",
    },
    works: [
      { title: "Crime and Punishment (Zbrodnia i kara)", author: "Fyodor Dostoyevsky", path: "crime-and-punishment", bookSlug: "crime-and-punishment-fyodor-dostoyevsky", note: "Niveau de base, en anglais" },
      { title: "Macbeth (Makbet)", author: "William Shakespeare", path: "macbeth", note: "Niveau de base, en anglais" },
      { title: "L'Avare (Skąpiec)", author: "Molière", path: "l-avare", note: "Niveau de base" },
      { title: "Antigone (Antygona)", author: "Sophocle", path: "antigone", bookSlug: "plays-of-sophocles-oedipus-the-king-oedipus-at-colonus-antigone", note: "Niveau de base, en anglais dans le recueil des pièces de Sophocle" },
      { title: "Le Père Goriot (Ojciec Goriot)", author: "Honoré de Balzac", path: "le-pere-goriot", note: "Niveau avancé, un roman européen au choix" },
      { title: "Madame Bovary (Pani Bovary)", author: "Gustave Flaubert", path: "madame-bovary", note: "Niveau avancé, un roman européen au choix" },
    ],
  },
  {
    id: "suisse-maturite-professionnelle",
    stage: "lycee",
    country: "Suisse",
    flag: "🇨🇭",
    title: "Maturité professionnelle : examen fédéral de français",
    level: "Examen fédéral de maturité professionnelle (EFMP)",
    intro:
      "La liste officielle compte des dizaines d'œuvres : chaque candidat y choisit les siennes. Voici celles que nous pouvons vous faire réviser ici, et une pièce du XXe siècle encore protégée. Pour la liste entière et les règles de choix, suivez le lien.",
    source: {
      label: "liste officielle des œuvres littéraires de l'EFMP, SEFRI (PDF)",
      url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
    },
    works: [
      { title: "La Peau de chagrin", author: "Honoré de Balzac", path: "la-peau-de-chagrin", note: "Roman" },
      { title: "Jacques le Fataliste et son maître", author: "Denis Diderot", path: "jacques-le-fataliste", note: "Roman" },
      { title: "Madame Bovary", author: "Gustave Flaubert", path: "madame-bovary", note: "Roman" },
      { title: "Un cœur simple", author: "Gustave Flaubert", path: "un-coeur-simple", note: "Nouvelle réaliste" },
      { title: "Germinal", author: "Émile Zola", path: "germinal", note: "Roman" },
      { title: "Candide", author: "Voltaire", path: "candide", note: "Conte philosophique" },
      { title: "La Morte", author: "Guy de Maupassant", path: "la-morte", note: "Nouvelle fantastique" },
      { title: "La Vénus d'Ille", author: "Prosper Mérimée", path: "la-venus-d-ille", note: "Nouvelle fantastique" },
      { title: "Hernani", author: "Victor Hugo", path: "hernani", note: "Théâtre" },
      { title: "Lorenzaccio", author: "Alfred de Musset", path: "lorenzaccio", note: "Théâtre" },
      { title: "Cyrano de Bergerac", author: "Edmond Rostand", path: "cyrano-de-bergerac", note: "Théâtre" },
      { title: "Les Fleurs du mal", author: "Charles Baudelaire", path: "les-fleurs-du-mal", note: "Poésie : dix poèmes de la liste, sept dans notre parcours" },
      { title: "Fables", author: "Jean de La Fontaine", path: "fables-de-la-fontaine", note: "Poésie" },
      { title: "Antigone", author: "Jean Anouilh", protectedWork: true },
    ],
  },
  {
    id: "senegal-terminale",
    stage: "lycee",
    country: "Sénégal",
    flag: "🇸🇳",
    title: "Français en terminale",
    level: "Terminale, séries L et S",
    intro:
      "Pour chaque genre, la classe étudie une œuvre française et une œuvre africaine, au choix dans la liste. Les œuvres françaises libres de droits ont ici leur parcours. Les œuvres africaines sont encore protégées : lisez-les dans votre édition.",
    source: {
      label: "programme de français de terminale, Office du bac (PDF)",
      url: "https://officedubac.sn/wp-content/uploads/2026/01/Programme_Francais_Tle_LS.pdf",
    },
    works: [
      { title: "Les Contemplations", author: "Victor Hugo", path: "les-contemplations", note: "Poésie" },
      { title: "Fables", author: "Jean de La Fontaine", path: "fables-de-la-fontaine", note: "Poésie" },
      { title: "Manon Lescaut", author: "Abbé Prévost", path: "manon-lescaut", note: "Roman" },
      { title: "Hernani", author: "Victor Hugo", path: "hernani", note: "Théâtre" },
      { title: "Lorenzaccio", author: "Alfred de Musset", path: "lorenzaccio", note: "Théâtre" },
      { title: "Chants d'ombre", author: "Léopold Sédar Senghor", protectedWork: true },
      { title: "Coups de pilon", author: "David Diop", protectedWork: true },
      { title: "Les Soleils des indépendances", author: "Ahmadou Kourouma", protectedWork: true },
      { title: "L'Étrange Destin de Wangrin", author: "Amadou Hampâté Bâ", protectedWork: true },
      { title: "L'Étranger", author: "Albert Camus", protectedWork: true },
      { title: "L'Exil d'Albouri", author: "Cheik Aliou Ndao", protectedWork: true },
    ],
  },
  {
    id: "cambridge-o-level-2027",
    stage: "lycee",
    country: "International",
    flag: "🌍",
    title: "Cambridge O Level : Literature in English (2010)",
    level: "Examen 2027, vers 16 ans",
    intro:
      "Ce diplôme se prépare dans de nombreux pays. Chaque école choisit ses textes dans la liste. Voici les trois classiques libres de droits de la liste 2027 et quelques œuvres encore protégées.",
    source: {
      label: "programme 2027, Cambridge International (PDF, en anglais)",
      url: "https://cambridgeinternational.org/Images/721418-2027-syllabus.pdf",
    },
    works: [
      { title: "Pride and Prejudice", author: "Jane Austen", path: "pride-and-prejudice", note: "Roman" },
      { title: "A Midsummer Night's Dream", author: "William Shakespeare", path: "midsummer-night-s-dream", note: "Théâtre" },
      { title: "Antony and Cleopatra", author: "William Shakespeare", path: "antony-and-cleopatra", note: "Théâtre" },
      { title: "To Kill a Mockingbird", author: "Harper Lee", protectedWork: true },
      { title: "A Taste of Honey", author: "Shelagh Delaney", protectedWork: true },
    ],
  },
  {
    id: "cambridge-a-level-2027",
    stage: "lycee",
    country: "International",
    flag: "🌍",
    title: "Cambridge International AS & A Level : Literature in English (9695)",
    level: "Examens 2027 et 2028, fin du lycée",
    intro:
      "Chaque école choisit ses textes dans la liste officielle, qui compte aussi Shakespeare, Chaucer, George Eliot et Thomas Hardy. Nous commençons par Mansfield Park, au programme des œuvres d'avant 1900.",
    source: {
      label: "programme 2027-2028, Cambridge International (PDF, en anglais)",
      url: "https://cambridgeinternational.org/Images/721410-2027-2028-syllabus.pdf",
    },
    works: [
      { title: "Mansfield Park", author: "Jane Austen", path: "mansfield-park", note: "Roman" },
      { title: "Kongi's Harvest", author: "Wole Soyinka", protectedWork: true },
    ],
  },
];
