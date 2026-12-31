import type { StudyPath } from "./study-paths";

export const BOULE_DE_SUIF: StudyPath = {
  bookSlug: "boule-de-suif",
  title: "Boule de suif",
  author: "Guy de Maupassant",
  year: 1880,
  exam: "Collège et lycée : une nouvelle souvent étudiée",
  theme: "La guerre, les classes sociales et l'hypocrisie",
  metaTitle: "Boule de suif : résumé, quiz et citations",
  metaDescription:
    "Révisez Boule de suif de Maupassant : plan de lecture, quiz de 20 questions avec les pages, citations vérifiées, questions d'oral et fiche à imprimer.",
  lead: "Lisez la nouvelle en six moments, vérifiez que vous l'avez comprise et préparez votre oral. Chaque réponse vous renvoie à la bonne page.",
  unit: { one: "Moment", many: "Moments" },
  chapterPages: [2, 6, 12, 16, 20, 25],
  lastPage: 27,
  parts: [
    {
      title: "Fuir Rouen",
      from: 1,
      to: 2,
      summary:
        "Les Prussiens occupent Rouen. Dix personnes partent en diligence vers Dieppe et Le Havre : des commerçants, des nobles, deux religieuses, un républicain et Élisabeth Rousset, une prostituée surnommée Boule de Suif. Affamés, tous finissent par manger ses provisions.",
      points: [
        "La voiture rassemble toute une société en petit.",
        "Les « honnêtes gens » méprisent Boule de Suif.",
        "Le panier partagé les rapproche un moment.",
      ],
    },
    {
      title: "Bloqués à Tôtes",
      from: 3,
      to: 4,
      summary:
        "À l'auberge de Tôtes, un officier prussien convoque Boule de Suif : il veut coucher avec elle. Elle refuse par patriotisme. L'officier interdit alors à la diligence de repartir. D'abord indignés, les voyageurs commencent à lui en vouloir.",
      points: [
        "Boule de Suif a plus de dignité que ses compagnons.",
        "Le chantage enferme tout le monde.",
        "La solidarité s'use avec l'attente.",
      ],
    },
    {
      title: "Le sacrifice et l'abandon",
      from: 5,
      to: 6,
      summary:
        "Les voyageurs complotent pour la faire céder : exemples héroïques, religion, paroles du comte. Elle cède. Pendant qu'on boit du champagne, seul Cornudet s'indigne. Le lendemain, dans la voiture, tous la rejettent et mangent sans rien partager : elle pleure.",
      points: [
        "La morale sert à justifier l'intérêt.",
        "Ceux qu'elle a sauvés la méprisent.",
        "La Marseillaise sifflée accompagne ses sanglots.",
      ],
    },
  ],
  quiz: [
    {
      question: "Quelle ville les voyageurs quittent-ils ?",
      options: ["Rouen", "Paris", "Lille"],
      answer: 0,
      page: 3,
      proof: `Les *Prussiens allaient entrer dans Rouen*, disait-on.`,
    },
    {
      question: "Quel est le métier de M. Loiseau ?",
      options: ["Filateur de coton", "Marchand de vins en gros", "Aubergiste"],
      answer: 1,
      page: 6,
      proof: `des *marchands de vins en gros* de la rue Grand-Pont.`,
    },
    {
      question: "Qui est Cornudet ?",
      options: ["Un officier français", "Un noble", "Un démocrate qui attend la République"],
      answer: 2,
      page: 7,
      proof: `il attendait impatiemment la *République* pour obtenir enfin la place méritée`,
    },
    {
      question: "D'où vient le surnom de l'héroïne ?",
      options: ["De son embonpoint", "De son métier à la fabrique", "De sa ville natale"],
      answer: 0,
      page: 8,
      proof: `célèbre par son *embonpoint précoce* qui lui avait valu le surnom de Boule de Suif.`,
    },
    {
      question: "Qui a pensé à emporter des provisions ?",
      options: ["La comtesse", "Boule de Suif", "Les religieuses"],
      answer: 1,
      page: 9,
      proof: `*Boule de Suif* se baissant vivement, retira de sous la banquette un large panier`,
    },
    {
      question: "Qui, le premier, accepte de manger avec elle ?",
      options: ["Le comte", "Cornudet", "Loiseau"],
      answer: 2,
      page: 9,
      proof: `*Loiseau dévorait des yeux la terrine* de poulet.`,
    },
    {
      question: "Quelle est l'opinion politique de Boule de Suif ?",
      options: ["Elle est bonapartiste", "Elle est républicaine", "Elle est orléaniste"],
      answer: 0,
      page: 11,
      proof: `car elle était *bonapartiste*.`,
    },
    {
      question: "Qui demande à parler à Boule de Suif à l'auberge ?",
      options: ["Le maire", "L'officier prussien", "Le curé"],
      answer: 1,
      page: 13,
      proof: `*l'officier prussien* veut vous parler immédiatement.`,
    },
    {
      question: "Pourquoi la diligence ne repart-elle pas ?",
      options: ["La neige bloque la route", "Un cheval est blessé", "Le commandant prussien l'a défendu"],
      answer: 2,
      page: 16,
      proof: `--Ma foi! le *commandant prussien*.`,
    },
    {
      question: "Qui accuse les Prussiens d'être la cause des guerres ou des « grands » ?",
      options: ["Le bedeau", "Le comte", "Loiseau"],
      answer: 0,
      page: 16,
      proof: `*C'est les grands qui font la guerre.*`,
    },
    {
      question: "Que veut l'officier prussien ?",
      options: ["De l'argent", "Coucher avec Boule de Suif", "Les papiers de Cornudet"],
      answer: 1,
      page: 18,
      proof: `*Il veut coucher avec moi!*`,
    },
    {
      question: "Comment les voyageurs réagissent-ils d'abord à la demande de l'officier ?",
      options: ["Ils en rient", "Ils approuvent", "Ils s'indignent"],
      answer: 2,
      page: 18,
      proof: `tant *l'indignation fut vive*.`,
    },
    {
      question: "Pourquoi Boule de Suif se rend-elle à l'église ?",
      options: ["Pour assister à un baptême", "Pour se confesser", "Pour fuir Loiseau"],
      answer: 0,
      page: 20,
      proof: `elle voulut absolument assister à la *cérémonie*.`,
    },
    {
      question: "Quel argument la vieille religieuse apporte-t-elle au complot ?",
      options: ["La pauvreté excuse tout", "Une action blâmable peut devenir méritoire par l'intention", "Il faut obéir au maire"],
      answer: 1,
      page: 22,
      proof: `Une *action blâmable* en soi devient souvent méritoire par`,
    },
    {
      question: "Qui parle à Boule de Suif en tête à tête pour la décider ?",
      options: ["M. Carré-Lamadon", "Mme Loiseau", "Le comte"],
      answer: 2,
      page: 23,
      proof: `alors *le comte*, comme il était convenu, prit le bras de Boule de Suif`,
    },
    {
      question: "Qui dénonce une « infamie » pendant la fête ?",
      options: ["Cornudet", "Loiseau", "Le comte"],
      answer: 0,
      page: 24,
      proof: `*Cornudet* releva brusquement la tête`,
    },
    {
      question: "Comment les voyageurs accueillent-ils Boule de Suif le lendemain ?",
      options: ["Ils la remercient", "Ils se détournent d'elle", "Ils lui offrent une place d'honneur"],
      answer: 1,
      page: 25,
      proof: `tous, d'un même mouvement, *se détournèrent*`,
    },
    {
      question: "Qu'a-t-elle emporté pour ce second trajet ?",
      options: ["Un pâté", "Des œufs durs", "Rien"],
      answer: 2,
      page: 26,
      proof: `*n'avait pu songer à rien*`,
    },
    {
      question: "Que fait Cornudet dans la voiture au retour ?",
      options: ["Il sifflote la Marseillaise", "Il lui donne son pain", "Il joue aux cartes"],
      answer: 0,
      page: 26,
      proof: `se mit à siffloter la _*Marseillaise*_.`,
    },
    {
      question: "Comment finit la nouvelle ?",
      options: ["Boule de Suif rit", "Boule de Suif pleure", "Les voyageurs s'excusent"],
      answer: 1,
      page: 27,
      proof: `Et *Boule de Suif pleurait toujours*`,
    },
  ],
  quotes: [
    { start: "Car la haine de l'Étranger arme toujours", end: "quelques Intrépides prêts à mourir pour une Idée.", page: 5, theme: "Guerre", use: "Pour les résistances obscures face à l'occupant." },
    { start: "car l'amour légal", end: "le prend toujours de haut avec son libre confrère.", page: 8, theme: "Hypocrisie", use: "Pour le mépris des femmes mariées." },
    { start: "Bien que de conditions différentes,", end: "ils se sentaient frères par l'argent", page: 8, theme: "Argent", use: "Pour l'alliance des riches." },
    { start: "Il ne faut jamais résister", end: "aux gens qui sont les plus forts.", page: 13, theme: "Lâcheté", use: "La morale du comte : se soumettre." },
    { start: "Voyez-vous, monsieur, entre pauvres gens, faut bien qu'on s'aide ...", end: "C'est les grands qui font la guerre.", page: 16, theme: "Guerre", use: "Pour la sagesse des humbles." },
    { start: "Quand il y a des Prussiens", end: "dans la maison,", page: 15, theme: "Dignité", use: "Pour la pudeur patriotique de Boule de Suif." },
    { start: "rien, à son avis, ne pouvait déplaire au Seigneur", end: "quand l'intention était louable.", page: 22, theme: "Hypocrisie", use: "Pour la religion mise au service du complot." },
    { start: "Je vous dis à tous", end: "que vous venez de faire une infamie!", page: 24, theme: "Dénonciation", use: "La seule voix qui condamne les complices." },
    { start: "Elle se sentait en même temps indignée contre tous ses voisins,", end: "et humiliée d'avoir cédé", page: 25, theme: "Dignité", use: "Pour ce que ressent la victime." },
    { start: "Elle se sentait noyée dans le mépris", end: "de ces gredins honnêtes", page: 26, theme: "Hypocrisie", use: "L'expression clé : des honnêtes gens qui sont des gredins." },
  ],
  oral: [
    {
      question: "Pourquoi peut-on dire que la diligence est une société en miniature ?",
      hints: [
        { label: "Les riches", text: "Marchands, industriel, comte.", page: 6 },
        { label: "Les autres", text: "Religieuses et démocrate.", page: 7 },
        { label: "L'exclue", text: "Boule de Suif, à part.", page: 8 },
      ],
    },
    {
      question: "Qui est le plus digne dans cette histoire ?",
      hints: [
        { label: "La générosité", text: "Elle partage son panier.", page: 10 },
        { label: "Le refus", text: "Pas devant l'ennemi.", page: 15 },
        { label: "Les larmes", text: "Humiliée par ceux qu'elle a sauvés.", page: 27 },
      ],
    },
    {
      question: "Comment les voyageurs justifient-ils leur lâcheté ?",
      hints: [
        { label: "Le métier", text: "L'argument de Mme Loiseau.", page: 20 },
        { label: "L'histoire", text: "Les femmes héroïques.", page: 21 },
        { label: "La religion", text: "La religieuse.", page: 22 },
      ],
    },
    {
      question: "Que montre le repas du retour ?",
      hints: [
        { label: "Le reflet", text: "Il répond au premier repas.", page: 26 },
        { label: "L'égoïsme", text: "Personne ne partage.", page: 26 },
        { label: "La musique", text: "La Marseillaise.", page: 27 },
      ],
    },
  ],
  sheet: {
    story:
      "Pendant la guerre de 1870, des voyageurs bloqués par un officier prussien poussent Boule de Suif à lui céder pour pouvoir repartir, puis la rejettent avec mépris.",
    people: [
      { name: "Boule de Suif", text: "Élisabeth Rousset, prostituée généreuse et patriote" },
      { name: "Cornudet", text: "démocrate, grand parleur" },
      { name: "M. et Mme Loiseau", text: "marchands de vins, grossiers et intéressés" },
      { name: "M. et Mme Carré-Lamadon", text: "industriel du coton et sa jeune femme" },
      { name: "Le comte et la comtesse de Bréville", text: "la noblesse" },
      { name: "Les deux religieuses", text: "piété au service du complot" },
      { name: "L'officier prussien", text: "celui qui fait le chantage" },
    ],
    themes: [
      { name: "La guerre", text: "l'occupation et ses lâchetés" },
      { name: "Les classes sociales", text: "les riches face à une femme méprisée" },
      { name: "L'hypocrisie", text: "la morale au service de l'intérêt" },
      { name: "Le patriotisme", text: "vrai chez elle, en paroles chez d'autres" },
    ],
    quotes: [3, 4, 6, 7, 9],
    passages: [
      { name: "Le portrait de Boule de Suif", page: 8 },
      { name: "Le panier", page: 9 },
      { name: "La convocation", page: 13 },
      { name: "Le complot", page: 21 },
      { name: "Les larmes du retour", page: 27 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Le contexte",
        paragraphs: [
          "La nouvelle paraît en 1880 dans Les Soirées de Médan, un recueil de récits sur la guerre de 1870 réunis autour de Zola. Elle rend Maupassant célèbre.",
          "L'auteur, né en Normandie, a lui-même été mobilisé pendant cette guerre.",
        ],
      },
      {
        title: "La structure",
        paragraphs: [
          "Le récit forme une boucle : un voyage, une halte forcée, un second voyage.",
          "Les deux repas dans la diligence se répondent : au premier elle donne tout, au second elle ne reçoit rien.",
        ],
      },
      {
        title: "L'écriture",
        paragraphs: [
          "Le narrateur décrit avec précision et ironie : les « honnêtes gens » se jugent eux-mêmes par leurs actes.",
          "La stratégie contre Boule de Suif est racontée avec le vocabulaire d'un siège militaire : blocus, attaques, citadelle.",
          "Maupassant évite de commenter longuement : les détails parlent.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "La vraie résistance vient ici de la personne la moins considérée. La nouvelle interroge ce que vaut la respectabilité.",
          "On peut la rapprocher d'autres récits de Maupassant sur la guerre, comme Mademoiselle Fifi.",
        ],
      },
    ],
    passages: [
      {
        title: "La déroute",
        page: 3,
        quote: "Les Prussiens allaient entrer dans Rouen, disait-on.",
        comment:
          "La nouvelle s'ouvre sur une armée vaincue et une ville qui attend. La peur explique les compromis qui suivront.",
      },
      {
        title: "Le panier",
        page: 9,
        quote: "Tous les regards étaient tendus vers elle.",
        comment:
          "La femme qu'on ne voulait pas voir devient le centre de l'attention : la faim renverse la hiérarchie.",
      },
      {
        title: "La colère",
        page: 18,
        quote: "Il veut coucher avec moi!",
        comment:
          "La demande, dite sans détour, révèle le chantage. L'indignation générale est vive mais ne durera pas.",
      },
      {
        title: "Le siège",
        page: 21,
        quote: "On prépara longuement le blocus, comme pour une forteresse investie.",
        comment:
          "La comparaison militaire montre que les voyageurs font la guerre à leur propre compatriote, à la place de l'ennemi.",
      },
      {
        title: "La fin",
        page: 27,
        quote: "Et Boule de Suif pleurait toujours",
        comment:
          "Aucune réparation n'arrive. Les sanglots entre deux couplets de la Marseillaise accusent les passagers sans un mot du narrateur.",
      },
    ],
    questions: [
      {
        question: "La nouvelle est-elle une satire de la bourgeoisie ?",
        plan: [
          "Oui : avarice, hypocrisie et lâcheté des notables.",
          "La noblesse et la religion ne sont pas épargnées.",
          "Même Cornudet, qui parle beaucoup, n'agit pas pour l'aider.",
        ],
      },
      {
        question: "Boule de Suif est-elle une héroïne ?",
        plan: [
          "Elle est généreuse et courageuse.",
          "Elle résiste à l'ennemi puis cède sous la pression des siens.",
          "Son abandon fait d'elle une victime plus qu'une vaincue.",
        ],
      },
      {
        question: "Quel rôle joue la nourriture ?",
        plan: [
          "Elle rapproche les voyageurs au début.",
          "Elle révèle les caractères.",
          "Au retour, son refus exprime l'exclusion.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
