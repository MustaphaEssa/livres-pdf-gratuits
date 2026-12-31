import type { StudyPath } from "./study-paths";

export const CHEVALIER_DOUBLE: StudyPath = {
  bookSlug: "romans-et-contes",
  title: "Le Chevalier double",
  author: "Théophile Gautier",
  year: 1840,
  exam: "Collège : une nouvelle fantastique souvent étudiée",
  theme: "Le double et le combat contre soi-même",
  metaTitle: "Le Chevalier double : résumé, quiz et citations",
  metaDescription:
    "Révisez Le Chevalier double de Théophile Gautier : plan de lecture, quiz de 20 questions avec les pages, citations vérifiées, questions d'oral et fiche.",
  lead: "La nouvelle est courte : elle occupe quelques pages du recueil Romans et contes, à partir de la page 152 du PDF. Lisez-la en six moments, puis testez-vous.",
  unit: { one: "Moment", many: "Moments" },
  chapterPages: [152, 153, 154, 155, 156, 157],
  lastPage: 158,
  parts: [
    {
      title: "La faute et la naissance",
      from: 1,
      to: 2,
      summary:
        "La comtesse Edwige pleure. Un soir de tempête, elle a trop regardé un maître chanteur de Bohême accompagné d'un corbeau. Son fils Oluf naît avec le regard noir de l'étranger ; le mire lui découvre une étoile double, une verte et une rouge.",
      points: [
        "Le récit commence comme un conte ou une légende du Nord.",
        "L'étranger est décrit comme un ange tombé.",
        "Les deux étoiles annoncent un destin partagé.",
      ],
    },
    {
      title: "Un être partagé",
      from: 3,
      to: 4,
      summary:
        "Enfant, puis jeune homme, Oluf est tantôt doux, tantôt violent. Aucune femme qui l'aime n'est heureuse. Devenu comte, il part à cheval dans la neige pour un rendez-vous.",
      points: [
        "Les deux moitiés d'Oluf luttent en lui.",
        "Le paysage d'hiver prépare l'épreuve.",
      ],
    },
    {
      title: "Le duel et la délivrance",
      from: 5,
      to: 6,
      summary:
        "Brenda refuse d'aimer un homme accompagné du chevalier à l'étoile rouge. Sur le chemin, Oluf affronte un chevalier semblable à lui : c'est son propre spectre. Vainqueur, il obtient l'amour de Brenda et l'étoile rouge disparaît.",
      points: [
        "Le combat extérieur est un combat intérieur.",
        "Chaque coup donné le blesse lui-même.",
        "La fin tire une leçon, comme dans un conte.",
      ],
    },
  ],
  quiz: [
    {
      question: "Comment s'appelle la comtesse qui pleure ?",
      options: ["Edwige", "Brenda", "Mina"],
      answer: 0,
      page: 152,
      proof: `Qui rend donc la blonde *Edwige* si triste?`,
    },
    {
      question: "Quel animal accompagne le maître chanteur ?",
      options: ["Un loup", "Un corbeau noir", "Un faucon"],
      answer: 1,
      page: 153,
      proof: `tout le temps qu'il chantait, un *corbeau noir* vernissé`,
    },
    {
      question: "D'où le chanteur dit-il venir ?",
      options: ["D'Italie", "D'Espagne", "De Bohême"],
      answer: 2,
      page: 153,
      proof: `disait venir du fond de la fond de la *Bohême*`,
    },
    {
      question: "Comment s'appelle le mari d'Edwige ?",
      options: ["Le comte Lodbrog", "Le comte Dietrich", "Le comte Murg"],
      answer: 0,
      page: 152,
      proof: `le *comte Lodbrog*, a promis un`,
    },
    {
      question: "Quel nom donne-t-on à l'enfant ?",
      options: ["Odin", "Oluf", "Hanz"],
      answer: 1,
      page: 153,
      proof: `on lui donne le nom d'*Oluf*`,
    },
    {
      question: "Quel trait de l'étranger retrouve-t-on chez l'enfant ?",
      options: ["Sa voix", "Ses cheveux", "Son regard noir"],
      answer: 2,
      page: 153,
      proof: `il a le *regard noir de l'étranger*`,
    },
    {
      question: "Qui tire l'horoscope de l'enfant ?",
      options: ["Le mire", "Le chapelain", "La gouvernante"],
      answer: 0,
      page: 153,
      proof: `*Le mire* monte sur la plus haute tour pour lui tirer l'horoscope.`,
    },
    {
      question: "De quelles couleurs est l'étoile double d'Oluf ?",
      options: ["Bleue et blanche", "Verte et rouge", "Noire et or"],
      answer: 1,
      page: 153,
      proof: `a une étoile double, une *verte et une rouge*`,
    },
    {
      question: "Qu'est-ce qui tourmente Oluf, selon lui ?",
      options: ["Un corbeau", "La fièvre", "L'étoile rouge"],
      answer: 2,
      page: 154,
      proof: `il dit que *l'étoile rouge le tourmente*.`,
    },
    {
      question: "Qui repose dans le caveau quand Oluf a grandi ?",
      options: ["Edwige et le vieux comte", "Brenda", "Le chanteur"],
      answer: 0,
      page: 154,
      proof: `*Edwige repose maintenant* sous les arches ténébreuses`,
    },
    {
      question: "Quel âge a Oluf quand il part au rendez-vous ?",
      options: ["Quinze ans", "Vingt ans", "Trente ans"],
      answer: 1,
      page: 155,
      proof: `a *vingt ans* aujourd'hui.`,
    },
    {
      question: "Qui est Dietrich ?",
      options: ["Son frère", "Son maître d'armes italien", "Son écuyer"],
      answer: 2,
      page: 155,
      proof: `Un jour Oluf appelle Dietrich, *son fidèle écuyer*`,
    },
    {
      question: "Comment s'appellent les deux chiens d'Oluf ?",
      options: ["Murg et Fenris", "Mopse et Odin", "Dora et Thécla"],
      answer: 0,
      page: 155,
      proof: `ses deux chiens géants, *Murg et Fenris*`,
    },
    {
      question: "Comment s'appelle la jeune châtelaine ?",
      options: ["Mina", "Brenda", "Dora"],
      answer: 1,
      page: 156,
      proof: `baiser le petit doigt rose de la main de *Brenda*`,
    },
    {
      question: "Que reproche-t-elle à Oluf ?",
      options: ["D'être en retard", "D'être pauvre", "De venir avec le chevalier à l'étoile rouge"],
      answer: 2,
      page: 156,
      proof: `Du *chevalier à l'étoile rouge* que vous menez toujours avec vous.`,
    },
    {
      question: "De quelle couleur est la plume du chevalier inconnu ?",
      options: ["Rouge", "Verte", "Noire"],
      answer: 0,
      page: 157,
      proof: `il portait sur son casque une *plume rouge* au lieu d'une verte.`,
    },
    {
      question: "Qu'éprouve Oluf en frappant son adversaire ?",
      options: ["De la joie", "La douleur des coups qu'il donne", "Rien"],
      answer: 1,
      page: 157,
      proof: `*Oluf sentait les coups qu'il portait* au chevalier inconnu`,
    },
    {
      question: "Que découvre-t-il sous le casque ?",
      options: ["Le chanteur", "Son père", "Lui-même"],
      answer: 2,
      page: 157,
      proof: `*il se vit lui-même devant lui*`,
    },
    {
      question: "Que devient l'étoile rouge après le combat ?",
      options: ["Elle disparaît", "Elle grandit", "Elle devient bleue"],
      answer: 0,
      page: 157,
      proof: `il n'y avait plus que la verte, *la rouge avait disparu*.`,
    },
    {
      question: "D'où vient cette légende, selon le narrateur ?",
      options: ["De Bohême", "De Norvège", "D'Italie"],
      answer: 1,
      page: 158,
      proof: `cette légende de *Norwége*`,
    },
  ],
  quotes: [
    { start: "L'étranger était beau comme un ange,", end: "mais comme un ange tombé", page: 153, theme: "Le tentateur", use: "Pour la figure diabolique du chanteur." },
    { start: "il charmait à la façon du serpent", end: "qui fascine l'oiseau.", page: 153, theme: "Le tentateur", use: "Pour son pouvoir de séduction." },
    { start: "L'enfant est tout blanc et tout vermeil,", end: "mais il a le regard noir de l'étranger", page: 153, theme: "Hérédité", use: "La marque de la faute." },
    { start: "il sera très-heureux ou très-malheureux,", end: "je ne sais lequel", page: 154, theme: "Destin", use: "La prédiction du mire." },
    { start: "on dirait qu'il y a dans sa petite peau blanche et vermeille", end: "deux enfants d'un caractère différent", page: 154, theme: "Le double", use: "Pour la première apparition du double." },
    { start: "tantôt l'étoile verte l'emporte,", end: "tantôt l'étoile rouge.", page: 155, theme: "Le double", use: "Pour le caractère divisé." },
    { start: "je ne puis être la femme", end: "de deux hommes a la fois.", page: 156, theme: "Amour", use: "La condition posée par Brenda." },
    { start: "Singulier duel,", end: "où le vainqueur souffrait autant que le vaincu", page: 157, theme: "Combat intérieur", use: "La clé du duel." },
    { start: "Il s'était battu", end: "avec son propre spectre", page: 157, theme: "Le double", use: "La révélation." },
    { start: "quand même vous devriez frapper sur vous", end: "et vous blesser de votre propre épée", page: 158, theme: "Morale", use: "La leçon finale." },
  ],
  oral: [
    {
      question: "En quoi ce récit est-il fantastique et merveilleux à la fois ?",
      hints: [
        { label: "La tempête", text: "L'arrivée de l'étranger.", page: 153 },
        { label: "Les astres", text: "L'étoile double.", page: 154 },
        { label: "Le spectre", text: "Le duel avec soi-même.", page: 157 },
      ],
    },
    {
      question: "Qu'est-ce que le chevalier à l'étoile rouge ?",
      hints: [
        { label: "L'origine", text: "Le regard du chanteur.", page: 156 },
        { label: "Le caractère", text: "La moitié violente.", page: 155 },
        { label: "Le combat", text: "Se vaincre soi-même.", page: 157 },
      ],
    },
    {
      question: "Quel rôle joue le paysage ?",
      hints: [
        { label: "La tempête", text: "Elle accompagne les moments graves.", page: 153 },
        { label: "La forêt", text: "La terreur habite les sapins.", page: 155 },
        { label: "La nuit claire", text: "Le calme retrouvé.", page: 157 },
      ],
    },
    {
      question: "Quelle leçon la fin propose-t-elle ?",
      hints: [
        { label: "Les yeux", text: "Le noir devient azur.", page: 157 },
        { label: "Le conseil", text: "L'adversaire intérieur.", page: 158 },
      ],
    },
  ],
  sheet: {
    story:
      "Né avec une étoile verte et une rouge, le comte Oluf est partagé entre deux caractères. Pour être aimé de Brenda, il affronte en duel son propre double et le fait disparaître.",
    people: [
      { name: "Oluf", text: "jeune comte au caractère double" },
      { name: "Edwige", text: "sa mère, rongée par un secret" },
      { name: "Le comte Lodbrog", text: "son père" },
      { name: "Le maître chanteur", text: "étranger de Bohême au corbeau" },
      { name: "Le mire", text: "il lit les étoiles" },
      { name: "Brenda", text: "la châtelaine qu'Oluf aime" },
      { name: "Le chevalier à l'étoile rouge", text: "le double d'Oluf" },
    ],
    themes: [
      { name: "Le double", text: "deux êtres en un seul" },
      { name: "La faute", text: "un instant qui pèse sur l'enfant" },
      { name: "Le combat intérieur", text: "se vaincre soi-même" },
      { name: "La légende", text: "un Moyen Âge du Nord" },
    ],
    quotes: [0, 4, 6, 7, 8],
    passages: [
      { name: "L'étranger", page: 153 },
      { name: "L'horoscope", page: 154 },
      { name: "Le refus de Brenda", page: 156 },
      { name: "Le duel", page: 157 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Le contexte",
        paragraphs: [
          "Gautier publie ce conte en 1840. Écrivain romantique, il aime le fantastique et les décors anciens.",
          "Le récit imite une légende nordique : noms, châteaux, neige, loups et rennes.",
        ],
      },
      {
        title: "La structure",
        paragraphs: [
          "Une faute, une naissance marquée, une vie divisée, une épreuve, une délivrance.",
          "La dernière partie ajoute une morale adressée aux lecteurs.",
        ],
      },
      {
        title: "L'écriture",
        paragraphs: [
          "Des comparaisons nombreuses et de longues descriptions créent une atmosphère de conte.",
          "Les couleurs organisent le sens : le vert, le rouge, le noir puis l'azur.",
          "Le narrateur interpelle les personnages, comme un conteur.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Le thème du double se retrouve chez d'autres auteurs du XIXe siècle. Ici, contrairement à beaucoup de récits fantastiques, le héros triomphe.",
        ],
      },
    ],
    passages: [
      {
        title: "L'ouverture",
        page: 152,
        quote: "Qui rend donc la blonde Edwige si triste?",
        comment:
          "La question crée le mystère avant toute explication. Le ton est celui d'une ballade.",
      },
      {
        title: "L'arrivée de l'étranger",
        page: 153,
        quote: "le vent frappait à la vitre comme un importun qui veut entrer.",
        comment:
          "La tempête annonce le visiteur : la nature prévient d'un danger.",
      },
      {
        title: "La prédiction",
        page: 154,
        quote: "Il est soumis à un double ascendant",
        comment:
          "Le mot « double » donne la clé du titre. Le destin reste ouvert, et Oluf devra choisir par le combat.",
      },
      {
        title: "Le duel",
        page: 157,
        quote: "un miroir eût été moins exact.",
        comment:
          "La révélation arrive quand le casque tombe. L'ennemi n'était pas dehors.",
      },
    ],
    questions: [
      {
        question: "Comment Gautier construit-il un personnage double ?",
        plan: [
          "Par la naissance et les étoiles.",
          "Par le portrait : blond du Nord, œil noir.",
          "Par le duel avec le spectre.",
        ],
      },
      {
        question: "Est-ce un conte moral ?",
        plan: [
          "Une faute a des conséquences.",
          "Le héros doit lutter contre lui-même.",
          "La morale finale s'adresse aux lecteurs, avec un ton léger.",
        ],
      },
      {
        question: "Quels éléments relèvent du fantastique ?",
        plan: [
          "Le corbeau et l'étranger.",
          "L'étoile double.",
          "Le spectre semblable à Oluf.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
