// Hugo, « Les Contemplations », tome 2 « Aujourd'hui » (1843-1856) : PDF du site, livres IV à VI. Le tome 1 (livres I à III) est un autre fichier du site.
import type { StudyPath } from "./study-paths";

export const LES_CONTEMPLATIONS: StudyPath = {
  bookSlug: "les-contemplations-aujourd-hui-1843-1856",
  title: "Les Contemplations",
  author: "Victor Hugo",
  year: 1856,
  exam: "Sénégal, terminale",
  theme: "La poésie : livres IV à VI",
  source: {
    label: "programme de français de terminale mis en ligne par l'Office du bac (Sénégal)",
    url: "https://officedubac.sn/wp-content/uploads/2026/01/Programme_Francais_Tle_LS.pdf",
  },
  metaTitle: "Les Contemplations de Victor Hugo : résumé, quiz et analyse",
  metaDescription:
    "Les Contemplations, livres IV à VI : Demain, dès l'aube, À Villequier, Mors… Résumé, quiz de 20 questions avec la page, citations et analyse.",
  lead: "Ce parcours porte sur la seconde moitié du recueil, « Aujourd'hui » : le deuil de Léopoldine, l'exil, puis les grandes questions sur Dieu et la mort. Chaque réponse renvoie à la bonne page du livre.",
  unit: { one: "Livre", many: "Livres" },
  unitNames: ["Livre IV, Pauca meæ", "Livre V, En marche", "Livre VI, Au bord de l'infini"],
  chapterPages: [2, 14, 39],
  lastPage: 89,
  parts: [
    {
      title: "Pauca meæ : le livre de la fille morte",
      from: 1,
      to: 1,
      summary:
        "Le titre latin veut dire « quelques vers pour ma fille ». Léopoldine, la fille aînée de Hugo, se noie avec son mari à Villequier le 4 septembre 1843. Le poète se souvient du mariage, de l'enfance, des matins heureux ; il crie sa douleur, puis parle à Dieu dans « À Villequier ».",
      points: [
        "Une date sans poème, « 4 septembre 1843 », laisse un vide à la place de la mort.",
        "Les souvenirs sont simples : un bonjour, une robe, une histoire du soir.",
        "« Demain, dès l'aube » raconte une marche vers une tombe.",
      ],
    },
    {
      title: "En marche : l'exil et la reprise",
      from: 2,
      to: 2,
      summary:
        "Hugo vit en exil à Jersey, face à la mer. Il écrit à des amis, accueille un mendiant, se souvient de son enfance avec ses frères, marche seul sur la dune. La tristesse reste, mais la pensée se remet en mouvement.",
      points: [
        "Le mendiant est reçu comme un hôte : le poète regarde les pauvres avec respect.",
        "« Aux Feuillantines » raconte la découverte d'un livre par trois enfants.",
        "La mer et le vent accompagnent la solitude.",
      ],
    },
    {
      title: "Au bord de l'infini : les grandes questions",
      from: 3,
      to: 3,
      summary:
        "Le poète se tient devant l'abîme et interroge Dieu, la mort, le mal. Dans « Ibo », il veut monter jusqu'à la vérité. « Ce que dit la bouche d'ombre » imagine un monde où tout a une âme et où le mal finira. Le recueil se ferme sur un poème à sa fille, à qui il donne son livre.",
      points: [
        "Le poète devient un voyant : il cherche ce que les autres ne voient pas.",
        "Après le désespoir vient une promesse de pardon.",
        "Le dernier poème ramène à la tombe du livre IV.",
      ],
    },
  ],
  quiz: [
    { question: "À quelle occasion Hugo écrit-il le poème du 15 février 1843 ?", options: ["Le mariage de sa fille", "Une naissance", "Un départ en exil"], answer: 0, proof: "Fille, *épouse*, ange, enfant, fais ton double devoir.", page: 3 },
    { question: "Que demande le poète « trois ans après » ?", options: ["La gloire", "Du silence et de la paix", "Un voyage"], answer: 1, proof: "*Qu'un peu de silence et de paix!*", page: 3 },
    { question: "Combien de temps pleure-t-il amèrement ?", options: ["Un an", "Un mois", "Trois jours"], answer: 2, proof: "Hélas! et *je pleurai trois jours amèrement*.", page: 5 },
    { question: "Que faisait l'enfant chaque matin ?", options: ["Elle venait dans la chambre de son père", "Elle allait à l'église", "Elle chantait au jardin"], answer: 0, proof: "*De venir dans ma chambre* un peu chaque matin", page: 5 },
    { question: "Que disait-elle en entrant ?", options: ["« Il est tard »", "« Bonjour, mon petit père »", "« Lis-moi une histoire »"], answer: 1, proof: "Elle entrait et disait: *«Bonjour, mon petit père;»*", page: 5 },
    { question: "Que cherchait-elle en promenade, avec les fleurs ?", options: ["Des oiseaux", "Des cailloux", "Des pauvres"], answer: 2, proof: "Elle cherchait des fleurs sans cesse *Et des pauvres dans le chemin*.", page: 6 },
    { question: "Dans les contes du soir, qui bat les géants ?", options: ["Des nains pleins d'esprit", "Des chevaliers", "Des anges"], answer: 0, proof: "Vaincus par *des nains pleins d'esprit*.", page: 8 },
    { question: "Dans « Demain, dès l'aube », quand part le poète ?", options: ["Le soir", "À l'aube", "À midi"], answer: 1, proof: "*Demain, dès l'aube*, à l'heure où blanchit la campagne", page: 10 },
    { question: "Que dépose-t-il sur la tombe ?", options: ["Un livre", "Une lettre", "Un bouquet de houx et de bruyère"], answer: 2, proof: "*Un bouquet de houx vert et de bruyère en fleur.*", page: 10 },
    { question: "À qui parle-t-il dans « À Villequier » ?", options: ["À Dieu", "À sa femme", "À un ami"], answer: 0, proof: "*Je viens à vous, Seigneur*, père auquel il faut croire", page: 10 },
    { question: "À quoi compare-t-il la création ?", options: ["À un jardin", "À une grande roue", "À un navire"], answer: 1, proof: "Que la création est *une grande roue*", page: 11 },
    { question: "Dans « Mors », qui moissonne ?", options: ["Une paysanne", "Un ange", "La mort, en faucheuse"], answer: 2, proof: "*Je vis cette faucheuse.* Elle était dans son champ.", page: 12 },
    { question: "Comment le mendiant dit-il s'appeler ?", options: ["Le pauvre", "Jean", "Personne"], answer: 0, proof: "Il me dit: *«Je me nomme Le pauvre.»*", page: 25 },
    { question: "Quel livre les trois frères découvrent-ils ?", options: ["Un atlas", "Une Bible", "Un roman"], answer: 1, proof: "Mais je me souviens bien que *c'était une Bible*.", page: 26 },
    { question: "Dans « Paroles sur la dune », où marche le poète ?", options: ["Dans une forêt", "Dans Paris", "Au bord des flots"], answer: 2, proof: "Je suis triste, et *je marche au bord des flots profonds*", page: 27 },
    { question: "Quelle fleur ferme ce poème ?", options: ["Le chardon bleu des sables", "La rose", "Le lys"], answer: 0, proof: "*Fleurir le chardon bleu des sables.*", page: 28 },
    { question: "Dans « Ibo », que dit être le poète ?", options: ["Un lion", "Un oiseau", "Une étoile"], answer: 1, proof: "Je n'ai pas peur de la nuée; *Je suis oiseau*.", page: 40 },
    { question: "Quel mot crie l'ange à la fin de « Ce que dit la bouche d'ombre » ?", options: ["Silence", "Justice", "Commencement"], answer: 2, proof: "*Criera: Commencement!*", page: 85 },
    { question: "À qui le poète donne-t-il son livre ?", options: ["À la tombe", "À la mer", "À l'église"], answer: 0, proof: "Les nids ne l'auront pas; *je le donne à la tombe*.", page: 85 },
    { question: "Pourquoi ne va-t-il plus prier sur le tombeau ?", options: ["Il a oublié", "Il est loin depuis quatre ans", "Il est fâché avec Dieu"], answer: 1, proof: "*Si, depuis ces quatre ans*, pauvre coeur sans flambeau", page: 86 },
  ],
  quotes: [
    { start: "Sors avec une larme!", end: "entre avec un sourire!", theme: "Famille", use: "Pour le départ de la jeune mariée, quelques mois avant le drame.", page: 3 },
    { start: "Et n'être qu'un homme qui passe", end: "Tenant son enfant par la main!", theme: "Deuil", use: "Pour montrer que le bonheur simple vaut plus que le génie.", page: 4 },
    { start: "Oh! que de fois j'ai dit: Silence! elle a parlé!", end: "Tenez! voici le bruit de sa main sur la clé!", theme: "Deuil", use: "Pour le refus de croire à la mort.", page: 5 },
    { start: "Toutes ces choses sont passées", end: "Comme l'ombre et comme le vent!", theme: "Souvenir", use: "Pour la chute brutale après les souvenirs heureux.", page: 6 },
    { start: "Je marcherai les yeux fixés sur mes pensées,", end: "Sans rien voir au dehors, sans entendre aucun bruit,", theme: "Deuil", use: "Pour la marche intérieure de « Demain, dès l'aube ».", page: 10 },
    { start: "Je conviens que vous seul savez ce que vous faites,", end: "Et que l'homme n'est rien qu'un jonc qui tremble au vent;", theme: "Foi", use: "Pour une soumission à Dieu qui reste douloureuse.", page: 10 },
    { start: "Considérez que c'est une chose bien triste", end: "De le voir qui s'en va!", theme: "Foi", use: "Pour la fin de « À Villequier » : un père parle avec des mots simples.", page: 12 },
    { start: "Maintenant que mon temps décroît comme un flambeau,", end: "Que mes tâches sont terminées;", theme: "Solitude", use: "Pour le temps qui passe et l'exil.", page: 27 },
    { start: "J'ai des ailes pour la tempête", end: "Et pour l'azur.", theme: "Le poète", use: "Pour l'image du poète qui monte vers la vérité.", page: 40 },
    { start: "Ce livre qui contient le spectre de ma vie,", end: "Mes angoisses, mon aube, hélas! de pleurs suivie", theme: "Le poète", use: "Pour définir le recueil entier : une vie en poèmes.", page: 85 },
  ],
  oral: [
    {
      question: "Comment Hugo fait-il d'une douleur personnelle un livre pour tous ?",
      hints: [
        { label: "L'appel aux autres.", text: "Il s'adresse aux pères et aux mères qui ont souffert comme lui.", page: 5 },
        { label: "Les détails simples.", text: "Chacun peut reconnaître un enfant qui entre le matin.", page: 5 },
        { label: "La mort pour tous.", text: "Dans « Mors », elle fauche les rois comme les enfants.", page: 12 },
      ],
    },
    {
      question: "Pourquoi « Demain, dès l'aube » surprend-il le lecteur ?",
      hints: [
        { label: "Un rendez-vous.", text: "« Je sais que tu m'attends » fait croire à une visite.", page: 10 },
        { label: "Une marche aveugle.", text: "Il ne regarde ni le soir ni les voiles.", page: 10 },
        { label: "La révélation.", text: "Le mot « tombe » arrive à l'avant-dernier vers.", page: 10 },
      ],
    },
    {
      question: "Le poète accepte-t-il la mort de sa fille ?",
      hints: [
        { label: "La révolte.", text: "Il voulait se briser le front sur le pavé.", page: 5 },
        { label: "La soumission.", text: "Il vient à Dieu « apaisé ».", page: 10 },
        { label: "Le reproche.", text: "Un enfant qui meurt ne fait rien à Dieu, dit-il.", page: 11 },
      ],
    },
    {
      question: "Quelle mission Hugo donne-t-il au poète ?",
      hints: [
        { label: "Regarder les pauvres.", text: "Il fait entrer le mendiant chez lui.", page: 25 },
        { label: "Chercher la vérité.", text: "Il monte vers elle comme un oiseau.", page: 40 },
        { label: "Annoncer l'espoir.", text: "Un ange criera que tout commence.", page: 85 },
      ],
    },
  ],
  sheet: {
    story:
      "La seconde moitié des « Contemplations » s'ouvre sur la mort de Léopoldine. Le père se souvient, se révolte, puis prie. En exil à Jersey, il regarde la mer, les pauvres, son passé. Enfin il interroge Dieu et l'infini, avant d'offrir son livre à la tombe de sa fille.",
    people: [
      { name: "Le poète", text: "un père en deuil, puis un exilé qui pense" },
      { name: "Léopoldine", text: "sa fille, noyée à dix-neuf ans" },
      { name: "Charles Vacquerie", text: "son mari, mort avec elle" },
      { name: "Le mendiant", text: "un vieil homme accueilli un jour de froid" },
      { name: "Dieu", text: "celui à qui le poète parle et qu'il interroge" },
    ],
    themes: [
      { name: "Le deuil", text: "de la révolte à la prière" },
      { name: "Le souvenir", text: "les jours heureux reviennent et font mal" },
      { name: "L'exil", text: "la mer, le vent, la solitude" },
      { name: "L'infini", text: "ce qu'il y a après la mort" },
    ],
    quotes: [1, 2, 4, 6, 9],
    passages: [
      { name: "« Elle avait pris ce pli »", page: 5 },
      { name: "« Demain, dès l'aube »", page: 10 },
      { name: "« À Villequier »", page: 10 },
      { name: "« À celle qui est restée en France »", page: 85 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Léopoldine meurt le 4 septembre 1843, quelques mois après son mariage. Hugo publie très peu de poésie pendant les années qui suivent.",
          "Après le coup d'État de Louis-Napoléon Bonaparte en décembre 1851, il part en exil : Bruxelles, Jersey, puis Guernesey. « Les Contemplations » paraissent en 1856 et ont un grand succès.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Le recueil a deux grandes parties, « Autrefois » et « Aujourd'hui ». Entre les deux, il y a la mort de Léopoldine : c'est elle qui coupe le livre, et la vie, en deux.",
          "Les dates placées sous les poèmes ne sont pas toujours celles de l'écriture. Hugo les choisit pour raconter une histoire : plusieurs poèmes portent la date du 4 septembre.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Hugo passe d'un ton à l'autre. Les poèmes sur l'enfance ont des vers courts et des mots de tous les jours. « À Villequier » avance comme une prière, avec « maintenant que » répété au début des strophes.",
          "Dans le livre VI, les images deviennent immenses : gouffre, abîme, étoiles, ombre. Les contraires se touchent : la nuit et la lumière, la tombe et le commencement.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Hugo appelait son recueil « les Mémoires d'une âme ». Il dit « je », mais il pense que le lecteur parle aussi à travers lui.",
          "On peut comparer ce « je » avec celui de Senghor dans « Chants d'ombre », au même programme : lui aussi fait revivre une enfance perdue, mais il y ajoute la mémoire d'un peuple.",
        ],
      },
    ],
    passages: [
      { title: "Entendre l'absente", quote: "Que je l'entendais rire en la chambre à côté", comment: "L'imparfait fait durer l'illusion : pour le père, la maison reste habitée.", page: 5 },
      { title: "L'enfant oiseau", quote: "Puis soudain s'en allait comme un oiseau qui passe.", comment: "Une image légère, qui annonce sans le dire une disparition.", page: 5 },
      { title: "Un paysage refusé", quote: "Je ne regarderai ni l'or du soir qui tombe", comment: "Le poète décrit la beauté au moment où il dit ne pas la voir : sa douleur la cache.", page: 10 },
      { title: "La loi du monde", quote: "Il faut que l'herbe pousse et que les enfants meurent;", comment: "Le calme de la phrase est terrible : deux faits sans rapport sont mis au même niveau.", page: 11 },
      { title: "Le premier couple", quote: "Le père sur Abel, la mère sur Caïn.", comment: "Adam pleure la victime, Ève pleure le coupable. Un seul vers pour deux douleurs.", page: 39 },
      { title: "Le don du livre", quote: "Ouvre tes mains, et prends ce livre: il est à toi.", comment: "Le poète parle à sa fille comme si elle pouvait encore recevoir un cadeau.", page: 85 },
    ],
    questions: [
      { question: "La poésie console-t-elle Hugo ?", plan: ["Elle fait revivre l'enfant.", "Elle ne supprime ni la révolte ni le doute.", "Elle donne un sens à la douleur en la partageant."] },
      { question: "« Les Contemplations » sont-elles une autobiographie ?", plan: ["Des dates, des lieux, des proches réels.", "Un ordre et des dates arrangés par le poète.", "Une vie qui devient celle de tous."] },
      { question: "Comment le recueil passe-t-il de l'intime à l'universel ?", plan: ["Une chambre, une robe, un bonjour.", "Les pauvres, l'exil, la société.", "L'infini, le mal et l'espoir d'un pardon."] },
    ],
  },
  checked: "2027-01-01",
};
