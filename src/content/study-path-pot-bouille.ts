// Zola, « Pot-Bouille » : pages du PDF du site, chapitres I à XVIII (p. 2 à 250).
import type { StudyPath } from "./study-paths";

export const POT_BOUILLE: StudyPath = {
  bookSlug: "pot-bouille",
  title: "Pot-Bouille",
  author: "Émile Zola",
  year: 1882,
  exam: "Bac de français 2027",
  theme: "Dévoiler les rouages de la société",
  source: {
    label: "programme de français 2027 (Bulletin officiel)",
    url: "https://www.education.gouv.fr/bo/2025/Hebdo30/MENE2518792N",
  },
  metaTitle: "Pot-Bouille de Zola : réviser pour le bac",
  metaDescription:
    "Pot-Bouille en 18 chapitres pour le bac 2027 : planning de lecture, quiz de 20 questions avec la page, citations, oral et fiche à imprimer.",
  lead: "Lisez le roman, vérifiez que vous suivez les habitants de l'immeuble et entraînez-vous pour l'oral. Chaque réponse renvoie à la bonne page.",
  chapterPages: [2, 14, 25, 39, 51, 64, 77, 91, 105, 119, 131, 146, 161, 176, 191, 207, 220, 237],
  lastPage: 250,
  parts: [
    {
      title: "L'immeuble respectable",
      from: 1,
      to: 4,
      summary:
        "Octave Mouret arrive de Plassans et loge rue de Choiseul, dans une maison neuve qu'on lui présente comme honnête. Il découvre les Campardon, les Josserand et les Pichon, et cherche à séduire ses voisines.",
      points: [
        "Le beau décor du grand escalier cache la vie réelle.",
        "Mme Josserand apprend à sa fille Berthe à « pêcher un mari ».",
        "Saturnin, le frère de Berthe, est fragile et violent.",
      ],
    },
    {
      title: "Marier Berthe",
      from: 5,
      to: 9,
      summary:
        "Les Josserand arrachent un mariage avec Auguste Vabre en promettant une dot qu'ils ne peuvent pas payer. Pendant ce temps, Octave échoue auprès de Valérie et de Mme Hédouin.",
      points: [
        "L'argent décide du mariage.",
        "La cour de service, où parlent les bonnes, dit tout haut ce que les salons cachent.",
        "Un scandale éclate à la noce et la famille l'étouffe.",
      ],
    },
    {
      title: "Héritage et adultère",
      from: 10,
      to: 13,
      summary:
        "Octave travaille chez Auguste. Le vieux M. Vabre meurt et ses héritiers se déchirent. Octave devient l'amant de Berthe. M. Hédouin meurt.",
      points: [
        "Duveyrier obtient la maison à bas prix.",
        "Les belles manières ne résistent pas à l'argent.",
        "La liaison est surveillée par les domestiques.",
      ],
    },
    {
      title: "Le scandale et l'oubli",
      from: 14,
      to: 18,
      summary:
        "Auguste surprend les amants. Saturnin l'attaque, les familles négocient, M. Josserand meurt. Octave épouse Mme Hédouin et tout reprend comme avant.",
      points: [
        "Une ouvrière enceinte est chassée alors que les bourgeois font pire.",
        "La morale consiste à sauver les apparences.",
        "Les bonnes concluent le roman.",
      ],
    },
  ],
  quiz: [
    { question: "D'où arrive le fiacre qui amène Octave ?", options: ["De la gare Saint-Lazare", "De la gare de Lyon", "De la gare du Nord"], answer: 1, page: 2, proof: "qui amenait Octave de *la gare de Lyon*." },
    { question: "Quelle est la profession de Campardon ?", options: ["Architecte", "Magistrat", "Médecin"], answer: 0, page: 3, proof: "*l'architecte* du troisième, comme il le nommait:" },
    { question: "Quelle qualité Campardon prête-t-il aux habitants ?", options: ["Ils sont très riches", "Ils sont tous artistes", "Ils sont comme il faut"], answer: 2, page: 3, proof: "Et habitée rien que par *des gens comme il faut*!" },
    { question: "Que conseille Mme Josserand à sa fille ?", options: ["De rester au couvent", "De pêcher un mari", "De chercher un travail"], answer: 1, page: 24, proof: "enfin, on *pêche un mari*...." },
    { question: "Qui est Saturnin ?", options: ["Le frère de Berthe, fragile", "Le concierge", "Un cousin de Duveyrier"], answer: 0, page: 25, proof: "resté enfant à la suite d'une *fièvre cérébrale*." },
    { question: "Quel roman Octave et Marie abîment-ils ?", options: ["Un Balzac", "Un Hugo", "Un George Sand"], answer: 2, page: 50, proof: "ce beau volume de *George Sand*." },
    { question: "Selon Duveyrier, qu'est-ce qui moralise le mariage ?", options: ["L'argent", "La religion", "La famille"], answer: 1, page: 62, proof: "*la religion* moralise le mariage." },
    { question: "Quelle dot les Josserand promettent-ils ?", options: ["Cinquante mille francs", "Dix mille francs", "Cent mille francs"], answer: 0, page: 64, proof: "la promesse d'une dot de *cinquante mille francs*." },
    { question: "Qui les Josserand veulent-ils décider à doter Berthe ?", options: ["M. Vabre", "Campardon", "L'oncle Bachelard"], answer: 2, page: 77, proof: "pour amener *l'oncle Bachelard* à doter Berthe," },
    { question: "Que fait M. Josserand la nuit pour gagner de l'argent ?", options: ["Il copie des partitions", "Il fait des bandes", "Il tient des comptes au théâtre"], answer: 1, page: 91, proof: "Il passa la nuit à *faire des bandes*." },
    { question: "Qui devient propriétaire de la maison à la vente ?", options: ["Duveyrier", "Auguste", "Théophile"], answer: 0, page: 145, proof: "maître Renaudin adjugea brusquement la maison à *Duveyrier*," },
    { question: "Quelle mort Octave apprend-il par les bonnes ?", options: ["Celle de M. Vabre", "Celle de M. Josserand", "Celle de M. Hédouin"], answer: 2, page: 175, proof: "Je vous dis que *monsieur Hédouin* est mort hier soir...." },
    { question: "Qui supplie de rester quelques jours pour accoucher ?", options: ["Adèle", "La piqueuse de bottines", "Marie Pichon"], answer: 1, page: 176, proof: "*La piqueuse de bottines* avait supplié le propriétaire" },
    { question: "Pourquoi Berthe est-elle indignée par le cadeau d'Octave ?", options: ["La dentelle n'est pas du chantilly", "La bague est fausse", "Le châle est noir"], answer: 0, page: 183, proof: "ce n'est pas du chantilly, c'est *du lama*!" },
    { question: "Qui recueille Berthe en chemise dans l'escalier ?", options: ["Mme Juzeur", "Valérie", "Marie"], answer: 2, page: 190, proof: "Et *Marie* se montra, en chemise elle aussi." },
    { question: "Avec quoi Saturnin menace-t-il Auguste ?", options: ["Un pistolet", "Un couteau de cuisine", "Une canne"], answer: 1, page: 207, proof: "C'était Saturnin qui, armé de son *couteau de cuisine*," },
    { question: "Que faut-il avoir pour être considéré, selon Mme Josserand ?", options: ["De l'argent", "Un titre", "Des enfants"], answer: 0, page: 216, proof: "*Ayez de l'argent* et vous serez considéré, monsieur." },
    { question: "Qui Octave a-t-il épousé à la fin ?", options: ["Berthe", "Valérie", "Mme Hédouin, devenue Mme Mouret"], answer: 2, page: 243, proof: "pendant qu'on fêtait *madame Mouret*," },
    { question: "Comment s'appelle le magasin où Octave travaille d'abord ?", options: ["Le Bon Marché", "Au Bonheur des Dames", "La Belle Jardinière"], answer: 1, page: 31, proof: "de sa patronne du *Bonheur des Dames*, madame Hédouin," },
    { question: "Qui prononce le jugement final sur les maisons bourgeoises ?", options: ["Une domestique", "Le prêtre", "Octave"], answer: 0, page: 250, proof: "*Julie*, les bras nus, tout saignants d'un turbot" },
  ],
  quotes: [
    { start: "Et habitée rien que", end: "par des gens comme il faut !", page: 3, theme: "Apparences", use: "Pour l'image que la maison veut donner." },
    { start: "Derrière les belles portes d'acajou luisant,", end: "il y avait comme des abîmes d'honnêteté.", page: 4, theme: "Apparences", use: "Pour l'ironie de Zola." },
    { start: "Dehors,", end: "ça ne regarde personne.", page: 5, theme: "Morale", use: "Pour la règle secrète : seule compte la faute visible." },
    { start: "enfin,", end: "on pêche un mari", page: 24, theme: "Mariage", use: "Pour la chasse au mari." },
    { start: "la religion", end: "moralise le mariage.", page: 62, theme: "Morale", use: "Pour l'hypocrisie du magistrat." },
    { start: "C'était l'égout de la maison,", end: "qui en charriait les hontes", page: 70, theme: "Domestiques", use: "Pour la cour de service, envers du grand escalier." },
    { start: "Jamais", end: "on ne paie une dot.", page: 80, theme: "Argent", use: "Pour le mariage vu comme une escroquerie." },
    { start: "Ayez de l'argent", end: "et vous serez considéré, monsieur.", page: 216, theme: "Argent", use: "Pour la philosophie de Mme Josserand." },
    { start: "toutes les baraques", end: "se ressemblent.", page: 250, theme: "Domestiques", use: "Pour élargir de la maison à la société." },
    { start: "C'est cochon", end: "et compagnie.", page: 250, theme: "Domestiques", use: "Pour la dernière phrase du roman." },
  ],
  oral: [
    {
      question: "Que cache la façade de l'immeuble ?",
      hints: [
        { label: "L'éloge.", text: "Campardon vante des habitants comme il faut.", page: 3 },
        { label: "La règle.", text: "Ce qui se passe dehors ne regarde personne.", page: 5 },
        { label: "L'envers.", text: "La cour de service charrie les hontes.", page: 70 },
      ],
    },
    {
      question: "Le mariage est-il une affaire d'argent ?",
      hints: [
        { label: "La promesse.", text: "Les Josserand promettent une dot impossible.", page: 64 },
        { label: "La ruse.", text: "« Jamais on ne paie une dot. »", page: 80 },
        { label: "La leçon.", text: "Mme Josserand place l'argent avant tout.", page: 216 },
      ],
    },
    {
      question: "Quel rôle jouent les domestiques ?",
      hints: [
        { label: "Témoins.", text: "Les bonnes commentent la mort et les liaisons.", page: 175 },
        { label: "Victimes.", text: "La piqueuse de bottines est mise dehors.", page: 176 },
        { label: "Juges.", text: "Le dernier mot leur revient.", page: 250 },
      ],
    },
    {
      question: "La société punit-elle les fautes ?",
      hints: [
        { label: "Le scandale.", text: "Saturnin agresse le mari trompé.", page: 207 },
        { label: "L'oubli.", text: "Octave et sa femme sont reçus avec fête.", page: 243 },
        { label: "Le bilan.", text: "Toutes les maisons se valent.", page: 250 },
      ],
    },
  ],
  sheet: {
    story:
      "Octave Mouret s'installe dans un immeuble bourgeois de la rue de Choiseul. Derrière les portes, on marie les filles à tout prix, on se dispute un héritage et on trompe son conjoint. Octave devient l'amant de Berthe, est surpris, puis épouse Mme Hédouin, et la maison oublie.",
    people: [
      { name: "Octave Mouret", text: "jeune provincial ambitieux" },
      { name: "Les Josserand", text: "la mère, le père, Berthe, Hortense, Saturnin" },
      { name: "Les Vabre et Duveyrier", text: "propriétaires et héritiers" },
      { name: "Les bonnes", text: "Adèle, Julie, Lisa, témoins et juges" },
    ],
    themes: [
      { name: "Les apparences", text: "façade honnête, vie secrète" },
      { name: "L'argent", text: "dot, héritage, loyers" },
      { name: "Le mariage", text: "un marché" },
      { name: "Les classes", text: "maîtres et domestiques" },
    ],
    quotes: [0, 1, 5, 7, 9],
    passages: [
      { name: "L'arrivée d'Octave", page: 2 },
      { name: "La leçon de Mme Josserand", page: 23 },
      { name: "La cour de service", page: 70 },
    ],
  },
  article: {
    slug: "pot-bouille-zola-resume-analyse-bac-francais",
    label: "Lire le résumé par chapitre et l'analyse",
  },
  checked: "2026-12-30",
};
