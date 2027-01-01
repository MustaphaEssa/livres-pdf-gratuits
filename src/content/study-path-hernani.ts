// Victor Hugo, « Hernani » (1830) : PDF du site (Gutenberg, notes de l'éditeur américain en anglais après la p. 83).
import type { StudyPath } from "./study-paths";

export const HERNANI: StudyPath = {
  bookSlug: "hernani-marion-de-lorme",
  title: "Hernani",
  author: "Victor Hugo",
  year: 1830,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "Le drame romantique",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "Hernani de Victor Hugo : résumé par acte, quiz, analyse",
  metaDescription:
    "Hernani acte par acte : résumé simple, quiz de 20 questions avec la page, citations, analyse du drame romantique, questions d'oral et fiche.",
  lead: "Un bandit, un roi et un vieux duc aiment la même femme. Suivez le drame qui a fait scandale en 1830, avec la page de chaque réponse.",
  unit: { one: "Acte", many: "Actes" },
  chapterPages: [23, 34, 43, 59, 71],
  lastPage: 83,
  parts: [
    {
      title: "Le roi",
      from: 1,
      to: 1,
      summary:
        "La nuit, à Saragosse, don Carlos, roi d'Espagne, entre chez doña Sol et se cache dans une armoire. Il entend la jeune femme promettre de fuir avec Hernani, un proscrit qui veut venger son père. Le vieux duc don Ruy Gomez, oncle et fiancé de doña Sol, rentre. Le roi se sauve par un mensonge : il vient parler de l'Empire.",
      points: [
        "Un roi dans une armoire : Hugo mélange d'emblée le comique et le grave.",
        "Trois hommes aiment la même femme.",
        "Hernani cache un nom et un serment de vengeance.",
      ],
    },
    {
      title: "Le bandit",
      from: 2,
      to: 2,
      summary:
        "Sous le balcon de doña Sol, le roi prend la place d'Hernani et tente de l'enlever. Hernani arrive, mais le roi refuse un duel avec un bandit. Hernani brise son épée et le laisse partir. Les amants ont un court moment de bonheur, interrompu par le tocsin : on poursuit les bandits.",
      points: [
        "Doña Sol préfère une vie pauvre avec Hernani à une couronne.",
        "Hernani est généreux là où le roi ne l'est pas.",
        "Le bonheur des amants est toujours coupé par un bruit.",
      ],
    },
    {
      title: "Le vieillard",
      from: 3,
      to: 3,
      summary:
        "Dans le château de don Ruy, le mariage se prépare. Hernani, déguisé en pèlerin, reçoit l'hospitalité. Quand le roi vient le réclamer, le duc refuse de livrer son hôte, au nom de l'honneur de sa famille. Le roi emmène doña Sol. Hernani promet sa vie au duc : il mourra quand il entendra le cor.",
      points: [
        "La scène des portraits montre l'honneur plus fort que l'amour.",
        "Hernani se décrit comme « une force qui va ».",
        "Le cor donné au duc prépare la fin.",
      ],
    },
    {
      title: "Le tombeau",
      from: 4,
      to: 4,
      summary:
        "À Aix-la-Chapelle, dans le tombeau de Charlemagne, des conjurés veulent tuer don Carlos. Trois coups de canon annoncent qu'il est élu empereur. Devenu Charles Quint, il pardonne à tous. Hernani révèle qu'il est Jean d'Aragon ; il reçoit doña Sol et renonce à sa haine. Seul don Ruy ne pardonne pas.",
      points: [
        "Le long monologue de Carlos montre un homme qui change.",
        "Le pardon remplace la vengeance.",
        "Tout semble fini, mais le serment du cor reste.",
      ],
    },
    {
      title: "La noce",
      from: 5,
      to: 5,
      summary:
        "À Saragosse, on fête le mariage. Un masque noir inquiète les invités. Les époux sont enfin seuls quand le cor sonne : don Ruy vient réclamer la vie d'Hernani. Doña Sol supplie, puis boit la moitié du poison. Les amants meurent ensemble ; le vieux duc se tue.",
      points: [
        "La nuit de noces devient une nuit de mort.",
        "Hernani meurt pour tenir sa parole.",
        "Trois morts sur la scène : le théâtre classique les aurait cachées.",
      ],
    },
  ],
  quiz: [
    { question: "Où se cache don Carlos au premier acte ?", options: ["Dans une armoire", "Derrière un rideau", "Sous le lit"], answer: 0, proof: "Croyez-vous donc qu'on soit à l'aise *en cette armoire ?*", page: 28 },
    { question: "Qui doit épouser doña Sol ?", options: ["Le roi", "Son oncle, un vieux duc", "Don Matias"], answer: 1, proof: "fiancée *au vieux duc* De Pastraña, son oncle", page: 24 },
    { question: "Pourquoi Hernani hait-il le roi ?", options: ["Le roi lui a pris ses terres", "Le roi l'a trahi en amitié", "Le père du roi a fait tuer le sien"], answer: 2, proof: "Mon père *Est mort sur l'échafaud*, condamné par le sien.", page: 27 },
    { question: "Que répond doña Sol quand Hernani parle d'échafaud ?", options: ["« Je vous suivrai. »", "« Je reste ici. »", "« Oubliez-moi. »"], answer: 0, proof: "à l'échafaud. DOÑA SOL. *Je vous suivrai.*", page: 28 },
    { question: "Quelle raison le roi donne-t-il pour sa visite nocturne ?", options: ["Une fête", "La mort de l'empereur", "Un vol"], answer: 1, proof: "Il s'agit *de la mort De Maximilien*, empereur d'Allemagne.", page: 31 },
    { question: "Qui doña Sol trouve-t-elle sous son balcon à la place d'Hernani ?", options: ["Don Ruy", "Un garde", "Le roi"], answer: 2, proof: "Ce n'est pas ton bandit qui te tient, *c'est le roi.*", page: 37 },
    { question: "Que fait Hernani quand le roi refuse le duel ?", options: ["Il brise son épée", "Il le frappe", "Il s'enfuit"], answer: 0, proof: "puis se retourne brusquement vers le roi, et *brise la lame sur le pavé*.", page: 40 },
    { question: "Quel bruit interrompt les amants à l'acte II ?", options: ["Un coup de canon", "Le tocsin", "Un chant"], answer: 1, proof: "*Le tocsin !* Entends-tu ? le tocsin !", page: 42 },
    { question: "Comment don Ruy accueille-t-il le pèlerin inconnu ?", options: ["Il l'interroge longuement", "Il le chasse", "Il le reçoit sans demander son nom"], answer: 2, proof: "Quant à ton nom, *tu te nommes mon hôte.*", page: 46 },
    { question: "Pourquoi le duc montre-t-il les portraits au roi ?", options: ["Pour dire que sa famille tient parole", "Pour les vendre", "Pour gagner du temps avant de fuir"], answer: 0, proof: "Il vécut soixante ans, *gardant la foi jurée*", page: 54 },
    { question: "Qui le roi emmène-t-il comme otage ?", options: ["Hernani", "Doña Sol", "Don Ruy"], answer: 1, proof: "J'emmène seulement *ta nièce comme otage.*", page: 56 },
    { question: "Que demande Hernani au duc avant de mourir ?", options: ["De l'argent", "Un cheval", "De revoir ou d'entendre doña Sol"], answer: 2, proof: "Duc, avant de mourir, *permets que je la voie !*", page: 58 },
    { question: "Combien de coups de canon pour l'élection de Carlos ?", options: ["Trois", "Un", "Deux"], answer: 0, proof: "*Trois, si c'est votre altesse.*", page: 61 },
    { question: "Qui don Carlos devient-il ?", options: ["Le pape", "L'empereur Charles Quint", "Le duc de Saxe"], answer: 1, proof: "Car *voici Charles-Quint !*", page: 67 },
    { question: "Quel est le vrai nom d'Hernani ?", options: ["Ruy de Silva", "Juan de Haro", "Jean d'Aragon"], answer: 2, proof: "*Je suis Jean d'Aragon*, grand maître d'Avis", page: 69 },
    { question: "Que fait Carlos des conjurés ?", options: ["Il leur pardonne", "Il les exile", "Il les fait pendre"], answer: 0, proof: "Je veux tout oublier. Allez, *je vous pardonne !*", page: 71 },
    { question: "Qui refuse encore de pardonner à la fin de l'acte IV ?", options: ["Hernani", "Don Ruy", "Doña Sol"], answer: 1, proof: "Mais, comme lui, *je n'ai point pardonné !*", page: 71 },
    { question: "Que dit le masque noir pendant la fête ?", options: ["Qu'il cherche une danseuse", "Qu'il s'est trompé de palais", "Qu'il va en enfer"], answer: 2, proof: "Nous viens-tu de l'enfer ? LE MASQUE. *Je n'en viens pas, j'y vais.*", page: 74 },
    { question: "Pourquoi Hernani accepte-t-il de mourir ?", options: ["Il a donné sa parole", "Il n'aime plus doña Sol", "Il a peur du roi"], answer: 0, proof: "*Le duc a ma parole*, et mon père est là-haut !", page: 80 },
    { question: "Que fait doña Sol avec la fiole de poison ?", options: ["Elle la casse", "Elle boit la première", "Elle la jette au duc"], answer: 1, proof: "Ne te plains pas de moi, *je t'ai gardé ta part.*", page: 81 },
  ],
  quotes: [
    { start: "Car la haine est vivace", end: "entre nos deux familles.", theme: "Vengeance", use: "Pour le poids du passé sur Hernani.", page: 27 },
    { start: "Quand la voix parle haut,", end: "quelle langue elle parle.", theme: "Pouvoir", use: "Pour l'orgueil du jeune roi.", page: 33 },
    { start: "Certe, il serait le roi,", end: "prince, et vous le voleur !", theme: "Honneur", use: "Pour la noblesse du cœur opposée à celle du rang.", page: 37 },
    { start: "Car cette heure est à nous,", end: "et le reste est folie.", theme: "Amour", use: "Pour le bonheur toujours menacé.", page: 42 },
    { start: "Je suis", end: "une force qui va !", theme: "Destin", use: "Pour définir le héros romantique.", page: 50 },
    { start: "Ma vieille loyauté", end: "sort de mon coeur qui pleure.", theme: "Honneur", use: "Pour la rupture entre le duc et son roi.", page: 57 },
    { start: "Puisqu'il faut être grand pour mourir,", end: "je me lève.", theme: "Honneur", use: "Pour l'instant où Hernani reprend son nom.", page: 69 },
    { start: "Ah ! tu vas être heureux ;", end: "moi, je suis empereur.", theme: "Pouvoir", use: "Pour la solitude de celui qui règne.", page: 71 },
    { start: "Son sourire est moins près", end: "du rire que des pleurs.", theme: "Amour", use: "Pour un bonheur grave, qui annonce la fin.", page: 75 },
    { start: "Partons d'un vol égal", end: "vers un monde meilleur.", theme: "Mort", use: "Pour la mort vécue comme une union.", page: 82 },
  ],
  oral: [
    {
      question: "Pourquoi « Hernani » a-t-il choqué en 1830 ?",
      hints: [
        { label: "Le mélange des tons.", text: "Un roi se cache dans une armoire.", page: 25 },
        { label: "Les lieux.", text: "Chaque acte change de décor : chambre, rue, château, tombeau, palais.", page: 59 },
        { label: "Les morts en scène.", text: "Le poison agit sous les yeux du public.", page: 82 },
      ],
    },
    {
      question: "Don Ruy Gomez est-il un méchant ?",
      hints: [
        { label: "L'hôte.", text: "Il accueille un inconnu sans rien demander.", page: 46 },
        { label: "L'honneur.", text: "Il perd doña Sol plutôt que de trahir.", page: 57 },
        { label: "La jalousie.", text: "Il exige la mort d'Hernani le soir des noces.", page: 80 },
      ],
    },
    {
      question: "Comment don Carlos change-t-il ?",
      hints: [
        { label: "Le séducteur.", text: "Il veut enlever doña Sol de force.", page: 38 },
        { label: "L'ambitieux.", text: "Il compte les voix de l'élection.", page: 61 },
        { label: "L'empereur.", text: "Il pardonne et renonce à son amour.", page: 71 },
      ],
    },
    {
      question: "Hernani est-il libre ?",
      hints: [
        { label: "Le serment d'enfant.", text: "Il a juré de venger son père.", page: 27 },
        { label: "Le destin.", text: "Il se dit poussé par un souffle.", page: 50 },
        { label: "La parole donnée.", text: "Il pourrait refuser le poison, mais il obéit.", page: 79 },
      ],
    },
  ],
  sheet: {
    story:
      "Hernani, noble devenu bandit, aime doña Sol, promise à son oncle et convoitée par le roi. Sauvé par le vieux duc, il lui promet sa vie. Le roi, élu empereur, pardonne et marie les amants. Le soir des noces, le duc fait sonner le cor : Hernani et doña Sol s'empoisonnent, le duc se tue.",
    people: [
      { name: "Hernani", text: "proscrit, en vérité Jean d'Aragon" },
      { name: "Doña Sol", text: "jeune noble, décidée et courageuse" },
      { name: "Don Carlos", text: "roi d'Espagne, futur Charles Quint" },
      { name: "Don Ruy Gomez", text: "vieux duc, fidèle à l'honneur et jaloux" },
      { name: "Doña Josefa", text: "la duègne de doña Sol" },
    ],
    themes: [
      { name: "L'honneur", text: "la parole donnée vaut plus que la vie" },
      { name: "L'amour impossible", text: "trois rivaux, un seul couple" },
      { name: "Le destin", text: "un héros poussé vers sa perte" },
      { name: "Le pouvoir", text: "de la violence à la clémence" },
    ],
    quotes: [2, 4, 6, 7, 9],
    passages: [
      { name: "L'armoire", page: 28 },
      { name: "« Une force qui va »", page: 50 },
      { name: "Les portraits", page: 54 },
      { name: "Le pardon de l'empereur", page: 71 },
      { name: "Le poison", page: 81 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "La première a lieu à la Comédie-Française le 25 février 1830. Partisans du théâtre classique et jeunes romantiques s'affrontent dans la salle : c'est la « bataille d'Hernani ».",
          "Trois ans plus tôt, dans la préface de « Cromwell », Hugo demandait déjà un théâtre plus libre, qui mélange le sublime et le grotesque comme la vie.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Chaque acte porte un titre : le roi, le bandit, le vieillard, le tombeau, la noce. Les trois premiers présentent les rivaux, le quatrième change l'un d'eux, le dernier les réunit dans la mort.",
          "Les unités de temps et de lieu disparaissent : l'action va de Saragosse à Aix-la-Chapelle et dure plusieurs mois.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Hugo garde l'alexandrin, mais il le casse. Dès l'ouverture, « C'est bien à l'escalier / Dérobé » passe d'un vers à l'autre : cet enjambement a provoqué des sifflets.",
          "Le vocabulaire aussi se libère : on parle de balai, de barbe, d'écurie, à côté de grandes images sur la mort et le destin.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "On peut comparer Hernani au Rodrigue de Corneille : l'Espagne, l'honneur, le père à venger. Mais Rodrigue sauve son bonheur, Hernani le perd.",
          "Verdi a tiré de la pièce un opéra, « Ernani », en 1844.",
        ],
      },
    ],
    passages: [
      { title: "Le premier vers brisé", quote: "C'est bien à l'escalier Dérobé.", comment: "L'adjectif est rejeté au vers suivant, comme la porte est cachée. Cette liberté a fait scandale.", page: 24 },
      { title: "Une déclaration d'esclave", quote: "Etes-vous mon démon ou mon ange ? Je ne sais, mais je suis votre esclave.", comment: "Les contraires montrent un amour que la raison n'explique pas.", page: 28 },
      { title: "Le héros sombre", quote: "Une âme de malheur faite avec des ténèbres !", comment: "Hernani se voit comme une nuit vivante. L'image explique pourquoi il veut éloigner doña Sol.", page: 50 },
      { title: "L'orgueil des Silva", quote: "J'en passe, et des meilleurs.", comment: "Le duc abrège, mais garde toute sa fierté. L'expression est devenue courante en français.", page: 54 },
      { title: "La nuit calme", quote: "Tout s'est éteint, flambeaux et musique de fête. Rien que la nuit et nous.", comment: "Les phrases courtes font entendre le silence. Le cor va le briser.", page: 76 },
      { title: "La dernière réplique de doña Sol", quote: "Ne le réveillez pas, seigneur duc de Mendoce. Il est las.", comment: "Elle parle d'Hernani mort comme d'un homme endormi : douceur et folie se mêlent.", page: 83 },
    ],
    questions: [
      { question: "Hernani est-il un héros romantique ?", plan: ["Un exilé, seul contre la société.", "Un être poussé par le destin et la passion.", "Mais un homme d'honneur, héritier du théâtre de Corneille."] },
      { question: "Qui est le personnage principal de la pièce ?", plan: ["Hernani, qui donne son nom au drame.", "Don Carlos, le seul qui évolue.", "Doña Sol, autour de qui tout tourne et qui choisit sa mort."] },
      { question: "L'honneur est-il une valeur ou un piège ?", plan: ["Il fait la grandeur de don Ruy et d'Hernani.", "Il détruit le bonheur de tous.", "Hugo admire cet honneur et en montre le prix."] },
    ],
  },
  checked: "2027-01-01",
};
