// Stendhal, « Le Rouge et le Noir » : livre premier (30 chapitres) et livre second (45 chapitres).
import type { StudyPath } from "./study-paths";

const ROMAINS = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15",
  "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30",
  "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45",
];

export const ROUGE_ET_NOIR: StudyPath = {
  bookSlug: "le-rouge-et-le-noir",
  title: "Le Rouge et le Noir",
  author: "Stendhal",
  year: 1830,
  exam: "Lycée et université",
  theme: "Ambition et passion",
  metaTitle: "Le Rouge et le Noir : résumé, quiz et analyse",
  metaDescription:
    "Le Rouge et le Noir partie par partie : planning de lecture, résumé, quiz de 20 questions avec la page, citations, entraînement à l'oral et fiche à imprimer.",
  lead: "Suivez Julien Sorel de la scierie à la cour d'assises, vérifiez votre lecture et préparez l'oral. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Chapitre", many: "Chapitres" },
  unitNames: [...ROMAINS.slice(0, 30).map((n) => `I, ${n}`), ...ROMAINS.map((n) => `II, ${n}`)],
  chapterPages: [
    2, 4, 6, 9, 11, 16, 20, 27, 31, 36, 38, 40, 44, 47, 49,
    51, 54, 57, 64, 69, 72, 80, 87, 95, 100, 104, 110, 112, 117, 125,
    136, 143, 148, 150, 157, 159, 163, 168, 174, 180, 184, 187, 190, 195, 199,
    202, 206, 209, 212, 218, 222, 225, 230, 235, 239, 243, 245, 247, 250, 252,
    255, 258, 261, 264, 268, 272, 276, 279, 283, 285, 288, 292, 295, 299, 303,
  ],
  lastPage: 307,
  parts: [
    {
      title: "Verrières : le précepteur",
      from: 1,
      to: 23,
      summary:
        "Julien Sorel, fils d'un scieur, aime lire et admire Napoléon. Devenu précepteur chez M. de Rênal, maire de Verrières, il entreprend de séduire Mme de Rênal. Une vraie passion naît, jusqu'aux lettres anonymes qui forcent Julien à partir.",
      points: [
        "L'ambition pousse Julien à se conduire en héros et en hypocrite.",
        "Prendre la main de Mme de Rênal est d'abord un devoir qu'il s'impose.",
        "La province est dominée par l'argent et les rivalités politiques.",
      ],
    },
    {
      title: "Besançon : le séminaire",
      from: 24,
      to: 30,
      summary:
        "Au séminaire, Julien apprend à dissimuler parmi des camarades qui le détestent. L'abbé Pirard le protège puis lui ouvre la porte de Paris. Avant de partir, il revoit Mme de Rênal une nuit.",
      points: [
        "Briller en classe est mal vu : il faut paraître humble.",
        "L'Église est un autre chemin de la réussite, le « noir ».",
        "Le marquis de La Mole prend Julien comme secrétaire.",
      ],
    },
    {
      title: "Paris : l'hôtel de La Mole",
      from: 31,
      to: 43,
      summary:
        "Julien découvre le grand monde, ses codes et son ennui. Il se distingue par son travail. Mathilde de La Mole, fière et romanesque, s'intéresse à lui parce qu'il ne ressemble à personne.",
      points: [
        "Le marquis le traite avec une estime croissante.",
        "Mathilde pense à son ancêtre Boniface de La Mole, mort pour la reine Marguerite.",
        "Elle finit par écrire à Julien, qui craint d'abord un piège.",
      ],
    },
    {
      title: "Mathilde : amour et orgueil",
      from: 44,
      to: 64,
      summary:
        "Julien rejoint Mathilde par une échelle. Elle l'aime puis le méprise, tour à tour. Sur les conseils du prince Korasoff, il fait la cour à une autre femme pour la reconquérir.",
      points: [
        "Chacun veut dominer l'autre.",
        "La note secrète mêle Julien à un complot politique.",
        "La jalousie ramène Mathilde vers lui.",
      ],
    },
    {
      title: "Le coup de feu et la mort",
      from: 65,
      to: 75,
      summary:
        "Mathilde est enceinte ; le marquis donne à Julien un titre et un grade. Une lettre de Mme de Rênal détruit tout. Julien tire sur elle dans l'église. Jugé, il refuse de se défendre et il est exécuté.",
      points: [
        "Mme de Rênal survit et vient le voir en prison.",
        "Julien retrouve avec elle un bonheur simple.",
        "Elle meurt trois jours après lui.",
      ],
    },
  ],
  quiz: [
    { question: "Comment s'appelle la petite ville où commence le roman ?", options: ["Vergy", "Verrières", "Besançon"], answer: 1, page: 2,
      proof: `La petite ville de *Verrières* peut passer pour l'une des plus jolies` },
    { question: "Quelle raison décide de tout dans cette ville ?", options: ["Rapporter du revenu", "Plaire à Dieu", "Servir le roi"], answer: 0, page: 5,
      proof: `*Rapporter du revenu* est la raison qui décide de tout` },
    { question: "Quelle habitude de Julien son père déteste-t-il ?", options: ["Le jeu", "La chasse", "La lecture"], answer: 2, page: 10,
      proof: `cette *manie de lecture* lui était odieuse` },
    { question: "Quel livre Julien porte-t-il dans son cœur quand le roman le présente ?", options: ["La Bible", "Le Mémorial de Sainte-Hélène", "L'Énéide"], answer: 1, page: 10,
      proof: `*Mémorial de Sainte-Hélène*_.` },
    { question: "Pour quel emploi Julien se présente-t-il chez M. de Rênal ?", options: ["Précepteur", "Jardinier", "Cocher"], answer: 0, page: 16,
      proof: `Je viens pour être *précepteur*, madame,` },
    { question: "Qui est le père de Julien ?", options: ["Un maire", "Un libraire", "Un paysan qui mesure ses pièces de bois"], answer: 2, page: 9,
      proof: `*Le père Sorel*, car c'était lui,` },
    { question: "Qui est l'ami de Julien, dans la haute montagne ?", options: ["Chélan", "Fouqué", "Valenod"], answer: 1, page: 13,
      proof: `*Fouqué*, qui habitait dans la haute montagne` },
    { question: "À quelle heure Julien s'oblige-t-il à agir, le soir de la main ?", options: ["À dix heures", "À minuit", "À huit heures"], answer: 0, page: 32,
      proof: `Au moment précis où *dix heures* sonneront,` },
    { question: "Qu'est-ce qui trouble le maire et fait éclater l'affaire ?", options: ["Une visite du curé", "Un vol", "Une lettre anonyme"], answer: 2, page: 69,
      proof: `*lettre anonyme* qui lui apprenait dans le plus grand détail` },
    { question: "Quel directeur du séminaire reçoit Julien ?", options: ["L'abbé Chas", "L'abbé Pirard", "L'abbé Ranvier"], answer: 1, page: 102,
      proof: `*abbé Pirard*, d'un air étonné, et en regardant Julien` },
    { question: "Quel prénom double porte Mlle de La Mole ?", options: ["Mathilde-Marguerite", "Mathilde-Louise", "Mathilde-Amanda"], answer: 0, page: 181,
      proof: `s'appelle _*Mathilde- Marguerite*_.` },
    { question: "Quel cri Julien pousse-t-il en recevant la lettre de Mathilde ?", options: ["« Enfin ! »", "« Malheur ! »", "« Aux armes ! »"], answer: 2, page: 195,
      proof: `*Aux armes!* s'écria Julien.` },
    { question: "Quel conseil le prince Korasoff répète-t-il ?", options: ["De toujours dire la vérité", "De faire le contraire de ce qu'on attend", "De se taire"], answer: 1, page: 166,
      proof: `Faites toujours *le contraire de ce qu'on attend de vous*.` },
    { question: "Quel nom noble le marquis fait-il donner à Julien ?", options: ["Sorel de La Vernaye", "Sorel de La Mole", "Sorel de Rênal"], answer: 0, page: 267,
      proof: `M. le chevalier Julien *Sorel de La Vernaye*.` },
    { question: "Qu'apprend Julien en prison au sujet de Mme de Rênal ?", options: ["Qu'elle est morte", "Qu'elle a quitté la France", "Que sa blessure n'est pas mortelle"], answer: 2, page: 274,
      proof: `la *blessure n'est pas mortelle*` },
    { question: "Comment Julien se décrit-il devant les jurés ?", options: ["Un noble ruiné", "Un paysan qui s'est révolté", "Un prêtre égaré"], answer: 1, page: 291,
      proof: `vous voyez en moi un *paysan qui s'est révolté*` },
    { question: "Julien nie-t-il avoir prémédité son crime ?", options: ["Non, il reconnaît la préméditation", "Oui, il parle d'un accident", "Oui, il accuse Mathilde"], answer: 0, page: 291,
      proof: `Mon crime est atroce, et *il fut prémédité*.` },
    { question: "Où Julien souhaite-t-il reposer ?", options: ["Dans le cimetière de Verrières", "À Paris", "Dans une petite grotte de la montagne"], answer: 2, page: 307,
      proof: `dans cette *petite grotte de la grande montagne* qui domine Verrières.` },
    { question: "Que fait Mathilde après la mort de Julien ?", options: ["Elle repart aussitôt à Paris", "Elle porte sa tête sur ses genoux jusqu'à la grotte", "Elle brûle ses lettres"], answer: 1, page: 307,
      proof: `elle porta sur ses genoux *la tête de l'homme* qu'elle avait tant aimé.` },
    { question: "Quand meurt Mme de Rênal ?", options: ["Trois jours après Julien", "Un an plus tard", "Le jour même"], answer: 0, page: 307,
      proof: `*trois jours après Julien*, elle mourut en embrassant ses enfants.` },
  ],
  quotes: [
    { start: "Rapporter du revenu", end: "est la raison qui décide de tout", page: 5, theme: "La province", use: "Pour la critique d'une société réglée par l'argent." },
    { start: "cette manie de lecture", end: "lui était odieuse,", page: 10, theme: "Julien", use: "Pour montrer qu'il est étranger dans sa famille." },
    { start: "Que voulez-vous ici,", end: "mon enfant?", page: 16, theme: "Amour", use: "Pour la première rencontre avec Mme de Rênal." },
    { start: "Au moment précis où dix heures sonneront,", end: "j'exécuterai ce que,", page: 32, theme: "Ambition", use: "Pour la séduction vécue comme un combat." },
    { start: "Faites toujours le contraire", end: "de ce qu'on attend de vous.", page: 166, theme: "Ambition", use: "Pour la stratégie et le calcul." },
    { start: "vous voyez en moi un", end: "paysan qui s'est révolté", page: 291, theme: "Société", use: "Pour le conflit des classes au procès." },
    { start: "Mon crime est atroce,", end: "et il fut prémédité.", page: 291, theme: "Vérité", use: "Pour la fin du masque : Julien refuse de mentir." },
    { start: "J'ai été ambitieux,", end: "je ne veux point me blâmer;", page: 306, theme: "Vérité", use: "Pour le regard de Julien sur sa vie." },
    { start: "Jamais cette tête n'avait été aussi poétique", end: "qu'au moment où elle allait tomber.", page: 306, theme: "Mort", use: "Pour la grandeur trouvée à la fin." },
    { start: "elle mourut en", end: "embrassant ses enfants.", page: 307, theme: "Amour", use: "Pour la fidélité de Mme de Rênal." },
  ],
  oral: [
    {
      question: "Julien Sorel est-il un hypocrite ?",
      hints: [
        { label: "Oui, par calcul.", text: "Très tôt il juge utile de paraître dévot.", page: 13 },
        { label: "Par nécessité.", text: "Pauvre et méprisé, il doit se protéger.", page: 11 },
        { label: "Non, à la fin.", text: "Au procès, il dit ce qu'il pense.", page: 291 },
      ],
    },
    {
      question: "Mme de Rênal et Mathilde : deux façons d'aimer ?",
      hints: [
        { label: "La douceur.", text: "Mme de Rênal accueille Julien avec bonté.", page: 16 },
        { label: "L'orgueil.", text: "Mathilde aime ce qui sort de l'ordinaire.", page: 181 },
        { label: "La fin.", text: "L'une veille sur sa mémoire, l'autre meurt.", page: 307 },
      ],
    },
    {
      question: "Le roman est-il une critique de la société de 1830 ?",
      hints: [
        { label: "L'argent.", text: "À Verrières, tout se mesure au revenu.", page: 5 },
        { label: "L'Église.", text: "Le séminaire récompense la docilité.", page: 105 },
        { label: "Les classes.", text: "Julien accuse les jurés de punir son origine.", page: 291 },
      ],
    },
    {
      question: "Pourquoi Julien tire-t-il sur Mme de Rênal, puis refuse-t-il de se défendre ?",
      hints: [
        { label: "L'aveu.", text: "Il reconnaît avoir fait charger les pistolets.", page: 273 },
        { label: "Le remords.", text: "Il dit qu'elle avait été pour lui comme une mère.", page: 291 },
        { label: "La liberté.", text: "Il refuse toute démarche qui le donnerait en spectacle.", page: 306 },
      ],
    },
  ],
  sheet: {
    story:
      "Julien Sorel, jeune homme pauvre et ambitieux, s'élève par son intelligence : précepteur à Verrières, séminariste à Besançon, secrétaire à Paris. Aimé de Mme de Rênal puis de Mathilde de La Mole, il perd tout à cause d'une lettre, tire sur Mme de Rênal et meurt sur l'échafaud.",
    people: [
      { name: "Julien Sorel", text: "l'ambitieux sensible" },
      { name: "Mme de Rênal", text: "l'amour sincère" },
      { name: "Mathilde de La Mole", text: "l'amour orgueilleux et romanesque" },
      { name: "Le marquis et l'abbé Pirard", text: "les protecteurs" },
    ],
    themes: [
      { name: "L'ambition", text: "monter dans la société" },
      { name: "L'hypocrisie", text: "masques, Église, salons" },
      { name: "L'amour", text: "sincérité et orgueil" },
      { name: "La société", text: "argent, classes, politique" },
    ],
    quotes: [0, 3, 5, 6, 8],
    passages: [
      { name: "La main à dix heures", page: 32 },
      { name: "Le discours aux jurés", page: 291 },
      { name: "La fin du roman", page: 306 },
    ],
  },
  analysis: {
    sections: [
      { title: "Une chronique de 1830", paragraphs: ["Le sous-titre du roman est « Chronique du XIXe siècle ». Stendhal y peint la France de la Restauration, où la naissance et l'argent ferment les portes.", "Un fait divers, l'affaire Berthet, lui a fourni le point de départ."] },
      { title: "Un héros de l'énergie", paragraphs: ["Julien admire Napoléon : sous l'Empire, un pauvre pouvait devenir général. Il est né trop tard.", "Il mène sa vie comme une campagne militaire, où chaque geste est un devoir."] },
      { title: "Le narrateur et l'ironie", paragraphs: ["Le narrateur commente, devance, se moque. Le monologue intérieur montre les calculs de Julien au moment même où il agit.", "Le lecteur est à la fois proche du héros et à distance de lui."] },
      { title: "Deux héroïnes, deux amours", paragraphs: ["Mme de Rênal aime sans rôle à jouer ; Mathilde aime un personnage qu'elle compose d'après l'histoire de son ancêtre.", "La prison permet à Julien de reconnaître le premier amour."] },
      { title: "La fin, ou la vérité retrouvée", paragraphs: ["Au procès, Julien renonce à plaire. Il transforme son crime en accusation contre une société qui punit les pauvres instruits.", "Le bonheur vient quand l'ambition disparaît."] },
    ],
    passages: [
      { title: "Le décor de l'argent", page: 5,
      quote: "Rapporter du revenu est la raison qui décide de tout dans cette petite ville qui vous semblait si jolie.", comment: "Le narrateur s'adresse au voyageur et renverse le paysage aimable : la beauté n'a de valeur que si elle rapporte." },
      { title: "La rencontre", page: 16,
      quote: "Julien se tourna vivement, et frappé du regard si rempli de grâce de Mme de Rênal, il oublia une partie de sa timidité.", comment: "Le regard suffit à défaire un instant la méfiance du jeune homme : la passion commence avant le calcul." },
      { title: "Devant les jurés", page: 291,
      quote: "Messieurs, je n'ai point l'honneur d'appartenir à votre classe,", comment: "Julien choisit le terrain social. La politesse de la formule rend l'attaque plus vive, et le condamne." },
      { title: "Le dernier jour", page: 306,
      quote: "Tout se passa simplement, convenablement, et de sa part sans aucune affectation.", comment: "Stendhal refuse le spectacle : la mort est dite en une phrase nue." },
    ],
    questions: [
      { question: "Julien Sorel est-il un héros ?", plan: ["Intelligence, courage, énergie.", "Calcul, orgueil, violence.", "Une grandeur trouvée à la fin."] },
      { question: "Que signifie le titre ?", plan: ["Plusieurs lectures : l'armée et l'Église.", "La passion, le sang et le deuil.", "Un titre qui laisse le lecteur interpréter."] },
      { question: "Comment le roman allie-t-il passion et critique sociale ?", plan: ["Des amours situés dans des milieux précis.", "Des obstacles de classe et d'argent.", "Une société jugée à travers un destin."] },
    ],
  },
  checked: "2026-12-31",
};
