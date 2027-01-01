// Maupassant, « La Ficelle » (1883) : dans le PDF du recueil Miss Harriet du site, pages 75 à 79.
import type { StudyPath } from "./study-paths";

export const LA_FICELLE: StudyPath = {
  bookSlug: "miss-harriet-l-orient-un-million",
  title: "La Ficelle",
  author: "Guy de Maupassant",
  year: 1883,
  exam: "Lycée marocain, tronc commun",
  theme: "La nouvelle réaliste",
  source: {
    label: "œuvres au programme du lycée marocain",
    url: "https://www.profziani.com/les-textes-des-oeuvres-au-programme-du-lycee.html",
  },
  metaTitle: "La Ficelle de Maupassant : résumé, quiz et analyse",
  metaDescription:
    "La Ficelle en quatre moments : résumé, quiz de 20 questions avec la page, citations, analyse, sujets avec plan et fiche à imprimer.",
  lead: "Lisez la nouvelle de Maupassant, suivez maître Hauchecorne du marché de Goderville à sa mort, et comprenez comment une rumeur détruit un homme. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Moment", many: "Moments" },
  unitStarts: [
    "Sur toutes les routes autour de Goderville",
    "Tout à coup le tambour roula",
    "La nouvelle s’était répandue.",
    "Hauchecorne balbutia",
  ],
  chapterPages: [75, 76, 78, 79],
  lastPage: 79,
  parts: [
    {
      title: "Le marché et le bout de ficelle",
      from: 1,
      to: 1,
      summary:
        "C'est jour de marché à Goderville. Maître Hauchecorne, paysan normand économe, ramasse par terre un petit bout de ficelle. Il s'aperçoit que Malandain, le bourrelier avec qui il est fâché, le regarde. Honteux, il cache sa trouvaille et fait semblant de chercher autre chose.",
      points: [
        "La longue description plante le monde paysan.",
        "Le geste est minuscule et banal.",
        "La honte pousse le personnage à agir de façon suspecte.",
      ],
    },
    {
      title: "L'accusation",
      from: 2,
      to: 2,
      summary:
        "Pendant le repas à l'auberge, le crieur public annonce la perte d'un portefeuille contenant cinq cents francs. Le brigadier emmène Hauchecorne chez le maire : Malandain prétend l'avoir vu ramasser le portefeuille. Le vieil homme montre la ficelle, mais personne ne le croit.",
      points: [
        "Un témoin suffit à créer le soupçon.",
        "La vérité paraît ridicule à côté de l'accusation.",
        "La fouille ne donne rien, mais le doute reste.",
      ],
    },
    {
      title: "La rumeur",
      from: 3,
      to: 3,
      summary:
        "Hauchecorne raconte partout son histoire. Le lendemain, un valet de ferme rapporte le portefeuille : le paysan triomphe. Mais la semaine suivante, au marché, on continue de se moquer de lui : on croit qu'il a fait rapporter l'objet par un complice.",
      points: [
        "La preuve de son innocence ne suffit pas.",
        "La répétition du récit le rend suspect.",
        "Sa réputation de malin se retourne contre lui.",
      ],
    },
    {
      title: "La fin de Hauchecorne",
      from: 4,
      to: 4,
      summary:
        "Plus il se justifie, moins on le croit. On lui fait raconter « la Ficelle » pour s'amuser. Il dépérit, s'alite à la fin de décembre et meurt au début de janvier en répétant, dans son délire, qu'il n'a ramassé qu'une ficelle.",
      points: [
        "L'obsession occupe tout son esprit.",
        "La communauté s'amuse de sa souffrance.",
        "La mort vient d'une injustice que personne ne répare.",
      ],
    },
  ],
  quiz: [
    { question: "Pourquoi les paysans vont-ils à Goderville ?", options: ["C'est jour de marché", "C'est jour de fête", "Pour un enterrement"], answer: 0, proof: "car *c’était jour de marché*.", page: 75 },
    { question: "D'où vient maître Hauchecorne ?", options: ["De Manerville", "De Bréauté", "De Montivilliers"], answer: 1, proof: "Maître Hauchecorne, *de Bréauté*, venait d’arriver à Goderville", page: 75 },
    { question: "Que ramasse-t-il par terre ?", options: ["Une pièce de monnaie", "Un portefeuille", "Un petit bout de ficelle"], answer: 2, proof: "il aperçut par terre *un petit bout de ficelle*.", page: 75 },
    { question: "De quoi souffre-t-il ?", options: ["De rhumatismes", "De la fièvre", "De la vue"], answer: 0, proof: "car il souffrait *de rhumatismes*.", page: 75 },
    { question: "Qui le regarde ramasser la ficelle ?", options: ["Le maire", "Malandain, le bourrelier", "Le brigadier"], answer: 1, proof: "maître *Malandain, le bourrelier*, qui le regardait.", page: 75 },
    { question: "Qui annonce la perte du portefeuille ?", options: ["Le curé", "L'aubergiste", "Le crieur public"], answer: 2, proof: "*le crieur public* lança d’une voix saccadée", page: 76 },
    { question: "Combien d'argent le portefeuille contient-il ?", options: ["Cinq cents francs", "Vingt francs", "Mille francs"], answer: 0, proof: "contenant *cinq cents francs*", page: 76 },
    { question: "À qui appartient le portefeuille ?", options: ["À maître Jourdain", "À maître Houlbrèque", "À maître Breton"], answer: 1, proof: "le portefeuille perdu par *maître Houlbrèque*, de Manerville.", page: 77 },
    { question: "Qui vient chercher Hauchecorne à l'auberge ?", options: ["Le maire", "Malandain", "Le brigadier de gendarmerie"], answer: 2, proof: "quand *le brigadier de gendarmerie* parut sur le seuil.", page: 76 },
    { question: "Qui est le maire ?", options: ["Le notaire de l'endroit", "Un gros fermier", "L'aubergiste"], answer: 0, proof: "C’était *le notaire de l’endroit*", page: 77 },
    { question: "Que montre Hauchecorne pour se défendre ?", options: ["Ses papiers", "Le bout de corde", "Une lettre"], answer: 1, proof: "il en retira *le petit bout de corde*.", page: 77 },
    { question: "Que trouve-t-on quand on fouille Hauchecorne ?", options: ["Le portefeuille", "Quelques billets", "Rien"], answer: 2, proof: "*On ne trouva rien sur lui.*", page: 77 },
    { question: "Qui rapporte le portefeuille ?", options: ["Marius Paumelle, un valet de ferme", "Malandain", "Un maquignon"], answer: 0, proof: "*Marius Paumelle*, valet de ferme", page: 78 },
    { question: "Pourquoi le valet n'a-t-il pas su à qui appartenait le portefeuille ?", options: ["Il était vide", "Il ne savait pas lire", "Il était étranger"], answer: 1, proof: "mais *ne sachant pas lire*", page: 78 },
    { question: "De quoi accuse-t-on ensuite Hauchecorne ?", options: ["D'avoir menti au maire sur son nom", "D'avoir volé une vache", "D'avoir fait rapporter le portefeuille par un complice"], answer: 2, proof: "par un compère, *par un complice*.", page: 79 },
    { question: "Qu'est-ce qui rend son innocence difficile à prouver ?", options: ["Sa réputation de malice", "Son silence", "Son absence du marché"], answer: 0, proof: "*sa malice étant connue*.", page: 79 },
    { question: "Quel effet ont ses explications de plus en plus longues ?", options: ["On le croit mieux", "On le croit d'autant moins", "On l'arrête"], answer: 1, proof: "On le croyait *d’autant moins*", page: 79 },
    { question: "Pourquoi les plaisants lui font-ils raconter « la Ficelle » ?", options: ["Pour l'aider", "Pour prévenir la justice", "Pour s'amuser"], answer: 2, proof: "lui faisaient conter « la Ficelle » *pour s’amuser*", page: 79 },
    { question: "Quand meurt-il ?", options: ["Dans les premiers jours de janvier", "Au printemps", "Le soir du marché"], answer: 0, proof: "Il mourut *dans les premiers jours de janvier*", page: 79 },
    { question: "Que répète-t-il en mourant ?", options: ["Le nom de Malandain", "Une 'tite ficelle", "Je suis riche"], answer: 1, proof: "*Une ’tite ficelle…* une ’tite ficelle…", page: 79 },
  ],
  quotes: [
    { start: "Maître Hauchecorne, économe en vrai Normand,", end: "pensa que tout était bon à ramasser qui peut servir", theme: "Caractère", use: "Pour expliquer le geste qui déclenche tout.", page: 75 },
    { start: "Maître Hauchecorne fut pris d’une sorte de honte", end: "d’être vu ainsi par son ennemi", theme: "Honte", use: "Pour montrer pourquoi il se cache.", page: 75 },
    { start: "Tout cela sentait l’étable,", end: "le lait et le fumier, le foin et la sueur", theme: "Réalisme", use: "Pour la description du marché par les sensations.", page: 75 },
    { start: "Il eut beau protester,", end: "on ne le crut pas.", theme: "Injustice", use: "Pour la phrase qui résume la nouvelle.", page: 77 },
    { start: "Et il se mit à raconter l’histoire de la ficelle.", end: "On ne le crut pas. On riait.", theme: "Rumeur", use: "Pour la réaction moqueuse du village.", page: 78 },
    { start: "Y a rien qui vous nuit comme", end: "d’être en réprobation pour une menterie.", theme: "Réputation", use: "Pour le langage paysan et l'importance de l'honneur.", page: 78 },
    { start: "Allons, allons, vieille pratique,", end: "je la connais, ta ficelle !", theme: "Soupçon", use: "Pour montrer que la preuve n'a rien changé.", page: 78 },
    { start: "Son innocence lui apparaissait confusément comme impossible à prouver,", end: "sa malice étant connue.", theme: "Réputation", use: "Pour le piège dans lequel il est pris.", page: 79 },
    { start: "Son esprit, atteint à fond,", end: "s’affaiblissait.", theme: "Obsession", use: "Pour les effets de l'injustice sur le personnage.", page: 79 },
    { start: "Une ’tite ficelle… une ’tite ficelle…", end: "t’nez, la voilà, m’sieu le maire.", theme: "Obsession", use: "Pour la chute : il se défend jusqu'à la mort.", page: 79 },
  ],
  oral: [
    {
      question: "Hauchecorne est-il seulement une victime ?",
      hints: [
        { label: "Sa faute.", text: "Il se cache et fait semblant de chercher.", page: 75 },
        { label: "Sa réputation.", text: "On le sait capable de la ruse dont on l'accuse.", page: 79 },
        { label: "Son acharnement.", text: "Plus il raconte, moins on le croit.", page: 79 },
      ],
    },
    {
      question: "Quel rôle joue la foule ?",
      hints: [
        { label: "Le décor.", text: "Une cohue d'hommes et de bêtes.", page: 75 },
        { label: "Les rires.", text: "On écoute sans indignation, pour s'amuser.", page: 78 },
        { label: "La condamnation.", text: "Toute la table rit de ses protestations.", page: 79 },
      ],
    },
    {
      question: "Comment Maupassant rend-il le monde paysan réel ?",
      hints: [
        { label: "Les corps.", text: "Les jambes tordues par le travail.", page: 75 },
        { label: "Le repas.", text: "Les broches, les odeurs, le cidre.", page: 76 },
        { label: "La langue.", text: "Le patois normand des dialogues.", page: 77 },
      ],
    },
    {
      question: "Pourquoi le titre est-il bien choisi ?",
      hints: [
        { label: "L'objet.", text: "Une chose sans aucune valeur.", page: 75 },
        { label: "La preuve.", text: "La seule défense du personnage.", page: 77 },
        { label: "Le surnom.", text: "Son malheur devient une histoire drôle.", page: 79 },
      ],
    },
  ],
  sheet: {
    story:
      "Au marché de Goderville, maître Hauchecorne ramasse un bout de ficelle sous le regard de son ennemi Malandain. Accusé d'avoir pris un portefeuille perdu, il n'est pas cru. Même après le retour du portefeuille, on le soupçonne encore. Il meurt, épuisé, en se justifiant.",
    people: [
      { name: "Maître Hauchecorne", text: "vieux paysan économe et rusé" },
      { name: "Malandain", text: "bourrelier, son ennemi et accusateur" },
      { name: "Le maire", text: "notaire, incrédule" },
      { name: "Maître Houlbrèque", text: "propriétaire du portefeuille" },
      { name: "Marius Paumelle", text: "valet qui rapporte le portefeuille" },
    ],
    themes: [
      { name: "La rumeur", text: "un soupçon qui ne s'efface pas" },
      { name: "La réputation", text: "le malin qu'on ne croit plus" },
      { name: "La cruauté", text: "le village s'amuse" },
      { name: "La vie paysanne", text: "marché, auberge, patois" },
    ],
    quotes: [0, 1, 3, 7, 9],
    passages: [
      { name: "La ficelle ramassée", page: 75 },
      { name: "Devant le maire", page: 77 },
      { name: "La mort de Hauchecorne", page: 79 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Maupassant publie « La Ficelle » en 1883 dans le journal Le Gaulois ; la nouvelle entre ensuite dans le recueil « Miss Harriet ».",
          "Né en Normandie, il décrit les paysans qu'il a observés : le marché, l'auberge, le patois, l'attachement à l'argent. C'est le cadre d'une nouvelle réaliste.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "La situation initiale est longue : le marché est décrit avant que le héros apparaisse. L'élément déclencheur est minuscule, une ficelle ramassée.",
          "Le retour du portefeuille semble dénouer l'intrigue, mais c'est un faux dénouement : le soupçon change de forme et la chute arrive avec la mort.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Le narrateur compare souvent hommes et bêtes et détaille les corps et les odeurs. Il montre sans commenter.",
          "Le discours direct en patois donne de la vie aux personnages. La répétition de l'histoire fait sentir l'obsession.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "La nouvelle montre la force d'une rumeur : une fois le soupçon installé, chaque explication le nourrit. La question reste très actuelle avec les réseaux sociaux.",
          "On peut la rapprocher de « La Parure » : dans les deux récits, un objet sans grande importance apparente décide d'une vie.",
        ],
      },
    ],
    passages: [
      { title: "La foule", quote: "une cohue d’humains et de bêtes mélangés.", comment: "Le mot « cohue » et le mélange avec les bêtes donnent une image peu flatteuse du groupe.", page: 75 },
      { title: "Le geste caché", quote: "Il cacha brusquement sa trouvaille sous sa blouse", comment: "L'adverbe « brusquement » montre un geste qui paraîtra coupable.", page: 75 },
      { title: "Le serment", quote: "C’est pourtant la vérité du bon Dieu, la sainte vérité", comment: "Plus il jure, plus ses paroles paraissent excessives au maire.", page: 77 },
      { title: "Le piège", quote: "Il comprenait enfin. On l’accusait d’avoir fait reporter le portefeuille", comment: "Le personnage découvre la nouvelle forme de l'accusation : la preuve ne sert à rien.", page: 79 },
      { title: "La chute", quote: "il attestait son innocence", comment: "Jusqu'au délire, il plaide sa cause : l'injustice l'a détruit.", page: 79 },
    ],
    questions: [
      { question: "En quoi La Ficelle est-elle une nouvelle réaliste ?", plan: ["Un lieu précis et un milieu paysan.", "Des détails concrets et le patois.", "Un fait ordinaire aux conséquences graves."] },
      { question: "De quoi Hauchecorne meurt-il vraiment ?", plan: ["De l'accusation injuste.", "De la moquerie de la communauté.", "De son propre acharnement à se justifier."] },
      { question: "Peut-on arrêter une rumeur ?", plan: ["L'exemple de la nouvelle : la preuve ne suffit pas.", "Ce qui nourrit la rumeur.", "Les moyens d'y résister aujourd'hui."] },
    ],
  },
  checked: "2026-12-31",
};
