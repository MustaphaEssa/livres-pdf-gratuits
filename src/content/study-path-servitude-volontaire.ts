// La Boétie, « Discours de la servitude volontaire », texte de l'édition Bonnefon (Bossard, 1922) relu sur Wikisource.
// Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const SERVITUDE_VOLONTAIRE: StudyPath = {
  bookSlug: "discours-de-la-servitude-volontaire-etienne-de-la-boetie",
  title: "Discours de la servitude volontaire",
  author: "Étienne de La Boétie",
  year: 1576,
  exam: "Bac de français 2027",
  theme: "Défendre et entretenir la liberté",
  source: {
    label: "programme de français 2027 (Bulletin officiel)",
    url: "https://www.education.gouv.fr/bo/2025/Hebdo30/MENE2518792N",
  },
  metaTitle: "Discours de la servitude volontaire : résumé, quiz et analyse",
  metaDescription:
    "La Boétie au bac 2027 : planning de lecture, résumé par étape, quiz de 20 questions avec la page, citations à apprendre, questions d'oral et fiche à imprimer.",
  lead: "Le texte est court, mais la langue est du XVIe siècle. Lisez-le étape par étape : chaque partie du parcours vous donne l'idée principale avant les détails.",
  unit: { one: "Étape", many: "Étapes" },
  unitNames: [
    "Un seul contre des millions", "Cesser de servir", "La liberté est naturelle", "Les bêtes et les trois sortes de tyrans", "La force de la coutume",
    "Ceux qui se souviennent de la liberté", "Les jeux et les largesses", "Les titres, le mystère et la religion", "La chaîne des complices", "Le malheur des favoris",
  ],
  chapterPages: [2, 3, 5, 6, 7, 10, 11, 12, 14, 15],
  chapterEnds: [3, 5, 6, 7, 10, 11, 12, 14, 15, 18],
  lastPage: 18,
  parts: [
    {
      title: "L'énigme de l'obéissance",
      units: [1, 2],
      summary:
        "La Boétie part d'un étonnement : comment des millions d'hommes peuvent-ils obéir à un seul, qui n'a que la puissance qu'ils lui donnent ? Ce n'est pas de la lâcheté, c'est un vice sans nom. Il n'y a même pas besoin de combattre le tyran. Il suffit de ne plus le servir, et il tombe comme une statue sans socle.",
      points: [
        "Le tyran n'a que deux yeux et deux mains, comme tout le monde.",
        "Le peuple est complice de son propre malheur.",
        "Pour être libre, il faut d'abord le vouloir.",
      ],
    },
    {
      title: "La liberté, un droit naturel",
      units: [3, 4],
      summary:
        "La nature nous a tous faits semblables, pour que nous soyons frères. Personne n'est donc né pour servir. Les animaux le montrent : ils résistent quand on les prend. La Boétie distingue ensuite trois sortes de tyrans : élus, conquérants ou héritiers. Leur façon de régner est presque la même.",
      points: [
        "Les différences entre les hommes doivent servir à s'entraider.",
        "L'éléphant et le cheval donnent une leçon aux hommes.",
        "Même le tyran élu cherche à garder le pouvoir pour ses enfants.",
      ],
    },
    {
      title: "La coutume, première cause",
      units: [5, 6],
      summary:
        "Pourquoi les hommes oublient-ils la liberté ? Parce qu'ils naissent sous le joug et trouvent cela normal. L'habitude est plus forte que la nature. La Boétie le prouve par des exemples : les deux chiens de Lycurgue, les deux Spartiates, le jeune Caton. Quelques esprits cultivés gardent pourtant le goût de la liberté, mais ils restent isolés.",
      points: [
        "Dans le texte, le mot nourriture veut dire éducation.",
        "On ne regrette pas ce que l'on n'a jamais connu.",
        "Les livres aident à haïr la tyrannie.",
      ],
    },
    {
      title: "Les ruses des tyrans",
      units: [7, 8],
      summary:
        "Sous un tyran, les hommes perdent leur courage. Les tyrans le savent et endorment le peuple. Cyrus ouvre des tavernes et des jeux chez les Lydiens. Les Romains offrent des spectacles et des repas. D'autres prennent de beaux titres, se cachent pour paraître mystérieux ou se servent de la religion.",
      points: [
        "Le peuple remercie pour ce qu'on lui a d'abord pris.",
        "César a rendu la servitude douce, donc plus dangereuse.",
        "La Boétie reste prudent quand il parle des rois de France.",
      ],
    },
    {
      title: "Le secret de la domination",
      units: [9, 10],
      summary:
        "Ce ne sont pas les armes qui protègent le tyran, mais une chaîne de complices : quatre ou cinq favoris, puis six cents hommes, puis six mille, puis des millions. Chacun sert pour dominer plus petit que lui. Ces favoris sont pourtant les plus malheureux : ils doivent deviner les désirs du maître et finissent souvent tués par lui. Le tyran ne connaît pas l'amitié.",
      points: [
        "Le paysan est plus libre que le courtisan.",
        "L'amitié n'existe qu'entre gens de bien.",
        "Le Discours se termine par un appel à bien faire.",
      ],
    },
  ],
  quiz: [
    { question: "Quel personnage La Boétie cite-t-il en ouvrant le Discours ?", options: ["Ulysse", "Achille", "Énée"], answer: 0, proof: "ce disait *Ulysse* en Homère, parlant en public.", page: 2 },
    { question: "D'où vient la puissance du tyran ?", options: ["De Dieu", "De ceux qui lui obéissent", "De son armée"], answer: 1, proof: "qui n’a puissance que celle qu’*ils lui donnent*", page: 2 },
    { question: "Par quel mot La Boétie rabaisse-t-il le tyran ?", options: ["Un vieillard", "Un marchand", "Un hommeau"], answer: 2, proof: "mais d’un seul *hommeau*", page: 3 },
    { question: "Que faut-il faire pour que le tyran soit défait ?", options: ["Ne rien lui donner", "Lui faire la guerre", "Lui prendre ses biens"], answer: 0, proof: "il ne faut pas lui ôter rien, mais *ne lui donner rien*", page: 4 },
    { question: "À quoi La Boétie compare-t-il le tyran qui grandit quand on le nourrit ?", options: ["À un fleuve", "À un feu", "À un loup"], answer: 1, proof: "comme le *feu* d’une petite étincelle devient grand", page: 4 },
    { question: "Quelle image montre la chute du tyran ?", options: ["Un arbre coupé", "Un navire qui coule", "Un colosse sans base"], answer: 2, proof: "comme un *grand colosse* à qui on a dérobé sa base", page: 5 },
    { question: "Comment la nature a-t-elle fait les hommes ?", options: ["Tous à même moule", "Maîtres ou serviteurs", "Ennemis les uns des autres"], answer: 0, proof: "nous a tous faits de même forme, et, comme il semble, *à même moule*", page: 5 },
    { question: "Que crient les bêtes aux hommes ?", options: ["Vive le roi !", "Vive liberté !", "À l'aide !"], answer: 1, proof: "leur crient : *Vive liberté !*", page: 6 },
    { question: "Combien de sortes de tyrans La Boétie distingue-t-il ?", options: ["Deux", "Cinq", "Trois"], answer: 2, proof: "Il y a *trois sortes* de tyrans", page: 7 },
    { question: "Que prouve Lycurgue avec ses deux chiens ?", options: ["Que l'éducation fait les hommes", "Que les frères se ressemblent toujours", "Que la chasse est un art"], answer: 0, proof: "les hommes sont tels que *la nourriture les fait*", page: 8 },
    { question: "Que demande le jeune Caton à son maître ?", options: ["Un livre", "Un poignard", "Un cheval"], answer: 1, proof: "Que ne me donnez-vous *un poignard* ?", page: 9 },
    { question: "Quelle est la première raison de la servitude volontaire ?", options: ["La peur", "La pauvreté", "La coutume"], answer: 2, proof: "la première raison de la servitude volontaire, c’est *la coutume*", page: 10 },
    { question: "Qu'est-ce qui apprend aux hommes à haïr la tyrannie, selon le grand Turc ?", options: ["Les livres et le savoir", "Les voyages", "Les batailles"], answer: 0, proof: "que *les livres et la doctrine* donnent, plus que toute autre chose", page: 10 },
    { question: "Comment Cyrus s'assure-t-il de la ville de Sardis ?", options: ["Il y met une armée", "Il y ouvre des tavernes et des jeux", "Il la détruit"], answer: 1, proof: "il y établit des bordeaux, des *tavernes et jeux publics*", page: 11 },
    { question: "Que sont les théâtres et les jeux pour La Boétie ?", options: ["Des écoles de courage", "Des fêtes religieuses", "Des appâts de la servitude"], answer: 2, proof: "c’étaient aux peuples anciens *les appâts de la servitude*", page: 12 },
    { question: "Quel titre prenaient les empereurs romains pour rassurer le peuple ?", options: ["Tribun du peuple", "Roi des Romains", "Grand juge"], answer: 0, proof: "*tribun du peuple*, tant pour que ce que cet office était tenu pour saint et sacré", page: 13 },
    { question: "Qui maintient vraiment le tyran au pouvoir ?", options: ["Les archers", "Quatre ou cinq hommes", "Les paysans"], answer: 1, proof: "ce sont toujours *quatre ou cinq* qui maintiennent le tyran", page: 15 },
    { question: "Qui est plus libre que les favoris du tyran ?", options: ["Le soldat", "Le juge", "Le laboureur et l'artisan"], answer: 2, proof: "*Le laboureur et l’artisan*, pour tant qu’ils soient asservis, en sont quittes", page: 16 },
    { question: "Entre qui l'amitié est-elle possible ?", options: ["Entre gens de bien", "Entre gens riches", "Entre complices"], answer: 0, proof: "elle ne se met jamais qu’entre *gens de bien*", page: 17 },
    { question: "Que remarque le renard devant la tanière du lion ?", options: ["Que le lion dort", "Qu'aucune bête n'en revient", "Que l'entrée est gardée"], answer: 1, proof: "mais qui *reviennent en arrière* je n’en vois pas une.", page: 18 },
  ],
  quotes: [
    { start: "qui n’a puissance", end: "que celle qu’ils lui donnent ;", theme: "Pouvoir", use: "La thèse du Discours en une phrase : le tyran est fort parce qu'on lui obéit.", page: 2 },
    { start: "c’est le peuple qui s’asservit,", end: "qui se coupe la gorge,", theme: "Servitude", use: "Pour montrer que le peuple est responsable, avec une image violente.", page: 4 },
    { start: "Soyez résolus de ne servir plus,", end: "et vous voilà libres.", theme: "Liberté", use: "L'appel le plus célèbre : vouloir suffit.", page: 5 },
    { start: "nous ne soyons naturellement libres,", end: "puisque nous sommes tous compagnons,", theme: "Nature", use: "Pour lier liberté, égalité et fraternité.", page: 6 },
    { start: "il a non pas perdu sa liberté,", end: "mais gagné sa servitude.", theme: "Servitude", use: "Une antithèse pour l'oubli de la liberté.", page: 7 },
    { start: "la première raison de la servitude volontaire,", end: "c’est la coutume", theme: "Habitude", use: "Pour la première cause : on s'habitue à obéir.", page: 10 },
    { start: "les appâts de la servitude, le prix de leur liberté,", end: "les outils de la tyrannie.", theme: "Divertissement", use: "Un rythme à trois temps contre les jeux offerts au peuple.", page: 12 },
    { start: "ce sont toujours quatre ou cinq", end: "qui maintiennent le tyran,", theme: "Complices", use: "Pour expliquer la pyramide du pouvoir.", page: 15 },
    { start: "il ne faut pas seulement qu’ils fassent ce qu’il dit,", end: "mais qu’ils pensent ce qu’il veut,", theme: "Courtisans", use: "Pour la perte de soi chez les favoris.", page: 16 },
    { start: "ils ne sont pas amis,", end: "mais ils sont complices.", theme: "Amitié", use: "Pour opposer l'amitié vraie et l'intérêt.", page: 17 },
  ],
  oral: [
    {
      question: "Pourquoi le titre est-il surprenant ?",
      hints: [
        { label: "Une contradiction", text: "On subit la servitude, on ne la choisit pas. Pourtant, le peuple consent à son mal.", page: 4 },
        { label: "Une solution simple", text: "Il suffit de ne plus vouloir servir.", page: 5 },
        { label: "Une explication", text: "Ceux qui naissent sous le joug servent sans regret.", page: 7 },
      ],
    },
    {
      question: "Comment La Boétie cherche-t-il à convaincre son lecteur ?",
      hints: [
        { label: "Les questions", text: "Il interroge le peuple : d'où le tyran a-t-il tant d'yeux et de mains ?", page: 5 },
        { label: "Les exemples", text: "Il raconte des histoires de l'Antiquité, comme celle des deux chiens.", page: 8 },
        { label: "Les images", text: "Le feu sans bois et la branche sèche rendent l'idée visible.", page: 4 },
      ],
    },
    {
      question: "Comment peut-on entretenir la liberté ?",
      hints: [
        { label: "Par l'éducation", text: "Les Vénitiens apprennent la liberté dès le berceau.", page: 8 },
        { label: "Par le savoir", text: "Les livres donnent le sens de se reconnaître.", page: 10 },
        { label: "Par l'amitié", text: "Elle repose sur l'estime et non sur l'intérêt.", page: 17 },
      ],
    },
    {
      question: "Pourquoi les favoris du tyran sont-ils à plaindre ?",
      hints: [
        { label: "Ils ne s'appartiennent plus", text: "Ils doivent deviner les pensées du maître.", page: 16 },
        { label: "Ils sont en danger", text: "Sénèque et d'autres ont été tués par celui qu'ils servaient.", page: 17 },
        { label: "Ils sont haïs", text: "Le peuple accuse les favoris plutôt que le tyran.", page: 18 },
      ],
    },
  ],
  sheet: {
    story:
      "La Boétie se demande pourquoi des millions d'hommes obéissent à un seul. Il montre que la liberté est naturelle et qu'il suffit de ne plus servir pour être libre. Il donne trois explications : l'habitude, les ruses qui endorment le peuple et la chaîne des complices. Il finit par opposer l'amitié à la tyrannie.",
    people: [
      { name: "La Boétie", text: "l'auteur, qui parle à la première personne" },
      { name: "Le peuple", text: "interpellé, plaint et critiqué à la fois" },
      { name: "Le tyran", text: "un homme ordinaire, fort de l'obéissance des autres" },
      { name: "Les favoris", text: "quatre ou cinq complices, maîtres et esclaves" },
      { name: "Longa", text: "l'homme à qui le texte s'adresse par moments" },
      { name: "Caton et les Spartiates", text: "modèles antiques de l'amour de la liberté" },
    ],
    themes: [
      { name: "La liberté", text: "naturelle, mais fragile si on ne l'entretient pas" },
      { name: "L'habitude", text: "elle fait oublier que l'on a été libre" },
      { name: "La manipulation", text: "jeux, titres et religion endorment le peuple" },
      { name: "L'amitié", text: "le contraire de la tyrannie" },
    ],
    quotes: [0, 2, 5, 7, 9],
    passages: [
      { name: "L'étonnement du début", page: 2 },
      { name: "L'appel aux peuples", page: 4 },
      { name: "Les deux chiens de Lycurgue", page: 8 },
      { name: "Le secret de la domination", page: 14 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "La Boétie naît en 1530 et meurt en 1563. Il écrit ce texte très jeune. Son ami Montaigne le rappelle dans les Essais. Le Discours circule d'abord en manuscrit, puis il est imprimé après sa mort, dans les années 1570, pendant les guerres de Religion.",
          "Des protestants s'en servent alors contre le roi, et le texte reçoit un autre nom : le Contr'un. La Boétie, lui, ne donne pas de programme politique. Il est humaniste : il lit les auteurs grecs et latins et y cherche des exemples.",
        ],
      },
      {
        title: "Construction",
        paragraphs: [
          "Le Discours avance comme une enquête. L'auteur pose une énigme, montre que la liberté est naturelle, puis cherche les causes de la servitude : la coutume, les ruses des tyrans, et enfin la chaîne des complices.",
          "Il fait parfois des détours et le dit lui-même : il avoue s'être presque perdu. Ces pauses donnent au texte le ton d'une conversation avec un ami, Longa, à qui il s'adresse.",
        ],
      },
      {
        title: "Art de convaincre",
        paragraphs: [
          "La Boétie parle fort : il interroge, s'exclame, accuse. Dans l'appel aux peuples, il répète vous pour que chacun se sente visé. Les antithèses opposent toujours servir et être libre.",
          "Il touche aussi l'imagination. Le colosse, le feu, le joug, la chaîne de Jupiter : ces images expliquent une idée abstraite. Les animaux deviennent même des professeurs pour les hommes.",
        ],
      },
    ],
    passages: [
      { title: "L'étonnement", quote: "non pas contraints par une plus grande force, mais aucunement (ce semble) enchantés et charmés par le nom seul d’un", comment: "La force n'explique rien. Les mots enchantés et charmés parlent de magie : le peuple est comme ensorcelé par un simple nom.", page: 2 },
      { title: "L'appel aux peuples", quote: "Comment a-t-il aucun pouvoir sur vous, que par vous ?", comment: "La question contient sa réponse. Sur vous et par vous se répondent : le même peuple est victime et cause de son malheur.", page: 5 },
      { title: "Le peuple et le blé", quote: "et lors c’était pitié d’ouïr crier : Vive le roi !", comment: "Le peuple remercie pour un peu de blé et de vin. L'auteur mêle pitié et moquerie : on rend au peuple une petite partie de ce qu'on lui a volé.", page: 12 },
      { title: "La chaîne des complices", quote: "Ces six ont six cents qui profitent sous eux", comment: "Les nombres grandissent : six, six cents, six mille, des millions. La phrase imite la pyramide. Chacun est à la fois écrasé et complice.", page: 15 },
    ],
    questions: [
      { question: "Le Discours est-il un appel à la révolte ?", plan: ["Le ton est celui d'un appel : soyez résolus de ne plus servir.", "Mais l'auteur ne demande ni violence ni combat.", "Il appelle surtout à ouvrir les yeux et à changer sa volonté."] },
      { question: "Le peuple est-il coupable ou victime ?", plan: ["Il est coupable : il donne au tyran sa force.", "Il est victime : l'habitude et les ruses l'ont endormi.", "La Boétie le secoue pour qu'il redevienne libre."] },
      { question: "En quoi ce texte sert-il à entretenir la liberté ?", plan: ["Il rappelle que la liberté est un droit naturel.", "Il apprend à reconnaître les pièges du pouvoir.", "Il fait lui-même ce qu'il conseille : réfléchir par les livres et les exemples."] },
    ],
  },
  checked: "2027-01-01",
};
