import type { StudyPath } from "./study-paths";

export const L_AVARE: StudyPath = {
  bookSlug: "l-avare",
  title: "L'Avare",
  author: "Molière",
  year: 1668,
  exam: "Collège : une comédie souvent étudiée",
  theme: "L'argent, la famille et le mariage",
  metaTitle: "L'Avare de Molière : résumé, quiz et citations",
  metaDescription:
    "Révisez L'Avare de Molière : plan de lecture scène par scène, quiz de 20 questions avec les pages, citations vérifiées, questions d'oral et fiche à imprimer.",
  lead: "Lisez la comédie acte par acte, vérifiez que vous l'avez comprise et préparez votre oral. Chaque réponse vous renvoie à la bonne page.",
  unit: { one: "Scène", many: "Scènes" },
  unitNames: [
    "I, 1", "I, 2", "I, 3", "I, 4", "I, 5", "I, 6", "I, 7", "I, 8", "I, 9", "I, 10",
    "II, 1", "II, 2", "II, 3", "II, 4", "II, 5", "II, 6",
    "III, 1", "III, 2", "III, 3", "III, 4", "III, 5", "III, 6", "III, 7", "III, 8", "III, 9", "III, 10", "III, 11", "III, 12", "III, 13", "III, 14", "III, 15",
    "IV, 1", "IV, 2", "IV, 3", "IV, 4", "IV, 5", "IV, 6", "IV, 7",
    "V, 1", "V, 2", "V, 3", "V, 4", "V, 5", "V, 6",
  ],
  chapterPages: [
    2, 4, 6, 11, 11, 17, 19, 22, 22, 23,
    24, 27, 29, 30, 30, 31,
    37, 38, 38, 39, 39, 45, 47, 47, 48, 48, 49, 51, 54, 55, 55,
    56, 58, 59, 62, 65, 67, 68,
    69, 70, 73, 78, 79, 83,
  ],
  lastPage: 85,
  parts: [
    {
      title: "Acte I : un père, deux enfants",
      from: 1,
      to: 10,
      summary:
        "Élise aime Valère, entré au service d'Harpagon sous un faux rôle ; Cléante aime Mariane. Harpagon, obsédé par les dix mille écus enterrés au jardin, annonce qu'il veut épouser Mariane et donner Élise au vieil Anselme, qui la prend « sans dot ».",
      points: [
        "Les deux amours des enfants se heurtent aux calculs du père.",
        "La peur du vol domine Harpagon dès son entrée.",
        "Valère flatte Harpagon pour mieux le combattre.",
      ],
    },
    {
      title: "Acte II : l'usurier démasqué",
      from: 11,
      to: 16,
      summary:
        "Cléante veut emprunter à un taux énorme : le prêteur est son propre père. Frosine, femme d'intrigue, flatte Harpagon sur son mariage mais n'obtient pas un sou.",
      points: [
        "Le père et le fils se découvrent l'un l'autre.",
        "Le mémoire de l'emprunt est un sommet comique.",
        "La flatterie ne fait pas ouvrir la bourse.",
      ],
    },
    {
      title: "Acte III : le souper",
      from: 17,
      to: 31,
      summary:
        "Harpagon organise un repas à moindre coût. Maître Jacques, qui ose dire ce qu'on pense de lui, est battu. Mariane arrive : elle reconnaît en Cléante le jeune homme qu'elle aime, et il lui offre la bague de son père.",
      points: [
        "Les économies ridicules révèlent le caractère.",
        "La sincérité est punie.",
        "La rivalité entre père et fils commence devant Mariane.",
      ],
    },
    {
      title: "Acte IV : la cassette volée",
      from: 32,
      to: 38,
      summary:
        "Harpagon piège Cléante pour lui faire avouer son amour, puis le maudit. La Flèche dérobe la cassette. Harpagon, désespéré, crie au voleur.",
      points: [
        "La violence entre père et fils atteint son comble.",
        "Le monologue d'Harpagon mêle le rire et l'angoisse.",
      ],
    },
    {
      title: "Acte V : les reconnaissances",
      from: 39,
      to: 44,
      summary:
        "Maître Jacques accuse Valère par vengeance. Un quiproquo sur la cassette et sur Élise éclate. Anselme retrouve en Valère et Mariane ses enfants. Cléante rend l'argent contre Mariane.",
      points: [
        "Deux sujets sont confondus : l'argent et la jeune fille.",
        "Le dénouement vient d'un coup de théâtre.",
        "Harpagon retrouve ce qu'il aime : sa cassette.",
      ],
    },
  ],
  quiz: [
    {
      question: "Sous quel rôle Valère vit-il chez Harpagon ?",
      options: ["Celui de domestique", "Celui de médecin", "Celui de notaire"],
      answer: 0,
      page: 3,
      proof: `à vous revêtir de l'emploi de *domestique* de mon père`,
    },
    {
      question: "Qui Cléante aime-t-il ?",
      options: ["Élise", "Mariane", "Frosine"],
      answer: 1,
      page: 5,
      proof: `Elle se nomme *Mariane*, et vit sous la conduite`,
    },
    {
      question: "Qu'Harpagon a-t-il enterré dans son jardin ?",
      options: ["Des bijoux", "Des lettres", "Dix mille écus"],
      answer: 2,
      page: 12,
      proof: `d'avoir enterré, dans mon jardin, *dix mille écus* qu'on`,
    },
    {
      question: "Qui Harpagon veut-il épouser ?",
      options: ["Mariane", "Frosine", "Dame Claude"],
      answer: 0,
      page: 17,
      proof: `*D'épouser Mariane*.`,
    },
    {
      question: "À qui veut-il donner sa fille ?",
      options: ["Au commissaire", "Au seigneur Anselme", "À maître Simon"],
      answer: 1,
      page: 17,
      proof: `je te donne au *seigneur Anselme*.`,
    },
    {
      question: "Quel argument Harpagon répète-t-il à Valère ?",
      options: ["Il est noble", "Il est jeune", "Il la prend sans dot"],
      answer: 2,
      page: 20,
      proof: `il s'engage à la prendre *sans dot*.`,
    },
    {
      question: "Qui est l'usurier auquel Cléante s'adresse sans le savoir ?",
      options: ["Son père", "Anselme", "La Flèche"],
      answer: 0,
      page: 29,
      proof: `Comment ! mon père, *c'est vous* qui vous portez à ces honteuses actions !`,
    },
    {
      question: "Quelle somme Cléante voulait-il emprunter ?",
      options: ["Cinq mille francs", "Quinze mille francs", "Trente mille francs"],
      answer: 1,
      page: 25,
      proof: `J'aurai les *quinze mille francs* que je demande ?`,
    },
    {
      question: "Comment Frosine essaie-t-elle de gagner Harpagon ?",
      options: ["En le menaçant", "En lui faisant un cadeau", "En le flattant sur sa santé et sa jeunesse"],
      answer: 2,
      page: 31,
      proof: `que vous vous portez bien, et que vous avez là un *vrai visage de santé !*`,
    },
    {
      question: "Quels sont les deux métiers de maître Jacques chez Harpagon ?",
      options: ["Cocher et cuisinier", "Jardinier et portier", "Valet et intendant"],
      answer: 0,
      page: 40,
      proof: `Est-ce à votre *cocher*, Monsieur, ou bien à votre *cuisinier*, que vous voulez parler ?`,
    },
    {
      question: "Quelle maxime Harpagon veut-il faire graver ?",
      options: ["« Sans dot »", "« Il faut manger pour vivre, et non pas vivre pour manger »", "« L'argent ne fait pas le bonheur »"],
      answer: 1,
      page: 42,
      proof: `*"il faut manger pour vivre,* et non pas vivre pour manger"`,
    },
    {
      question: "Que fait Harpagon après que maître Jacques lui a dit la vérité ?",
      options: ["Il le remercie", "Il le paie", "Il le bat"],
      answer: 2,
      page: 45,
      proof: `*en battant maître Jacques.*`,
    },
    {
      question: "Que Cléante offre-t-il à Mariane au nom de son père ?",
      options: ["La bague au diamant", "Un collier", "Une bourse"],
      answer: 0,
      page: 52,
      proof: `ôtant du doigt de son père le *diamant*, et le donnant à Mariane`,
    },
    {
      question: "Qui dérobe le trésor ?",
      options: ["Valère", "La Flèche", "Maître Jacques"],
      answer: 1,
      page: 68,
      proof: `*Le trésor de votre père, que j'ai attrapé.*`,
    },
    {
      question: "Qui Harpagon saisit-il par le bras dans son délire ?",
      options: ["Son fils", "Un valet", "Lui-même"],
      answer: 2,
      page: 68,
      proof: `*À lui-même, se prenant par le bras.*`,
    },
    {
      question: "Qui maître Jacques accuse-t-il du vol ?",
      options: ["Valère", "Cléante", "La Flèche"],
      answer: 0,
      page: 71,
      proof: `je crois que c'est *monsieur votre cher intendant* qui a fait le coup.`,
    },
    {
      question: "De quoi Valère croit-il qu'on l'accuse ?",
      options: ["D'avoir volé un cheval", "D'avoir séduit Élise", "D'avoir menti sur son âge"],
      answer: 1,
      page: 78,
      proof: `nous signer mutuellement une *promesse de mariage*`,
    },
    {
      question: "Qui est en réalité le seigneur Anselme ?",
      options: ["Le commissaire", "Le frère d'Harpagon", "Le père de Valère et de Mariane"],
      answer: 2,
      page: 82,
      proof: `je suis *dom Thomas d'Alburci*`,
    },
    {
      question: "À quelle condition Cléante rend-il l'argent ?",
      options: ["Qu'on le laisse épouser Mariane", "Qu'on lui paie ses dettes", "Qu'on chasse Valère"],
      answer: 0,
      page: 83,
      proof: `si vous voulez vous résoudre à *me laisser épouser Mariane*`,
    },
    {
      question: "Quelle est la dernière parole d'Harpagon ?",
      options: ["Il bénit ses enfants", "Il veut voir sa cassette", "Il demande pardon"],
      answer: 1,
      page: 85,
      proof: `Et moi, *voir ma chère cassette*.`,
    },
  ],
  quotes: [
    { start: "La peste soit de l'avarice", end: "et des avaricieux !", page: 9, theme: "L'avarice", use: "Le jugement du valet sur son maître." },
    { start: "Qui se sent morveux,", end: "qu'il se mouche.", page: 10, theme: "La comédie", use: "Pour l'insolence des valets." },
    { start: "Le seigneur Harpagon est de tous les humains", end: "l'humain le moins humain", page: 30, theme: "L'avarice", use: "Le portrait le plus célèbre du personnage." },
    { start: "il aime l'argent plus que réputation,", end: "qu'honneur, et que vertu", page: 31, theme: "L'argent", use: "Pour la passion qui passe avant tout." },
    { start: "Voilà où les jeunes gens sont réduits", end: "par la maudite avarice des pères", page: 27, theme: "La famille", use: "Le reproche des enfants." },
    { start: "il faut manger pour vivre,", end: "et non pas vivre pour manger", page: 42, theme: "La comédie", use: "La maxime qu'Harpagon détourne à son profit." },
    { start: "Je n'ai que faire", end: "de vos dons.", page: 67, theme: "La famille", use: "La réponse au père qui maudit." },
    { start: "Rends-moi mon argent, coquin...", end: "Ah ! c'est moi !", page: 68, theme: "La folie", use: "Pour le monologue de la cassette." },
    { start: "Sans toi,", end: "il m'est impossible de vivre.", page: 68, theme: "L'argent", use: "L'argent traité comme un être aimé." },
    { start: "Les beaux yeux", end: "de ma cassette !", page: 77, theme: "Le quiproquo", use: "Pour le malentendu de l'acte V." },
  ],
  oral: [
    {
      question: "En quoi Harpagon est-il à la fois comique et inquiétant ?",
      hints: [
        { label: "La fouille", text: "Il soupçonne son valet.", page: 9 },
        { label: "Les enfants", text: "Il les marie par intérêt.", page: 17 },
        { label: "Le monologue", text: "Il perd la raison.", page: 68 },
      ],
    },
    {
      question: "Quel rôle jouent les valets et les intermédiaires ?",
      hints: [
        { label: "La Flèche", text: "Il vole la cassette.", page: 68 },
        { label: "Frosine", text: "Elle flatte et invente une ruse.", page: 58 },
        { label: "Maître Jacques", text: "Il dit la vérité, puis il ment.", page: 71 },
      ],
    },
    {
      question: "Comment l'argent abîme-t-il la famille ?",
      hints: [
        { label: "L'emprunt", text: "Le père prête au fils à taux énorme.", page: 29 },
        { label: "La rivalité", text: "Ils aiment la même femme.", page: 61 },
        { label: "La malédiction", text: "Le père renie son fils.", page: 67 },
      ],
    },
    {
      question: "Le dénouement est-il heureux ?",
      hints: [
        { label: "La reconnaissance", text: "Anselme retrouve ses enfants.", page: 82 },
        { label: "Les mariages", text: "Anselme paie tout.", page: 84 },
        { label: "Harpagon", text: "Il n'a pas changé.", page: 85 },
      ],
    },
  ],
  sheet: {
    story:
      "Harpagon, avare, veut épouser la jeune femme qu'aime son fils et marier sa fille sans dot. Le vol de sa cassette et des retrouvailles de famille permettent aux amoureux de se marier.",
    people: [
      { name: "Harpagon", text: "père avare et tyrannique" },
      { name: "Cléante", text: "son fils, amoureux de Mariane" },
      { name: "Élise", text: "sa fille, qui aime Valère" },
      { name: "Valère", text: "intendant, fils d'Anselme" },
      { name: "Mariane", text: "jeune fille pauvre, fille d'Anselme" },
      { name: "La Flèche", text: "valet de Cléante" },
      { name: "Frosine", text: "femme d'intrigue" },
      { name: "Maître Jacques", text: "cuisinier et cocher" },
      { name: "Anselme", text: "riche seigneur" },
    ],
    themes: [
      { name: "L'avarice", text: "une passion qui écrase les autres" },
      { name: "La famille", text: "père contre enfants" },
      { name: "Le mariage", text: "l'amour contre l'intérêt" },
      { name: "La ruse", text: "flatterie, déguisement, vol" },
    ],
    quotes: [0, 2, 3, 7, 9],
    passages: [
      { name: "La fouille de La Flèche", page: 9 },
      { name: "« Sans dot »", page: 21 },
      { name: "L'emprunt", page: 29 },
      { name: "Le monologue de la cassette", page: 68 },
      { name: "La reconnaissance", page: 82 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Le contexte",
        paragraphs: [
          "La pièce est jouée en septembre 1668 au théâtre du Palais-Royal. Molière joue Harpagon.",
          "Elle s'inspire d'une comédie latine de Plaute, La Marmite, où un vieil homme veille sur un trésor caché.",
        ],
      },
      {
        title: "La structure",
        paragraphs: [
          "Cinq actes en prose. Deux intrigues amoureuses sont liées par un même obstacle : le père.",
          "La cassette, évoquée dès l'acte I, est volée à l'acte IV et permet le dénouement.",
        ],
      },
      {
        title: "L'écriture",
        paragraphs: [
          "Le comique de répétition est partout : « sans dot », la fouille, les gestes de Valère et Harpagon.",
          "Le quiproquo de l'acte V fait parler l'un de l'argent et l'autre d'Élise avec les mêmes mots.",
          "Le monologue de l'acte IV sort de la scène pour interpeller le public.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "L'avarice isole : Harpagon ne fait confiance à personne. La comédie interroge aussi le pouvoir des pères sur le mariage de leurs enfants.",
        ],
      },
    ],
    passages: [
      {
        title: "La fouille",
        page: 9,
        quote: "La peste soit de l'avarice et des avaricieux !",
        comment:
          "Le valet parle à voix basse, puis répète devant son maître. L'avare est ridiculisé par ceux qu'il soupçonne.",
      },
      {
        title: "Sans dot",
        page: 21,
        quote: "Sans dot !",
        comment:
          "Deux mots répondent à toutes les objections. Valère feint d'approuver pour glisser, sous l'éloge, une critique.",
      },
      {
        title: "Père contre fils",
        page: 29,
        quote: "Comment, pendard ! c'est toi qui t'abandonnes à ces coupables extrémités !",
        comment:
          "Le père reproche au fils l'emprunt dont il est lui-même le prêteur. Les accusations se répondent mot pour mot.",
      },
      {
        title: "Au voleur",
        page: 68,
        quote: "on m'a dérobé mon argent.",
        comment:
          "La perte de la cassette devient une mort. La scène fait rire et montre jusqu'où va l'obsession.",
      },
      {
        title: "La dernière réplique",
        page: 85,
        quote: "Et moi, voir ma chère cassette.",
        comment:
          "Tout le monde a trouvé une famille ; Harpagon retrouve son seul amour. Le caractère ne change pas.",
      },
    ],
    questions: [
      {
        question: "L'Avare est-il une comédie de caractère ?",
        plan: [
          "Tout tourne autour d'un défaut.",
          "Ce défaut commande l'intrigue.",
          "La pièce mêle aussi amour, ruse et reconnaissance.",
        ],
      },
      {
        question: "La pièce fait-elle seulement rire ?",
        plan: [
          "Comique de gestes, de mots et de situation.",
          "Mais la tyrannie du père fait souffrir.",
          "Le rire sert à critiquer.",
        ],
      },
      {
        question: "Quelle est la place des jeunes gens ?",
        plan: [
          "Soumis au père par les usages.",
          "Ils rusent et se révoltent.",
          "Leur bonheur dépend encore d'un coup de chance.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
