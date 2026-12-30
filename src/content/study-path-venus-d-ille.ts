// Mérimée, « La Vénus d'Ille » (1837) : PDF du site, nouvelle sans chapitres, découpée ici en six parties.
// Pages à 0 tant que `npx tsx scripts/fill-study-pages.mjs la-venus-d-ille` n'a pas été lancé avec le PDF
// (le script trouve le début de chaque partie grâce à `unitStarts`). Voir study-path-dernier-jour.ts.
import type { StudyPath } from "./study-paths";

export const VENUS_D_ILLE: StudyPath = {
  bookSlug: "la-venus-d-ille",
  title: "La Vénus d'Ille",
  author: "Prosper Mérimée",
  year: 1837,
  exam: "Lycée marocain, tronc commun",
  theme: "La nouvelle fantastique",
  source: {
    label: "œuvres au programme du lycée marocain",
    url: "https://www.profziani.com/les-textes-des-oeuvres-au-programme-du-lycee.html",
  },
  metaTitle: "La Vénus d'Ille de Mérimée : réviser la nouvelle fantastique",
  metaDescription:
    "La Vénus d'Ille en six parties pour le tronc commun : planning de lecture, quiz de 20 questions avec la page, citations, analyse du fantastique, oral et fiche à imprimer.",
  lead: "Lisez la nouvelle de Mérimée, vérifiez que vous avez suivi l'histoire de la statue et entraînez-vous à expliquer le fantastique. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Partie", many: "Parties" },
  unitStarts: [
    "Je descendais le dernier coteau du Canigou",
    "Sa femme, un peu trop grasse",
    "Ici, au contraire, j'observais avec surprise",
    "Sa tante de Prades lui a laissé son bien.",
    "Nous ferons d'autres parties, mon brave",
    "des pas lourds qui montaient l'escalier.",
  ],
  chapterPages: [0, 0, 0, 0, 0, 0],
  lastPage: 0,
  parts: [
    {
      title: "Une statue qui fait peur",
      from: 1,
      to: 3,
      summary:
        "Le narrateur, un archéologue venu de Paris, arrive à Ille, en Roussillon, pour visiter les antiquités de la région chez M. de Peyrehorade. Son guide catalan lui parle d'une statue de bronze déterrée dans le jardin, qui a cassé la jambe d'un paysan en tombant. Le narrateur l'examine : une Vénus d'une grande beauté, au visage méchant, avec l'inscription CAVE AMANTEM.",
      points: [
        "Le récit commence dans un cadre réaliste et précis.",
        "Les paysans ont peur de la statue ; le narrateur, savant, s'en amuse.",
        "Une pierre lancée contre la statue semble rebondir sur celui qui l'a lancée.",
      ],
    },
    {
      title: "Des noces un vendredi",
      from: 4,
      to: 5,
      summary:
        "Alphonse, le fils de M. de Peyrehorade, doit épouser la riche Mlle de Puygarrig, un vendredi, jour de Vénus. Le jour du mariage, il joue à la paume contre des Aragonais et passe la bague de diamants destinée à sa fiancée au doigt de la statue pour ne pas être gêné. Il gagne, mais ne peut plus reprendre la bague : la statue aurait serré le doigt.",
      points: [
        "Alphonse est un jeune homme sportif, vaniteux et peu délicat.",
        "La bague passe de la fiancée à la statue : la Vénus devient l'épouse.",
        "L'Aragonais vaincu menace Alphonse : un suspect possible.",
      ],
    },
    {
      title: "La nuit de noces",
      from: 6,
      to: 6,
      summary:
        "La nuit, le narrateur entend des pas lourds dans l'escalier. Au matin, Alphonse est retrouvé mort, le corps marqué comme s'il avait été serré dans un cercle de fer. La jeune épouse, en état de choc, accuse la Vénus de bronze d'être venue dans la chambre. Le narrateur quitte Ille ; Mme de Peyrehorade fait fondre la statue en cloche.",
      points: [
        "Le récit laisse deux explications : la vengeance de l'Aragonais ou la statue.",
        "Le témoignage de la mariée est celui d'une femme en état de choc.",
        "La fin prolonge le malheur : la cloche porte encore la malédiction.",
      ],
    },
  ],
  quiz: [
    { question: "Qui accompagne le narrateur à son arrivée à Ille ?", options: ["Un guide catalan", "M. de Peyrehorade", "Un prêtre"], answer: 0, proof: "dis-je au *Catalan* qui me servait de guide", page: 0 },
    { question: "Qui le fils de M. de Peyrehorade va-t-il épouser ?", options: ["Une Aragonaise", "Mademoiselle de Puygarrig", "La fille du guide"], answer: 1, proof: "c'est *mademoiselle de Puygarrig* que monsieur le fils épouse.", page: 0 },
    { question: "À qui le narrateur a-t-il été recommandé ?", options: ["Au maire d'Ille", "Au curé", "À M. de Peyrehorade"], answer: 2, proof: "J'étais recommandé à *M. de Peyrehorade*", page: 0 },
    { question: "En quoi, selon le guide, la statue est-elle faite ?", options: ["En cuivre", "En marbre", "En bois"], answer: 0, proof: "Oui, bien en *cuivre*, et il y en a de quoi faire des gros sous.", page: 0 },
    { question: "Qu'est-il arrivé à Jean Coll quand la statue est tombée ?", options: ["Il a perdu un œil", "Il a eu la jambe cassée", "Il est mort"], answer: 1, proof: "Cassée net comme un échalas, *sa pauvre jambe*!", page: 0 },
    { question: "Comment la statue regarde-t-elle, selon le guide ?", options: ["Avec des yeux fermés", "Avec un regard triste", "Avec ses grands yeux blancs"], answer: 2, proof: "Elle vous fixe avec *ses grands yeux blancs*", page: 0 },
    { question: "Quel air a la statue, d'après le guide ?", options: ["Un air méchant", "Un air doux", "Un air endormi"], answer: 0, proof: "Elle a l'air *méchante*", page: 0 },
    { question: "Comment le narrateur décrit-il Mme de Peyrehorade ?", options: ["Très maigre", "Un peu trop grasse", "Très élégante"], answer: 1, proof: "Sa femme, *un peu trop grasse*", page: 0 },
    { question: "Que l'artiste a-t-il voulu rendre sur le visage de la statue ?", options: ["La douceur", "La tristesse", "La malice"], answer: 2, proof: "l'intention marquée de l'artiste de rendre *la malice*", page: 0 },
    { question: "Quelle inscription porte le socle de la statue ?", options: ["CAVE AMANTEM", "VENI VIDI VICI", "MEMENTO MORI"], answer: 0, proof: "*CAVE AMANTEM*.", page: 0 },
    { question: "De quoi les yeux de la statue sont-ils faits ?", options: ["De verre", "D'argent incrusté", "De pierres précieuses"], answer: 1, proof: "ses yeux *incrustés d'argent* et très brillants", page: 0 },
    { question: "Quel mot de l'inscription du bras pose problème ?", options: ["VENERI", "MYRO", "TVRBVL"], answer: 2, proof: "*TVRBVL* m'embarrasse fort.", page: 0 },
    { question: "D'où vient la fortune de la fiancée ?", options: ["De sa tante de Prades", "De son père", "D'un mariage précédent"], answer: 0, proof: "Sa *tante de Prades* lui a laissé son bien.", page: 0 },
    { question: "Combien valent les diamants de la bague ?", options: ["Cent francs", "Douze cents francs", "Dix mille francs"], answer: 1, proof: "Il y a là pour *douze cents francs* de diamants.", page: 0 },
    { question: "Quel jour le mariage a-t-il lieu ?", options: ["Un dimanche", "Un lundi", "Un vendredi"], answer: 2, proof: "vous faites un mariage un *vendredi*!", page: 0 },
    { question: "Contre qui Alphonse joue-t-il à la paume ?", options: ["Des Aragonais", "Des Parisiens", "Des Anglais"], answer: 0, proof: "dit-il à *l'Aragonais* d'un ton de supériorité", page: 0 },
    { question: "Que dit l'Aragonais vaincu ?", options: ["Bravo, monsieur", "Me lo pagarás : tu me le paieras", "Revanche demain"], answer: 1, proof: "*Me lo pagarás*.", page: 0 },
    { question: "Pourquoi Alphonse ne peut-il pas reprendre la bague ?", options: ["Il l'a perdue", "Il l'a donnée au guide", "Elle est restée au doigt de la Vénus"], answer: 2, proof: "Je ne puis l'ôter du doigt de cette diable de *Vénus*.", page: 0 },
    { question: "Qu'entend le narrateur pendant la nuit de noces ?", options: ["Des pas lourds dans l'escalier", "Une cloche", "Des chants"], answer: 0, proof: "des *pas lourds* qui montaient l'escalier.", page: 0 },
    { question: "Que fait Mme de Peyrehorade de la statue ?", options: ["Elle la vend", "Elle la fait fondre en cloche", "Elle l'enterre"], answer: 1, proof: "le premier soin de Madame de Peyrehorade fut de la faire fondre en *cloche*", page: 0 },
  ],
  quotes: [
    { start: "Elle vous fixe", end: "avec ses grands yeux blancs", theme: "Statue", use: "Pour la peur que la statue inspire aux paysans.", page: 0 },
    { start: "Oui, bien en cuivre,", end: "et il y en a de quoi faire des gros sous.", theme: "Superstition", use: "Pour le regard naïf et intéressé du guide.", page: 0 },
    { start: "Il était évident que la pierre", end: "avait rebondi sur le métal", theme: "Fantastique", use: "Pour l'explication rationnelle d'un fait étrange.", page: 0 },
    { start: "Prends garde à toi", end: "si elle t'aime.", theme: "Inscription", use: "Pour l'avertissement qui annonce la fin.", page: 0 },
    { start: "comment, madame,", end: "vous faites un mariage un vendredi!", theme: "Superstition", use: "Pour le jour de Vénus, mauvais présage.", page: 0 },
    { start: "Me lo", end: "pagarás.", theme: "Fantastique", use: "Pour le suspect humain que le récit propose.", page: 0 },
    { start: "Je ne puis l'ôter du doigt", end: "de cette diable de Vénus.", theme: "Fantastique", use: "Pour le moment où le surnaturel entre dans le récit.", page: 0 },
    { start: "des pas lourds", end: "qui montaient l'escalier.", theme: "Fantastique", use: "Pour la peur suggérée par le son, sans rien montrer.", page: 0 },
    { start: "il était déjà", end: "roide et froid.", theme: "Mort", use: "Pour la découverte du corps d'Alphonse.", page: 0 },
    { start: "Depuis que cette cloche sonne à l'Ille,", end: "les vignes ont gelé deux fois.", theme: "Fantastique", use: "Pour la dernière phrase, qui prolonge la malédiction.", page: 0 },
  ],
  oral: [
    {
      question: "La Vénus a-t-elle vraiment tué Alphonse ?",
      hints: [
        { label: "Le surnaturel.", text: "La bague ne peut plus être ôtée du doigt de la statue.", page: 0 /* q6 */ },
        { label: "L'explication humaine.", text: "L'Aragonais vaincu menace Alphonse.", page: 0 /* q5 */ },
        { label: "L'hésitation.", text: "Le narrateur n'entend que des pas, sans rien voir.", page: 0 /* q7 */ },
      ],
    },
    {
      question: "Quel rôle joue le narrateur dans la nouvelle ?",
      hints: [
        { label: "Un savant.", text: "Il étudie l'inscription et doute de la superstition.", page: 0 /* z11 */ },
        { label: "Un témoin.", text: "Il entend les pas et voit le corps.", page: 0 /* q8 */ },
        { label: "Un enquêteur.", text: "Il rapporte le témoignage de la mariée sans trancher.", page: 0 /* q9 */ },
      ],
    },
    {
      question: "Comment Mérimée prépare-t-il la fin dès le début ?",
      hints: [
        { label: "La peur des paysans.", text: "La statue a l'air méchante et regarde fixement.", page: 0 /* q0 */ },
        { label: "L'inscription.", text: "Prends garde à toi si elle t'aime.", page: 0 /* q3 */ },
        { label: "Le présage.", text: "Le mariage a lieu un vendredi, jour de Vénus.", page: 0 /* q4 */ },
      ],
    },
    {
      question: "Pourquoi peut-on dire que la statue est l'épouse d'Alphonse ?",
      hints: [
        { label: "La bague.", text: "Alphonse la passe au doigt de la Vénus.", page: 0 /* z17 */ },
        { label: "La nuit.", text: "Les pas montent vers la chambre nuptiale.", page: 0 /* q7 */ },
        { label: "La mort.", text: "Le corps porte la marque d'une étreinte.", page: 0 /* q8 */ },
      ],
    },
  ],
  sheet: {
    story:
      "Un archéologue parisien séjourne à Ille, en Roussillon, chez M. de Peyrehorade, qui vient de déterrer une Vénus de bronze. Le jour de son mariage, Alphonse, le fils, passe la bague de sa fiancée au doigt de la statue et ne peut plus la reprendre. La nuit de noces, il meurt ; la mariée accuse la statue.",
    people: [
      { name: "Le narrateur", text: "archéologue parisien, sceptique" },
      { name: "M. de Peyrehorade", text: "antiquaire de province, fier de sa statue" },
      { name: "Alphonse", text: "son fils, sportif et vaniteux" },
      { name: "Mlle de Puygarrig", text: "la fiancée, riche et douce" },
      { name: "L'Aragonais", text: "joueur de paume vaincu, suspect" },
    ],
    themes: [
      { name: "Le fantastique", text: "hésiter entre deux explications" },
      { name: "La superstition", text: "paysans, vendredi, inscription" },
      { name: "L'amour et la mort", text: "la statue-épouse" },
      { name: "L'argent", text: "dot, diamants, cuivre" },
    ],
    quotes: [0, 3, 6, 7, 9],
    passages: [
      { name: "La description de la statue", page: 0 /* z8 */ },
      { name: "La partie de paume", page: 0 /* z15 */ },
      { name: "La nuit de noces", page: 0 /* q7 */ },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Prosper Mérimée publie « La Vénus d'Ille » en 1837. Il est alors inspecteur général des monuments historiques : il parcourt la France pour étudier les édifices anciens, comme son narrateur archéologue.",
          "Le fantastique est à la mode depuis les contes de Hoffmann. Mérimée le mêle au réalisme : décor provincial précis, mœurs catalanes, détails d'argent et de mariage.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "La nouvelle suit une progression simple : l'arrivée et la découverte de la statue, les préparatifs puis le jour des noces, enfin la nuit tragique et l'enquête.",
          "Chaque étape ajoute un signe inquiétant : la jambe cassée, la pierre qui rebondit, l'inscription, le vendredi, la bague restée au doigt.",
        ],
      },
      {
        title: "Écriture du fantastique",
        paragraphs: [
          "Le narrateur est un savant ironique qui ne croit pas aux superstitions. Comme il raconte à la première personne, le lecteur doute avec lui.",
          "Mérimée ne montre jamais la statue en mouvement : on entend des pas, on voit un corps, on écoute un témoignage. Le surnaturel reste possible, jamais prouvé.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Pour le critique Tzvetan Todorov, le fantastique tient à l'hésitation entre une explication naturelle et une explication surnaturelle. La nouvelle garde les deux jusqu'à la dernière ligne.",
          "La statue de Vénus, déesse de l'amour, se venge d'un homme qui l'a prise pour épouse par jeu : on peut lire la nouvelle comme une punition de la légèreté et de la vanité d'Alphonse.",
        ],
      },
    ],
    passages: [
      { title: "Le regard de la statue", quote: "Elle vous fixe avec ses grands yeux blancs", comment: "Le guide prête une vie à la statue : le verbe « fixe » en fait une présence qui observe.", page: 0 },
      { title: "La pierre qui rebondit", quote: "Il était évident que la pierre avait rebondi sur le métal", comment: "Le narrateur donne une explication physique. « Il était évident » montre sa volonté de rester rationnel.", page: 0 },
      { title: "L'inscription", quote: "Prends garde à toi si elle t'aime.", comment: "La traduction choisie fait de l'amour une menace : c'est l'annonce de la fin.", page: 0 },
      { title: "La bague", quote: "Je ne puis l'ôter du doigt de cette diable de Vénus.", comment: "Alphonse, qui ne croyait à rien, parle soudain comme les paysans : le surnaturel entre dans le récit.", page: 0 },
      { title: "La dernière phrase", quote: "Depuis que cette cloche sonne à l'Ille, les vignes ont gelé deux fois.", comment: "Une phrase factuelle et neutre qui suggère que la malédiction continue, sans l'affirmer.", page: 0 },
    ],
    questions: [
      { question: "En quoi La Vénus d'Ille est-elle une nouvelle fantastique ?", plan: ["Un cadre réaliste et un narrateur rationnel.", "Des signes étranges qui s'accumulent autour de la statue.", "Une fin qui laisse deux explications possibles."] },
      { question: "Le narrateur est-il un témoin fiable ?", plan: ["Un savant sceptique et ironique.", "Un témoin qui n'a rien vu directement.", "Un conteur qui choisit de ne pas conclure."] },
      { question: "Quel portrait de la société provinciale Mérimée fait-il ?", plan: ["Des notables fiers et un peu ridicules.", "Un mariage d'argent.", "Des paysans superstitieux mais lucides."] },
    ],
  },
  checked: "2026-12-30",
};
