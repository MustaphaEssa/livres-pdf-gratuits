import type { StudyPath } from "./study-paths";

export const MEDECIN_MALGRE_LUI: StudyPath = {
  bookSlug: "le-medecin-malgre-lui",
  title: "Le Médecin malgré lui",
  author: "Molière",
  year: 1666,
  exam: "Collège : une farce souvent étudiée",
  theme: "La farce et la satire des médecins",
  metaTitle: "Le Médecin malgré lui : résumé, quiz et citations",
  metaDescription:
    "Révisez Le Médecin malgré lui de Molière : plan de lecture, quiz de 20 questions avec les pages, citations vérifiées, questions d'oral et fiche à imprimer.",
  lead: "Lisez la pièce scène par scène, vérifiez que vous l'avez comprise et préparez votre oral. Chaque réponse vous renvoie à la bonne page.",
  unit: { one: "Scène", many: "Scènes" },
  unitNames: [
    "I, 1", "I, 2", "I, 3", "I, 4", "I, 5",
    "II, 1", "II, 2", "II, 3", "II, 4", "II, 5",
    "III, 1", "III, 2", "III, 3", "III, 4", "III, 5", "III, 6", "III, 7", "III, 8", "III, 9", "III, 10", "III, 11",
  ],
  chapterPages: [5, 9, 13, 13, 17, 25, 28, 32, 33, 41, 42, 44, 46, 47, 48, 49, 52, 54, 54, 55, 55],
  lastPage: 56,
  parts: [
    {
      title: "Acte I : la vengeance de Martine",
      from: 1,
      to: 5,
      summary:
        "Sganarelle, faiseur de fagots, se dispute avec sa femme Martine et la bat. Pour se venger, elle fait croire à Valère et Lucas, qui cherchent un médecin, que son mari est un grand docteur qui n'avoue son art que sous les coups. Battu, Sganarelle accepte d'être médecin.",
      points: [
        "La pièce s'ouvre sur une querelle et des coups de bâton.",
        "La ruse de Martine lance toute l'action.",
        "Sganarelle change d'identité sous la contrainte.",
      ],
    },
    {
      title: "Acte II : la consultation",
      from: 6,
      to: 10,
      summary:
        "Chez Géronte, Sganarelle joue au docteur devant Lucinde, qui ne parle plus. Il invente un faux latin et une explication absurde, prend l'argent, puis apprend de Léandre que la jeune fille feint d'être muette pour éviter un mariage qu'elle refuse.",
      points: [
        "Le savoir du faux médecin n'est que du jargon.",
        "Géronte admire ce qu'il ne comprend pas.",
        "La maladie de Lucinde est une ruse d'amoureuse.",
      ],
    },
    {
      title: "Acte III : la fuite et le dénouement",
      from: 11,
      to: 21,
      summary:
        "Léandre se déguise en apothicaire. Lucinde retrouve la parole pour refuser Horace, puis s'enfuit avec Léandre. Sganarelle risque d'être pendu. Léandre revient, devenu riche par la mort de son oncle : Géronte consent au mariage.",
      points: [
        "Sganarelle prend goût à son nouveau métier.",
        "La colère de Géronte menace de finir mal la comédie.",
        "Un héritage arrange tout à la dernière scène.",
      ],
    },
  ],
  quiz: [
    {
      question: "Quel est le métier de Sganarelle au début ?",
      options: ["Faiseur de fagots", "Apothicaire", "Cordonnier"],
      answer: 0,
      page: 5,
      proof: `Trouve-moi un *faiseur de fagots* qui sache`,
    },
    {
      question: "Pourquoi Martine veut-elle se venger de son mari ?",
      options: ["Il l'a quittée", "Il l'a battue", "Il refuse de travailler chez Géronte"],
      answer: 1,
      page: 13,
      proof: `de te punir *des coups que tu me donnes*`,
    },
    {
      question: "Qui cherche un médecin pour la fille de son maître ?",
      options: ["M. Robert", "Léandre", "Valère et Lucas"],
      answer: 2,
      page: 14,
      proof: `nous tâchons de rencontrer quelque habile homme, quelque *médecin particulier*`,
    },
    {
      question: "Que faut-il faire, selon Martine, pour que Sganarelle avoue qu'il est médecin ?",
      options: ["Le battre", "Le payer", "Le flatter"],
      answer: 0,
      page: 15,
      proof: `jusqu'à vouloir *être battu* pour demeurer d'accord de sa capacité`,
    },
    {
      question: "De quoi souffre Lucinde ?",
      options: ["D'une forte fièvre", "Elle a perdu la parole", "D'une chute"],
      answer: 1,
      page: 34,
      proof: `*Elle est devenue muette*`,
    },
    {
      question: "Qui Jacqueline voudrait-elle voir épouser Lucinde ?",
      options: ["Horace", "Valère", "Léandre"],
      answer: 2,
      page: 27,
      proof: `Que ne preniais- vous *ce monsieu Liandre*`,
    },
    {
      question: "Au nom de quel auteur ancien Sganarelle ordonne-t-il de se couvrir ?",
      options: ["Hippocrate", "Platon", "Cicéron"],
      answer: 0,
      page: 28,
      proof: `*Hippocrate dit*... que nous nous couvrions tous deux.`,
    },
    {
      question: "Que répond Sganarelle quand Géronte s'étonne de la place du cœur et du foie ?",
      options: ["Qu'il s'est trompé", "Que la médecine a changé tout cela", "Que Lucinde est différente"],
      answer: 1,
      page: 38,
      proof: `mais *nous avons changé tout cela*`,
    },
    {
      question: "Quel remède Sganarelle ordonne-t-il d'abord à Lucinde ?",
      options: ["Une saignée", "Du fromage", "Du pain trempé dans du vin"],
      answer: 2,
      page: 38,
      proof: `quantité de *pain trempé dans du vin*`,
    },
    {
      question: "Que fait Sganarelle avec l'argent de Géronte ?",
      options: ["Il le prend après avoir fait mine de le refuser", "Il le rend", "Il le donne à Léandre"],
      answer: 0,
      page: 40,
      proof: `SGANARELLE, _*après avoir pris l'argent*_.`,
    },
    {
      question: "Qui apprend à Sganarelle que la maladie est feinte ?",
      options: ["Jacqueline", "Léandre", "Martine"],
      answer: 1,
      page: 42,
      proof: `cette maladie que vous voulez guérir est une *feinte maladie*`,
    },
    {
      question: "En quoi Léandre se déguise-t-il ?",
      options: ["En notaire", "En valet", "En apothicaire"],
      answer: 2,
      page: 43,
      proof: `je ne suis pas mal ainsi *pour un apothicaire*`,
    },
    {
      question: "Pourquoi Sganarelle trouve-t-il que la médecine est le meilleur métier ?",
      options: ["On est payé, qu'on réussisse ou non", "On y apprend le latin", "On y sauve beaucoup de vies"],
      answer: 0,
      page: 43,
      proof: `*on est toujours payé de même sorte*`,
    },
    {
      question: "Que donne Sganarelle à Perrin pour sa mère malade ?",
      options: ["Une bouteille de vin", "Un morceau de fromage", "Une poudre d'or"],
      answer: 1,
      page: 45,
      proof: `voilà *un morceau de fromage* qu'il faut que vous lui fassiez prendre`,
    },
    {
      question: "Qui Lucinde déclare-t-elle vouloir pour époux ?",
      options: ["Horace", "Perrin", "Léandre"],
      answer: 2,
      page: 50,
      proof: `je n'aurai jamais d'autre *époux que Léandre*`,
    },
    {
      question: "Que demande Géronte quand sa fille se met à parler ?",
      options: ["Qu'on la fasse redevenir muette", "Qu'on appelle un notaire", "Qu'on la soigne encore"],
      answer: 0,
      page: 51,
      proof: `je vous prie de la faire *redevenir muette*`,
    },
    {
      question: "Qui annonce la fuite de Lucinde ?",
      options: ["Martine", "Lucas", "Valère"],
      answer: 1,
      page: 54,
      proof: `LUCAS. Ah! palsanguenne, Monsieu, vaici bian du tintamarre. Votte fille *s'en est enfuie*`,
    },
    {
      question: "Quelle peine menace Sganarelle ?",
      options: ["La prison à vie", "Les galères", "La pendaison"],
      answer: 2,
      page: 54,
      proof: `Monsieu le médecin, *vous serez pendu*`,
    },
    {
      question: "Qu'est-ce qui décide Géronte à accepter Léandre ?",
      options: ["L'héritage de son oncle", "Les prières de Lucinde", "L'avis du médecin"],
      answer: 0,
      page: 56,
      proof: `mon oncle est mort, et que je suis *héritier de tous ses biens*`,
    },
    {
      question: "Que réclame Sganarelle à Martine à la fin ?",
      options: ["De l'argent", "Un grand respect", "Qu'elle parte"],
      answer: 1,
      page: 56,
      proof: `prépare-toi désormais à vivre dans *un grand respect*`,
    },
  ],
  quotes: [
    { start: "Voilà le vrai moyen", end: "de vous apaiser.", page: 9, theme: "La farce", use: "Pour la violence comique de la première scène." },
    { start: "Il me plaît", end: "d'être battue.", page: 10, theme: "La farce", use: "Pour le retournement de Martine contre M. Robert." },
    { start: "J'aime mieux consentir à tout", end: "que de me faire assommer.", page: 23, theme: "Le faux médecin", use: "Pour montrer qu'il devient médecin par force." },
    { start: "Nous autres grands médecins,", end: "nous connoissons d'abord les choses.", page: 35, theme: "Satire", use: "Pour la prétention du faux savant." },
    { start: "Oui, cela étoit autrefois ainsi;", end: "mais nous avons changé tout cela", page: 38, theme: "Satire", use: "La réplique la plus célèbre : l'aplomb contre l'évidence." },
    { start: "Ce n'est pas l'argent", end: "qui me fait agir.", page: 40, theme: "Argent", use: "Pour l'hypocrisie, alors qu'il tend la main." },
    { start: "on peut gâter un homme", end: "sans qu'il en coûte rien.", page: 43, theme: "Satire", use: "Pour la critique d'une médecine sans responsabilité." },
    { start: "Il n'est puissance paternelle", end: "qui me puisse obliger à me marier malgré moi.", page: 50, theme: "Mariage forcé", use: "Pour la révolte de Lucinde." },
    { start: "Monsieur, je vous prie", end: "de la faire redevenir muette.", page: 51, theme: "La farce", use: "Pour le renversement comique." },
    { start: "la colère d'un médecin", end: "est plus à craindre qu'on ne peut croire.", page: 56, theme: "Le faux médecin", use: "Pour la dernière réplique : Sganarelle garde son rôle." },
  ],
  oral: [
    {
      question: "En quoi cette pièce est-elle une farce ?",
      hints: [
        { label: "Les coups", text: "La querelle et le bâton au début.", page: 9 },
        { label: "Le déguisement", text: "La robe et le chapeau pointu.", page: 28 },
        { label: "Le langage", text: "Le faux latin.", page: 37 },
      ],
    },
    {
      question: "De quoi Molière se moque-t-il à travers Sganarelle ?",
      hints: [
        { label: "Le jargon", text: "Des mots savants qui ne veulent rien dire.", page: 36 },
        { label: "L'argent", text: "Il le refuse et le prend.", page: 40 },
        { label: "L'impunité", text: "Le mort ne se plaint jamais.", page: 43 },
      ],
    },
    {
      question: "Quelle place les femmes ont-elles dans l'intrigue ?",
      hints: [
        { label: "Martine", text: "Elle invente la ruse.", page: 14 },
        { label: "Jacqueline", text: "Elle défend le mariage d'amour.", page: 27 },
        { label: "Lucinde", text: "Elle tient tête à son père.", page: 50 },
      ],
    },
    {
      question: "Le dénouement est-il vraisemblable ?",
      hints: [
        { label: "La menace", text: "La pendaison annoncée.", page: 54 },
        { label: "Le retour", text: "Léandre rend Lucinde à son père.", page: 56 },
        { label: "L'héritage", text: "La mort de l'oncle arrange tout.", page: 56 },
      ],
    },
  ],
  sheet: {
    story:
      "Pour se venger des coups, Martine fait passer son mari Sganarelle pour un médecin. Forcé de jouer ce rôle chez Géronte, il aide Léandre à épouser Lucinde, qui feignait d'être muette.",
    people: [
      { name: "Sganarelle", text: "faiseur de fagots, ivrogne et rusé" },
      { name: "Martine", text: "sa femme, qui se venge" },
      { name: "Géronte", text: "père autoritaire et crédule" },
      { name: "Lucinde", text: "sa fille, qui feint d'être muette" },
      { name: "Léandre", text: "amoureux de Lucinde" },
      { name: "Valère et Lucas", text: "les serviteurs de Géronte" },
      { name: "Jacqueline", text: "nourrice, femme de Lucas" },
    ],
    themes: [
      { name: "La farce", text: "coups, déguisements, quiproquos" },
      { name: "La médecine", text: "un faux savoir que l'on admire" },
      { name: "Le mariage forcé", text: "l'amour contre l'intérêt du père" },
      { name: "La ruse", text: "les faibles trompent les forts" },
    ],
    quotes: [2, 4, 5, 7, 9],
    passages: [
      { name: "La dispute", page: 5 },
      { name: "Sganarelle devient médecin", page: 23 },
      { name: "La consultation", page: 36 },
      { name: "Lucinde parle", page: 50 },
      { name: "Le dénouement", page: 56 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Le contexte",
        paragraphs: [
          "La comédie est jouée pour la première fois en août 1666 au théâtre du Palais-Royal, deux mois après Le Misanthrope. Molière y tient le rôle de Sganarelle.",
          "Le sujet vient d'une vieille histoire du Moyen Âge, le fabliau du Vilain mire : un paysan devient médecin à coups de bâton.",
          "La médecine du XVIIe siècle reste très dépendante des auteurs anciens. Molière s'en moque dans plusieurs pièces, jusqu'au Malade imaginaire.",
        ],
      },
      {
        title: "La structure",
        paragraphs: [
          "Trois actes courts et rapides : la vengeance de Martine, la consultation, la fuite des amants.",
          "L'intrigue de Sganarelle et celle de Léandre se rejoignent à la fin de l'acte II.",
          "La pièce finit comme elle a commencé, entre Sganarelle et Martine.",
        ],
      },
      {
        title: "L'écriture",
        paragraphs: [
          "Molière écrit en prose, avec des répliques brèves qui se répondent mot à mot.",
          "Le patois de Lucas et de Jacqueline s'oppose au faux latin de Sganarelle : chacun parle selon son rôle.",
          "Les indications de scène règlent les jeux de bâton et de bouteille : la pièce est faite pour être vue.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Sganarelle n'est pas médecin, mais on le croit parce qu'il en a l'habit. La pièce pose une question sérieuse : qu'est-ce qui donne l'autorité ?",
          "La violence fait rire ici, mais on peut discuter ce qu'elle montre de la condition des femmes de l'époque.",
        ],
      },
    ],
    passages: [
      {
        title: "La querelle",
        page: 5,
        quote: "c'est à moi de parler et d'être le maître.",
        comment:
          "Dès la première réplique, le couple se dispute le pouvoir. Toute la scène montrera que Martine ne se laisse pas faire.",
      },
      {
        title: "La recette de Martine",
        page: 15,
        quote: "La folie de celui-ci est plus grande qu'on ne peut croire",
        comment:
          "Martine invente un personnage en mêlant le vrai et le faux. Sa parole fabrique le médecin avant qu'il n'existe.",
      },
      {
        title: "Le diagnostic",
        page: 36,
        quote: "je vous apprends que votre fille est muette.",
        comment:
          "Le médecin annonce ce que tout le monde sait déjà. Le comique vient de la solennité avec laquelle il le dit.",
      },
      {
        title: "La parole retrouvée",
        page: 50,
        quote: "Oui, mon père, j'ai recouvré la parole",
        comment:
          "Le silence était une arme. Dès qu'elle parle, Lucinde affirme son choix et coupe la parole à son père.",
      },
      {
        title: "La profession",
        page: 43,
        quote: "c'est toujours la faute de celui qui meurt.",
        comment:
          "Sous la plaisanterie, une satire dure : le médecin ne répond jamais de ses erreurs.",
      },
    ],
    questions: [
      {
        question: "Sganarelle est-il seulement un personnage comique ?",
        plan: [
          "Oui : ivrogne, menteur, il fait rire par ses gestes et son jargon.",
          "Mais il est aussi habile et aide les amoureux.",
          "Son rôle permet à Molière de critiquer les faux savants.",
        ],
      },
      {
        question: "Comment les personnages se trompent-ils les uns les autres ?",
        plan: [
          "Martine trompe Valère et Lucas.",
          "Lucinde et Léandre trompent Géronte par la maladie et le déguisement.",
          "La ruse est l'arme de ceux qui n'ont pas le pouvoir.",
        ],
      },
      {
        question: "Pourquoi Géronte croit-il Sganarelle ?",
        plan: [
          "L'habit, le latin et les grands noms l'impressionnent.",
          "Il veut tellement marier sa fille qu'il ne raisonne plus.",
          "La pièce invite le spectateur à se méfier des apparences.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
