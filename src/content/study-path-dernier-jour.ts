// Hugo, « Le Dernier Jour d'un condamné » : PDF du site (Œuvres complètes, 1881), préfaces puis 49 chapitres.
// Les pages valent 0 tant que `node scripts/fill-study-pages.mjs le-dernier-jour-d-un-condamne` n'a pas été
// lancé sur une machine qui a le PDF : le script trouve chaque citation, chaque preuve et chaque début de
// chapitre dans le PDF, écrit les pages ici, puis `check-study-paths.mjs` vérifie le tout.
// Une page à zéro suivie de /* qN */ reprend la page de la citation N, /* zN */ celle de la question N du quiz.
import type { StudyPath } from "./study-paths";

export const DERNIER_JOUR: StudyPath = {
  bookSlug: "le-dernier-jour-d-un-condamne",
  title: "Le Dernier Jour d'un condamné",
  author: "Victor Hugo",
  year: 1829,
  exam: "Bac marocain, 1re année (examen régional de français)",
  theme: "Un plaidoyer contre la peine de mort",
  source: {
    label: "programme de français de 1re année du baccalauréat (Maroc)",
    url: "https://www.9rayti.com/doros/programme/francais-1ere-annee-du-baccalaureat",
  },
  metaTitle: "Le Dernier Jour d'un condamné : réviser pour le bac marocain",
  metaDescription:
    "Le roman de Victor Hugo en 49 chapitres pour l'examen régional : planning de lecture, quiz de 20 questions avec la page, citations, analyse, oral et fiche à imprimer.",
  lead: "Lisez le journal du condamné, vérifiez que vous avez suivi ses dernières semaines et entraînez-vous pour l'examen. Chaque réponse renvoie à la bonne page.",
  chapterPages: [24, 25, 28, 28, 29, 29, 30, 31, 31, 32, 32, 33, 34, 38, 39, 40, 41, 41, 42, 42, 42, 44, 48, 51, 51, 51, 52, 52, 53, 53, 54, 55, 56, 58, 58, 58, 59, 59, 59, 60, 60, 61, 63, 65, 65, 65, 66, 66, 70],
  lastPage: 71,
  parts: [
    {
      title: "Condamné à mort",
      from: 1,
      to: 5,
      summary:
        "Un homme dont on ne connaîtra ni le nom ni le crime vit depuis cinq semaines avec la pensée de sa condamnation. Il raconte le verdict prononcé un matin d'août, son transfert à Bicêtre et son pourvoi en cassation.",
      points: [
        "La première phrase, « Condamné à mort ! », revient comme une obsession.",
        "Le procès est vécu au présent, du point de vue de l'accusé.",
        "À Bicêtre, la camisole de force et la surveillance lui retirent tout.",
      ],
    },
    {
      title: "Écrire dans le cachot",
      from: 6,
      to: 12,
      summary:
        "Il décide d'écrire ce qu'il ressent, pour que son journal serve un jour à arrêter les juges. Il compte les jours qui lui restent, fait son testament, pense à sa mère, à sa femme et à sa fille Marie, puis lit sur les murs les noms des condamnés qui l'ont précédé.",
      points: [
        "Le journal devient un témoignage adressé aux juges et aux lecteurs.",
        "La famille donne un visage humain au condamné.",
        "Les inscriptions du cachot montrent une longue suite d'exécutions.",
      ],
    },
    {
      title: "La prison et le bagne",
      from: 13,
      to: 18,
      summary:
        "Depuis une fenêtre, il assiste au ferrage des forçats qui partent pour le bagne de Toulon, puis s'évanouit. À l'infirmerie, il entend une jeune fille chanter une chanson en argot et rêve de s'évader.",
      points: [
        "La scène du ferrage montre la violence de la justice ordinaire.",
        "Le condamné envie les forçats : eux, au moins, vivront.",
        "La chanson en argot révèle une autre langue, celle de la prison.",
      ],
    },
    {
      title: "Le dernier matin",
      from: 19,
      to: 28,
      summary:
        "On lui annonce que son pourvoi est rejeté et que l'exécution aura lieu le jour même. Un prêtre vient le voir, puis une voiture l'emmène à Paris, à la Conciergerie, où un autre condamné, le friauche, lui raconte sa vie et lui prend sa redingote. Dans sa nouvelle cellule, il pense à sa fille Marie et tente d'imaginer la guillotine.",
      points: [
        "Le temps se resserre : tout se passe désormais en une journée.",
        "Le prêtre récite des phrases toutes faites qui ne le touchent pas.",
        "Le friauche montre ce que la société fait des pauvres et des criminels.",
      ],
    },
    {
      title: "Attendre à la Conciergerie",
      from: 29,
      to: 42,
      summary:
        "Il espère encore la grâce du roi. Le prêtre revient sans le toucher, un architecte mesure les murs, et un gendarme lui demande des numéros de loterie : le condamné tente d'échanger leurs habits pour s'évader, sans succès. Il revit ensuite son enfance et son premier amour, Pepa, réfute ceux qui disent qu'on ne souffre pas, puis fait un cauchemar.",
      points: [
        "Les souvenirs heureux rendent la mort plus cruelle.",
        "Il réfute ceux qui disent qu'on ne souffre pas.",
        "L'espoir et le désespoir alternent jusqu'au bout.",
      ],
    },
    {
      title: "Jusqu'à quatre heures",
      from: 43,
      to: 49,
      summary:
        "Sa fille Marie lui rend visite et ne le reconnaît pas. Les pages où il voulait raconter son histoire manquent. On lui coupe les cheveux, on le lie et on le conduit en charrette vers la place de Grève, au milieu de la foule. Monté dans une salle de l'Hôtel de Ville pour une dernière déclaration, il supplie qu'on lui accorde sa grâce, et le récit s'arrête à quatre heures, l'heure de l'exécution.",
      points: [
        "La scène avec Marie est le sommet de l'émotion.",
        "Le crime reste inconnu : le livre vise la peine, pas le cas.",
        "La fin coupe le journal au moment où la vie s'arrête.",
      ],
    },
  ],
  quiz: [
    { question: "Depuis combien de temps vit-il avec la pensée de sa condamnation ?", options: ["Trois jours", "Cinq semaines", "Six mois"], answer: 1, proof: "Voilà *cinq semaines* que j'habite avec cette pensée", page: 24 },
    { question: "En quel mois le verdict est-il prononcé ?", options: ["En août", "En décembre", "En mars"], answer: 0, proof: "C'était par une belle matinée d'*août*.", page: 25 },
    { question: "Selon ce qu'il a lu, que sont tous les hommes ?", options: ["Des juges", "Des innocents", "Des condamnés à mort avec des sursis indéfinis"], answer: 2, proof: "les hommes sont tous condamnés à mort avec des *sursis indéfinis*.", page: 28 },
    { question: "Dans quelle prison la voiture noire le conduit-elle ?", options: ["La Roquette", "Bicêtre", "La Conciergerie"], answer: 1, proof: "La voiture noire me transporta ici, dans ce hideux *Bicêtre*.", page: 28 },
    { question: "Quel recours a-t-il formé contre sa condamnation ?", options: ["Un pourvoi en cassation", "Une lettre au roi", "Un appel au peuple"], answer: 0, proof: "Je m'étais pourvu en *cassation*.", page: 29 },
    { question: "Que lui met-on pour emprisonner ses bras ?", options: ["Des menottes", "Des chaînes", "La camisole de force"], answer: 2, proof: "*la camisole de force*, une espèce de sac de toile à voilure, emprisonna mes bras", page: 29 },
    { question: "Pourquoi décide-t-il d'écrire ?", options: ["Parce qu'il a le moyen de le faire", "Pour demander de l'argent", "Pour accuser un complice"], answer: 0, proof: "Puisque j'ai *le moyen d'écrire*, pourquoi ne le ferais-je pas ?", page: 29 },
    { question: "Qu'espère-t-il que son journal arrêtera un jour ?", options: ["Le bourreau", "Le juge prêt à juger", "Le roi"], answer: 1, proof: "que cela *arrête le juge prêt à juger*,", page: 30 },
    { question: "Combien de jours de délai a-t-il pour le pourvoi ?", options: ["Huit jours", "Un mois", "Trois jours"], answer: 2, proof: "*Trois jours* de délai après l'arrêt prononcé pour le pourvoi en cassation.", page: 31 },
    { question: "Que vient-il de faire au début du chapitre IX ?", options: ["Son testament", "Une prière", "Une lettre à sa femme"], answer: 0, proof: "Je viens de faire mon *testament*.", page: 31 },
    { question: "Qui laisse-t-il derrière lui ?", options: ["Un frère et une sœur", "Une mère, une femme et un enfant", "Personne"], answer: 1, proof: "Je laisse *une mère*, je laisse *une femme*, je laisse *un enfant*.", page: 31 },
    { question: "Quel âge a sa fille ?", options: ["Trois ans", "Huit ans", "Six mois"], answer: 0, proof: "Une petite fille de *trois ans*, douce, rose, frêle", page: 31 },
    { question: "Comment s'appelle sa fille ?", options: ["Pepa", "Marie", "Jeanne"], answer: 1, proof: "ma pauvre petite *Marie*", page: 32 },
    { question: "Quelle est la taille de son cachot ?", options: ["Huit pieds carrés", "Une grande salle", "Deux mètres sur un"], answer: 0, proof: "*Huit pieds carrés*", page: 32 },
    { question: "Que fait-il pendant la nuit dans son cachot ?", options: ["Il dort", "Il promène sa lampe sur les murs", "Il chante"], answer: 1, proof: "j'ai *promené ma lampe sur les quatre murs* de ma cellule.", page: 32 },
    { question: "Quel nom de condamné lit-il sur le mur ?", options: ["Lacenaire", "Cartouche", "Papavoine"], answer: 2, proof: "du nom de *Papavoine* j'ai arraché une énorme toile d'araignée", page: 33 },
    { question: "Après la visite des médecins et des geôliers, que subissent les forçats ?", options: ["Le ferrage", "Le procès", "La grâce"], answer: 0, proof: "après la visite des geôliers, *le ferrage*.", page: 37 },
    { question: "À quelle ville la place de Grève est-elle comparée ?", options: ["Brest", "Toulon", "Rochefort"], answer: 1, proof: "La Grève est soeur de *Toulon*.", page: 38 },
    { question: "Comment se décrit-il quand on le dit malade ?", options: ["Vieux et usé", "Faible et fiévreux", "Jeune, sain et fort"], answer: 2, proof: "je suis *jeune, sain et fort*.", page: 39 },
    { question: "Que rêve-t-il de faire s'il s'évadait ?", options: ["Courir à travers champs", "Se venger du juge", "Partir en Angleterre"], answer: 0, proof: "si je m'évadais, comme je *courrais à travers champs* !", page: 41 },
  ],
  quotes: [
    { start: "Condamné à mort !", end: "Voilà cinq semaines que j'habite avec cette pensée", theme: "Obsession", use: "Pour la première phrase, qui revient comme une hantise.", page: 24 },
    { start: "les hommes sont tous condamnés à mort", end: "avec des sursis indéfinis.", theme: "Condition humaine", use: "Pour la réflexion du condamné sur le sort commun.", page: 28 },
    { start: "Puisque j'ai le moyen d'écrire,", end: "pourquoi ne le ferais-je pas ?", theme: "Écriture", use: "Pour la naissance du journal.", page: 29 },
    { start: "que cela arrête le juge", end: "prêt à juger,", theme: "Plaidoyer", use: "Pour le but du journal : agir sur les juges.", page: 30 },
    { start: "Je laisse une mère,", end: "je laisse une femme, je laisse un enfant.", theme: "Famille", use: "Pour montrer que la peine frappe aussi des innocents.", page: 31 },
    { start: "Une petite fille de trois ans,", end: "douce, rose, frêle", theme: "Famille", use: "Pour le portrait de Marie, qui rend le condamné humain.", page: 31 },
    { start: "Huit pieds carrés ;", end: "quatre murailles de pierre de taille", theme: "Prison", use: "Pour l'enfermement décrit avec précision.", page: 32 },
    { start: "La Grève", end: "est soeur de Toulon.", theme: "Prison", use: "Pour relier la guillotine et le bagne.", page: 38 },
    { start: "On dirait que les hommes veulent mettre le ciel de moitié", end: "dans leur office de bourreaux.", theme: "Plaidoyer", use: "Pour la critique d'une justice qui se croit sacrée.", page: 39 },
    { start: "Ah ! qu'une prison", end: "est quelque chose d'infâme !", theme: "Prison", use: "Pour la condamnation de la prison elle-même.", page: 41 },
  ],
  oral: [
    {
      question: "Pourquoi ne connaît-on ni le nom ni le crime du condamné ?",
      hints: [
        { label: "Un homme comme un autre.", text: "Il était un homme comme un autre homme avant le verdict.", page: 24 },
        { label: "Tous concernés.", text: "Tous les hommes sont condamnés à mort avec des sursis indéfinis.", page: 28 },
        { label: "Le but.", text: "Le journal doit arrêter le juge, quel que soit le crime.", page: 30 },
      ],
    },
    {
      question: "Comment Hugo nous fait-il partager l'angoisse du condamné ?",
      hints: [
        { label: "La hantise.", text: "La même phrase ouvre deux chapitres.", page: 24 },
        { label: "Le décompte.", text: "Il compte les jours de délai qui lui restent.", page: 31 },
        { label: "Le lieu.", text: "Le cachot est décrit mesure par mesure.", page: 32 },
      ],
    },
    {
      question: "Quel rôle joue la famille du condamné ?",
      hints: [
        { label: "Les victimes.", text: "Il laisse une mère, une femme et un enfant.", page: 31 },
        { label: "Marie.", text: "Le portrait de sa fille de trois ans.", page: 31 },
        { label: "Le testament.", text: "Il fait son testament et pense à leur avenir.", page: 31 },
      ],
    },
    {
      question: "Le roman critique-t-il seulement la guillotine ?",
      hints: [
        { label: "Le bagne.", text: "Le ferrage des forçats est aussi une violence.", page: 37 },
        { label: "La prison.", text: "« Une prison est quelque chose d'infâme. »", page: 41 },
        { label: "La société.", text: "La Grève et Toulon sont deux faces d'un même système.", page: 38 },
      ],
    },
  ],
  sheet: {
    story:
      "Un condamné à mort dont on ignore le nom et le crime tient le journal de ses dernières semaines, de Bicêtre à la Conciergerie. Il pense à sa famille, voit partir les forçats, espère la grâce, reçoit la visite de sa fille qui ne le reconnaît pas, puis marche vers l'échafaud.",
    people: [
      { name: "Le condamné", text: "narrateur anonyme, crime inconnu" },
      { name: "Marie", text: "sa fille de trois ans" },
      { name: "Sa mère et sa femme", text: "celles qu'il laisse" },
      { name: "Le prêtre, les gardiens, le friauche", text: "ceux qui l'entourent le dernier jour" },
    ],
    themes: [
      { name: "La peine de mort", text: "une torture lente et inutile" },
      { name: "Le temps", text: "semaines, jours, puis heures" },
      { name: "La prison", text: "cachot, bagne, Conciergerie" },
      { name: "L'écriture", text: "un journal qui plaide" },
    ],
    quotes: [0, 1, 3, 4, 7],
    passages: [
      { name: "Le verdict", page: 25 },
      { name: "Le cachot et ses inscriptions", page: 32 },
      { name: "Le ferrage des forçats", page: 37 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Victor Hugo publie ce court roman en 1829, à vingt-sept ans, sans y mettre son nom. En 1832, il ajoute une longue préface où il dit clairement que le livre plaide pour l'abolition de la peine de mort.",
          "À l'époque, on exécute en public, sur la place de Grève à Paris, avec la guillotine. Les condamnés aux travaux forcés partent enchaînés pour les bagnes de Toulon, de Brest ou de Rochefort.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Quarante-neuf chapitres très inégaux, certains d'une ligne, forment le journal du condamné. On passe de semaines à Bicêtre à une seule journée, la dernière, qui occupe la seconde moitié du livre.",
          "Les lieux suivent la marche vers la mort : le tribunal, Bicêtre, la Conciergerie, l'Hôtel de Ville, puis la place de Grève, que l'on n'atteint pas dans le texte.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Le récit est écrit à la première personne et souvent au présent. Le lecteur est enfermé dans la tête du condamné : il ne sait que ce que celui-ci voit, entend et redoute.",
          "Les répétitions, les phrases exclamatives et les chapitres brisés traduisent l'angoisse. Le style donne au plaidoyer la force d'un témoignage vécu.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "En cachant le nom et le crime, Hugo empêche le lecteur de se dire que ce condamné mérite son sort : c'est la peine elle-même qui est jugée, pas un coupable.",
          "La France abolit la peine de mort en 1981. Au Maroc, elle figure toujours dans la loi, mais aucune exécution n'a eu lieu depuis 1993 : le débat que Hugo ouvre reste actuel.",
        ],
      },
    ],
    passages: [
      { title: "La première phrase", quote: "Condamné à mort ! Voilà cinq semaines que j'habite avec cette pensée", comment: "Une phrase sans verbe, réduite au verdict : la condamnation remplace l'identité du narrateur.", page: 24 },
      { title: "Le sort de tous", quote: "les hommes sont tous condamnés à mort avec des sursis indéfinis.", comment: "Le condamné généralise son sort : seule la date distingue sa mort de celle des autres, et c'est cette date que la justice lui impose.", page: 28 },
      { title: "Écrire pour les juges", quote: "que cela arrête le juge prêt à juger,", comment: "Le journal change de but : il ne soulage plus seulement l'auteur, il devient un argument adressé à la société.", page: 30 },
      { title: "La famille", quote: "Je laisse une mère, je laisse une femme, je laisse un enfant.", comment: "L'anaphore de « je laisse » fait entendre les victimes cachées de la peine : ceux qui restent.", page: 31 },
      { title: "La Grève et Toulon", quote: "La Grève est soeur de Toulon.", comment: "Une phrase brève qui relie l'échafaud et le bagne : Hugo vise tout le système pénal.", page: 38 },
    ],
    questions: [
      { question: "En quoi ce roman est-il un plaidoyer contre la peine de mort ?", plan: ["Un condamné anonyme, qui pourrait être n'importe qui.", "Une souffrance morale montrée de l'intérieur, jour après jour.", "Des victimes innocentes : la mère, la femme et la fille."] },
      { question: "Comment le temps est-il représenté ?", plan: ["Des semaines d'attente qui se comptent.", "Une dernière journée racontée presque heure par heure.", "Une fin brutale, coupée à quatre heures."] },
      { question: "Le condamné est-il un héros ?", plan: ["Un homme ordinaire, ni bon ni mauvais.", "Ses faiblesses : peur, espoir, colère.", "Son humanité, qui fait la force du plaidoyer."] },
    ],
  },
  checked: "2026-12-30",
};
