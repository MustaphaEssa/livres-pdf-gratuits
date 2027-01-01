// Molière, « Le Bourgeois gentilhomme » (1670). Les pages sont celles du PDF du site (83 pages).
import type { StudyPath } from "./study-paths";

export const BOURGEOIS_GENTILHOMME: StudyPath = {
  bookSlug: "le-bourgeois-gentilhomme-moliere",
  title: "Le Bourgeois gentilhomme",
  author: "Molière",
  year: 1670,
  exam: "Lycée marocain, tronc commun",
  theme: "La comédie-ballet",
  source: {
    label: "œuvres au programme du lycée marocain",
    url: "https://www.profziani.com/les-textes-des-oeuvres-au-programme-du-lycee.html",
  },
  metaTitle: "Le Bourgeois gentilhomme de Molière : résumé par acte, quiz",
  metaDescription:
    "Le Bourgeois gentilhomme acte par acte : résumé, quiz de 20 questions avec la page, citations, analyse, sujets avec plan et fiche à imprimer.",
  lead: "Lisez la comédie de Molière, vérifiez que vous avez suivi les folies de monsieur Jourdain acte par acte, et comprenez de quoi elle se moque. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Acte", many: "Actes" },
  chapterPages: [3, 12, 26, 56, 69],
  lastPage: 83,
  parts: [
    {
      title: "Les maîtres de musique et de danse",
      from: 1,
      to: 1,
      summary:
        "Monsieur Jourdain, riche bourgeois, veut vivre comme les gens de qualité. Un maître de musique et un maître à danser, qui le trouvent ignorant mais apprécient son argent, lui présentent leurs spectacles. Il admire surtout ce qu'il croit être à la mode chez les nobles.",
      points: [
        "Le héros est présenté par les autres avant d'entrer.",
        "Les maîtres sont intéressés.",
        "Musique et danse font partie du spectacle.",
      ],
    },
    {
      title: "Les leçons et l'habit",
      from: 2,
      to: 2,
      summary:
        "Le maître d'armes arrive, les maîtres se querellent sur la valeur de leur art et le philosophe, venu les calmer, se bat à son tour. Monsieur Jourdain découvre les voyelles et apprend qu'il fait de la prose sans le savoir. Puis le tailleur lui apporte son habit, et les garçons le flattent pour obtenir de l'argent.",
      points: [
        "La querelle ridiculise les savants.",
        "La leçon de philosophie tourne à la leçon d'alphabet.",
        "Chaque titre flatteur coûte un pourboire.",
      ],
    },
    {
      title: "La maison, le comte et le mariage",
      from: 3,
      to: 3,
      summary:
        "Nicole rit de l'habit et madame Jourdain reproche à son mari ses folies. Dorante, un comte sans argent, lui emprunte encore et prétend servir son amour pour la marquise Dorimène. Après une dispute d'amoureux avec Lucile, Cléonte demande sa main : monsieur Jourdain refuse, car il n'est pas gentilhomme. Covielle imagine une ruse.",
      points: [
        "Nicole et madame Jourdain représentent le bon sens.",
        "Dorante exploite la vanité du bourgeois.",
        "Le refus du mariage noue l'intrigue.",
      ],
    },
    {
      title: "Le festin et le Mamamouchi",
      from: 4,
      to: 4,
      summary:
        "Monsieur Jourdain reçoit Dorimène à un grand repas. Sa femme surgit et fait une scène. Covielle, déguisé, annonce que le fils du Grand Turc veut épouser Lucile et faire de monsieur Jourdain un Mamamouchi. Cléonte joue le prince, et une cérémonie burlesque couronne le bourgeois.",
      points: [
        "La vanité rend monsieur Jourdain crédule.",
        "Le faux turc amuse par les sonorités.",
        "La cérémonie mêle comédie, chant et danse.",
      ],
    },
    {
      title: "Les mariages",
      from: 5,
      to: 5,
      summary:
        "Madame Jourdain croit son mari devenu fou. Dorimène décide d'épouser Dorante. Lucile refuse d'abord le prince turc, puis reconnaît Cléonte et accepte ; sa mère fait de même quand on lui explique la ruse. Le notaire est appelé pour plusieurs mariages, et un ballet termine la pièce.",
      points: [
        "Monsieur Jourdain reste dans son illusion.",
        "La ruse permet aux jeunes de se marier.",
        "La fin est joyeuse, comme le veut la comédie.",
      ],
    },
  ],
  quiz: [
    { question: "Que pense le maître de musique de monsieur Jourdain ?", options: ["Il connaît mal les arts, mais il les paye bien", "C'est un grand connaisseur", "Il est avare"], answer: 0, page: 3,
      proof: `Il est vrai qu’il les connaît mal, mais *il les paye bien*` },
    { question: "Pourquoi monsieur Jourdain est-il en retard au début ?", options: ["Il dormait encore", "Il se fait habiller comme les gens de qualité", "Il comptait son argent"], answer: 1, page: 5,
      proof: `je me fais habiller aujourd’hui *comme les gens de qualité*` },
    { question: "Selon le maître d'armes, en quoi consiste le secret des armes ?", options: ["À courir vite", "À parler avant de frapper", "À donner et à ne point recevoir"], answer: 2, page: 14,
      proof: `ne consiste qu’en deux choses, *à donner, et à ne point recevoir*` },
    { question: "Quel livre le philosophe cite-t-il pour calmer les maîtres ?", options: ["Le traité de Sénèque sur la colère", "La Bible", "Un poème d'Homère"], answer: 0, page: 16,
      proof: `n’avez-vous point lu le docte traité *que Sénèque a composé de la colère* ?` },
    { question: "Que veut finalement apprendre monsieur Jourdain après la logique, la morale et la physique ?", options: ["L'histoire", "L'orthographe", "Le latin"], answer: 1, page: 19,
      proof: `Apprenez-moi *l’orthographe*.` },
    { question: "Qu'est-ce que monsieur Jourdain découvre qu'il dit depuis plus de quarante ans ?", options: ["Des vers", "Du latin", "De la prose"], answer: 2, page: 22,
      proof: `il y a plus de quarante ans que je dis *de la prose*` },
    { question: "Comment le garçon tailleur appelle-t-il d'abord monsieur Jourdain ?", options: ["Mon gentilhomme", "Mon prince", "Mon maître"], answer: 0, page: 25,
      proof: `*Mon gentilhomme*, donnez, s’il vous plaît, aux garçons quelque chose pour boire.` },
    { question: "Que fait Nicole en voyant l'habit de son maître ?", options: ["Elle pleure", "Elle rit sans pouvoir s'arrêter", "Elle le félicite"], answer: 1, page: 27,
      proof: `Monsieur, je ne puis pas *m’en empêcher*.` },
    { question: "Quel reproche madame Jourdain fait-elle à propos du comte ?", options: ["Il boit trop", "Il ne vient jamais", "Il emprunte l'argent de son mari"], answer: 2, page: 32,
      proof: `mais *il vous emprunte votre argent*.` },
    { question: "Qu'est-ce que monsieur Jourdain a confié à Dorante pour Dorimène ?", options: ["Un diamant", "Une lettre de change", "Un habit"], answer: 0, page: 38,
      proof: `nouvelles *du diamant* que vous me mîtes entre les mains` },
    { question: "Qui madame Jourdain veut-elle pour gendre ?", options: ["Dorante", "Cléonte", "Le maître de musique"], answer: 1, page: 40,
      proof: `je veux aider sa recherche, et lui *donner Lucile*, si je puis.` },
    { question: "Pourquoi monsieur Jourdain refuse-t-il Cléonte ?", options: ["Il est trop pauvre", "Il est trop vieux", "Il n'est pas gentilhomme"], answer: 2, page: 50,
      proof: `*Vous n’êtes point gentilhomme*, vous n’aurez pas ma fille.` },
    { question: "Que veut monsieur Jourdain pour sa fille ?", options: ["La faire marquise", "La garder à la maison", "La marier à un marchand"], answer: 0, page: 50,
      proof: `je la veux faire *marquise*.` },
    { question: "Que commerçait le père de monsieur Jourdain, selon madame Jourdain ?", options: ["Il était soldat", "Il était marchand", "Il était notaire"], answer: 1, page: 50,
      proof: `Et votre père *n’était-il pas marchand* aussi bien que le mien ?` },
    { question: "Qui Covielle annonce-t-il comme prétendant de Lucile ?", options: ["Un marquis italien", "Un officier du roi", "Le fils du Grand Turc"], answer: 2, page: 61,
      proof: `Vous savez que *le fils du Grand Turc* est ici ?` },
    { question: "Quelle dignité monsieur Jourdain doit-il recevoir ?", options: ["Celle de Mamamouchi", "Celle de duc", "Celle de chevalier du roi"], answer: 0, page: 62,
      proof: `il veut vous faire *Mamamouchi*` },
    { question: "Que pense madame Jourdain en voyant son mari chanter et danser ?", options: ["Qu'il est guéri", "Qu'il est devenu fou", "Qu'il a du talent"], answer: 1, page: 70,
      proof: `mon mari *est devenu fou*.` },
    { question: "Pourquoi Dorimène décide-t-elle d'épouser Dorante ?", options: ["Pour devenir riche", "Pour obéir à son père", "Pour l'empêcher de se ruiner"], answer: 2, page: 71,
      proof: `Ce n’est que pour vous *empêcher de vous ruiner*` },
    { question: "À qui monsieur Jourdain donne-t-il Nicole ?", options: ["Au truchement, c'est-à-dire à Covielle", "Au notaire", "Au maître tailleur"], answer: 0, page: 76,
      proof: `Je la donne *au truchement*` },
    { question: "Comment la pièce se termine-t-elle ?", options: ["Par un duel", "Par un petit ballet", "Par le départ de Cléonte"], answer: 1, page: 76,
      proof: `La comédie finit par *un petit ballet*` },
  ],
  quotes: [
    { start: "Il y a quelque chose de vrai dans ce que vous dites ; mais je trouve que vous appuyez un peu", end: "trop sur l’argent", theme: "Argent", use: "Pour les maîtres qui vivent de la vanité du bourgeois.", page: 4 },
    { start: "j’ai toutes les envies du monde d’être savant ;", end: "et j’enrage que mon père et ma mère ne m’aient pas fait bien étudier", theme: "Savoir", use: "Pour le désir sincère, et comique, d'apprendre.", page: 18 },
    { start: "tout ce qui n’est point prose est vers ;", end: "et tout ce qui n’est point vers est prose.", theme: "Savoir", use: "Pour la leçon la plus célèbre de la pièce.", page: 21 },
    { start: "Voilà ce que c’est de se mettre en personne", end: "de qualité.", theme: "Vanité", use: "Pour montrer qu'il prend la flatterie au sérieux.", page: 25 },
    { start: "Vous êtes fou, mon mari, avec toutes vos fantaisies,", end: "et cela vous est venu depuis que vous vous mêlez de hanter la noblesse.", theme: "Bon sens", use: "Pour le jugement de madame Jourdain.", page: 32 },
    { start: "je trouve que toute imposture est indigne d’un honnête homme,", end: "et qu’il y a de la lâcheté à déguiser ce que le Ciel nous a fait naître", theme: "Honnêteté", use: "Pour opposer Cléonte à monsieur Jourdain.", page: 49 },
    { start: "Les alliances avec plus grand que soi", end: "sont sujettes toujours à de fâcheux inconvénients.", theme: "Mariage", use: "Pour l'argument de madame Jourdain contre le mariage noble.", page: 50 },
    { start: "ma fille sera marquise en dépit de tout le monde ;", end: "et si vous me mettez en colère, je la ferai duchesse.", theme: "Vanité", use: "Pour l'entêtement comique du père.", page: 51 },
    { start: "la langue turque est comme cela,", end: "elle dit beaucoup en peu de paroles.", theme: "Ruse", use: "Pour la façon dont Covielle trompe sa dupe.", page: 64 },
    { start: "Si l’on en peut voir un plus fou,", end: "je l’irai dire à Rome.", theme: "Folie", use: "Pour la dernière moquerie de Covielle.", page: 76 },
  ],
  oral: [
    {
      question: "Monsieur Jourdain est-il seulement ridicule ?",
      hints: [
        { label: "Sa vanité.", text: "Il paye pour chaque titre qu'on lui donne.", page: 25 },
        { label: "Sa curiosité.", text: "Il veut vraiment apprendre et regrette son ignorance.", page: 18 },
        { label: "Sa dureté.", text: "Sa folie menace le bonheur de sa fille.", page: 50 },
      ],
    },
    {
      question: "Qui représente le bon sens dans la pièce ?",
      hints: [
        { label: "Nicole.", text: "Son rire juge l'habit mieux qu'un discours.", page: 27 },
        { label: "Madame Jourdain.", text: "Elle voit que Dorante exploite son mari.", page: 32 },
        { label: "Cléonte.", text: "Il refuse de se dire noble.", page: 49 },
      ],
    },
    {
      question: "Comment Molière fait-il rire ?",
      hints: [
        { label: "Par les gestes.", text: "La bagarre des maîtres.", page: 17 },
        { label: "Par les mots.", text: "La leçon des voyelles.", page: 20 },
        { label: "Par le déguisement.", text: "La cérémonie turque.", page: 65 },
      ],
    },
    {
      question: "Que critique Molière à travers la noblesse de Dorante ?",
      hints: [
        { label: "Les emprunts.", text: "Il vit de l'argent du bourgeois.", page: 36 },
        { label: "Le mensonge.", text: "Il fait passer le cadeau pour le sien.", page: 54 },
        { label: "La conclusion.", text: "Il s'en tire par un mariage avantageux.", page: 71 },
      ],
    },
  ],
  sheet: {
    story:
      "Monsieur Jourdain, bourgeois riche, rêve d'être gentilhomme. Il prend des maîtres, se ruine pour un comte et pour une marquise, et refuse sa fille à Cléonte parce qu'il n'est pas noble. Cléonte se déguise en fils du Grand Turc ; le bourgeois, fait Mamamouchi, consent au mariage.",
    people: [
      { name: "Monsieur Jourdain", text: "bourgeois qui veut être noble" },
      { name: "Madame Jourdain", text: "son épouse, pleine de bon sens" },
      { name: "Lucile et Cléonte", text: "les jeunes amoureux" },
      { name: "Nicole et Covielle", text: "servante et valet, vifs et rusés" },
      { name: "Dorante et Dorimène", text: "comte sans argent et marquise" },
    ],
    themes: [
      { name: "La vanité", text: "vouloir paraître plus que l'on est" },
      { name: "L'argent", text: "maîtres, tailleur, emprunts" },
      { name: "Le mariage", text: "le choix des parents et celui des enfants" },
      { name: "Le savoir", text: "vrai et faux apprentissage" },
    ],
    quotes: [2, 4, 5, 7, 9],
    passages: [
      { name: "La leçon de philosophie", page: 18 },
      { name: "La demande de Cléonte", page: 49 },
      { name: "La cérémonie turque", page: 65 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "La pièce est créée en 1670 au château de Chambord devant Louis XIV. La musique est de Lully. La mode des « turqueries » suit la visite d'un envoyé ottoman à la cour.",
          "Dans la société du temps, des bourgeois enrichis cherchent à obtenir le rang de la noblesse. Molière, fils d'un tapissier, fait rire de cette envie.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "La pièce compte cinq actes reliés par des intermèdes. Les deux premiers enchaînent les scènes avec les maîtres ; l'intrigue amoureuse se noue à l'acte III.",
          "La ruse de Covielle, à la fin de l'acte III, conduit à la cérémonie de l'acte IV puis au dénouement de l'acte V.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Molière mêle plusieurs comiques : de gestes (coups), de mots (voyelles, faux turc), de situation (le mari surpris au repas) et de caractère (la vanité).",
          "La prose des dialogues est vive, avec des répétitions et des échanges en miroir, comme la querelle de Cléonte et Lucile reprise par Covielle et Nicole.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "La pièce se moque du bourgeois, mais aussi du comte qui l'exploite et des savants qui se battent : personne n'est épargné.",
          "Monsieur Jourdain n'est jamais détrompé. La comédie ne le corrige pas : elle se sert de sa folie pour rendre les autres heureux.",
        ],
      },
    ],
    passages: [
      { title: "Le bourgeois et l'argent", quote: "ses louanges sont monnayées", comment: "La formule résume la relation entre Jourdain et ses maîtres : il achète l'admiration.", page: 4 },
      { title: "La prose", quote: "je vous suis le plus obligé du monde de m’avoir appris cela.", comment: "La reconnaissance disproportionnée fait rire et montre sa naïveté.", page: 22 },
      { title: "Le refus", quote: "Touchez là, Monsieur : ma fille n’est pas pour vous.", comment: "La réponse est brutale : un geste d'amitié accompagne un refus.", page: 49 },
      { title: "La ruse", quote: "avec lui on peut hasarder toute chose", comment: "Covielle annonce que la crédulité de Jourdain autorise le plus gros mensonge.", page: 52 },
      { title: "Le triomphe illusoire", quote: "Je suis Mamamouchi.", comment: "La répétition du titre inventé montre qu'il croit enfin être noble.", page: 69 },
    ],
    questions: [
      { question: "De quoi Molière se moque-t-il dans Le Bourgeois gentilhomme ?", plan: ["La vanité du bourgeois.", "L'intérêt de ceux qui l'entourent.", "Le faux savoir et les faux titres."] },
      { question: "Le mariage de Lucile justifie-t-il la tromperie ?", plan: ["L'obstacle créé par le père.", "Une ruse sans violence.", "Les limites : on profite d'un homme crédule."] },
      { question: "Qu'apportent la musique et la danse à cette comédie ?", plan: ["Elles font partie de l'intrigue.", "Elles rythment les actes.", "Elles transforment la moquerie en fête."] },
    ],
  },
  checked: "2026-12-31",
};
