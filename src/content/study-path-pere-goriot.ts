// Balzac, « Le Père Goriot » (1835). Les pages sont celles du PDF du site (162 pages).
import type { StudyPath } from "./study-paths";

export const PERE_GORIOT: StudyPath = {
  bookSlug: "le-pere-goriot",
  title: "Le Père Goriot",
  author: "Honoré de Balzac",
  year: 1835,
  exam: "Lycée marocain, deuxième année du bac",
  theme: "Le roman réaliste",
  source: {
    label: "œuvres au programme du lycée marocain",
    url: "https://www.profziani.com/les-textes-des-oeuvres-au-programme-du-lycee.html",
  },
  metaTitle: "Le Père Goriot de Balzac : résumé, quiz et analyse",
  metaDescription:
    "Le Père Goriot partie par partie : résumé, quiz de 20 questions avec la page, citations, analyse, sujets avec plan et fiche à imprimer.",
  lead: "Lisez le roman de Balzac, suivez Rastignac de la pension Vauquer au Père-Lachaise, et comprenez ce que le roman dit de l'argent, de l'ambition et de la paternité. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Partie", many: "Parties" },
  unitNames: ["Une pension bourgeoise", "L'entrée dans le monde", "Trompe-la-mort", "La mort du père"],
  chapterPages: [3, 53, 93, 128],
  lastPage: 162,
  parts: [
    {
      title: "La pension Vauquer",
      from: 1,
      to: 1,
      summary:
        "En 1819, à Paris, la pension Vauquer réunit des locataires que tout oppose : le père Goriot, ancien fabricant de vermicelles qui s'appauvrit, Vautrin, homme mystérieux, et Eugène de Rastignac, étudiant venu de province. Rastignac découvre le grand monde chez la comtesse de Restaud et chez sa cousine, madame de Beauséant, et apprend que Goriot s'est ruiné pour ses deux filles.",
      points: [
        "La description de la pension annonce la misère des habitants.",
        "Goriot est moqué par les pensionnaires qui ne le comprennent pas.",
        "Rastignac veut réussir et découvre les règles du monde.",
      ],
    },
    {
      title: "L'entrée dans le monde",
      from: 2,
      to: 2,
      summary:
        "Rastignac reçoit l'argent que sa mère et ses sœurs ont réuni. Vautrin lui montre qu'une carrière honnête est longue et propose de le faire épouser Victorine Taillefer, qui héritera si son frère disparaît. Eugène refuse, hésite, et fait la connaissance de Delphine de Nucingen, la seconde fille de Goriot, dont il tombe amoureux.",
      points: [
        "La lettre de la mère rappelle la vertu et le sacrifice de la famille.",
        "Vautrin propose un raccourci fondé sur un crime.",
        "Goriot devient le confident d'Eugène.",
      ],
    },
    {
      title: "Trompe-la-Mort",
      from: 3,
      to: 3,
      summary:
        "La police soupçonne Vautrin d'être Jacques Collin, forçat évadé surnommé Trompe-la-Mort. Mademoiselle Michonneau accepte de le livrer contre de l'argent. Le frère de Victorine est tué en duel, puis Vautrin est arrêté à la pension. Pendant ce temps, Goriot prépare un appartement pour Delphine et Eugène.",
      points: [
        "Le masque de Vautrin tombe au cours d'une scène spectaculaire.",
        "La trahison de Michonneau indigne les pensionnaires.",
        "Goriot connaît un moment de grand bonheur.",
      ],
    },
    {
      title: "La mort du père",
      from: 4,
      to: 4,
      summary:
        "Les soucis d'argent de ses filles accablent Goriot, qui tombe gravement malade. Delphine va au bal, Rastignac et Bianchon veillent le vieillard. Il meurt en réclamant ses filles. Elles ne viennent pas à l'enterrement, qu'Eugène paie comme il peut. Du haut du Père-Lachaise, il lance son défi à Paris.",
      points: [
        "Le père comprend trop tard qu'on l'aimait pour son argent.",
        "Les étudiants font ce que les filles ne font pas.",
        "La fin ouvre la carrière de Rastignac.",
      ],
    },
  ],
  quiz: [
    { question: "En quelle année le drame commence-t-il ?", options: ["En 1819", "En 1830", "En 1789"], answer: 0, page: 3,
      proof: `en *1819*, époque à laquelle ce drame commence` },
    { question: "Qui tient la pension ?", options: ["Madame Couture", "Madame Vauquer", "Mademoiselle Michonneau"], answer: 1, page: 3,
      proof: `*Madame Vauquer*, née de Conflans, est une vieille femme` },
    { question: "Quel était le métier de Goriot ?", options: ["Banquier", "Tailleur", "Fabricant de vermicelles"], answer: 2, page: 6,
      proof: `un ancien *fabricant de vermicelles*` },
    { question: "Combien de filles Goriot a-t-il ?", options: ["Deux", "Trois", "Quatre"], answer: 0, page: 16,
      proof: `*Je n’en ai que deux*, répliqua le pensionnaire` },
    { question: "Que Vautrin a-t-il vu Goriot vendre chez un orfèvre ?", options: ["Une bague", "Un ustensile en vermeil", "Une montre"], answer: 1, page: 23,
      proof: `un ustensile de ménage *en vermeil*` },
    { question: "Qu'arrive-t-il quand Eugène prononce le nom du père Goriot chez madame de Restaud ?", options: ["On le félicite", "On l'invite à dîner", "L'effet est désastreux"], answer: 2, page: 36,
      proof: `Eugène avait donné *un coup de baguette magique*, mais dont l’effet était inverse` },
    { question: "Comment Eugène trouve-t-il la chambre de Goriot ?", options: ["Misérable", "Luxueuse", "Simple mais confortable"], answer: 0, page: 74,
      proof: `ce mobilier *misérable*` },
    { question: "Que dit Goriot de sa vie ?", options: ["Elle est dans le commerce", "Elle est dans ses deux filles", "Elle est finie"], answer: 1, page: 74,
      proof: `Ma vie, à moi, est *dans mes deux filles*.` },
    { question: "Sur quelle question, tirée de Rousseau, Eugène interroge-t-il Bianchon ?", options: ["L'éducation d'Émile", "Le contrat social", "Le vieux mandarin"], answer: 2, page: 77,
      proof: `en tuant à la Chine par sa seule volonté *un vieux mandarin*` },
    { question: "Que répond Eugène quand Vautrin croit l'avoir gagné à son projet ?", options: ["Qu'il n'est pas son complice", "Qu'il accepte", "Qu'il va le dénoncer"], answer: 0, page: 92,
      proof: `Mais *je ne suis pas votre complice*, dit Eugène.` },
    { question: "Quel est le surnom de Jacques Collin ?", options: ["Le Sphinx", "Trompe-la-Mort", "Le Mandarin"], answer: 1, page: 113,
      proof: `Jacques Collin, dit *Trompe-la-Mort*` },
    { question: "Qui livre Vautrin à la police ?", options: ["Poiret seul", "Madame Vauquer", "Mademoiselle Michonneau"], answer: 2, page: 106,
      proof: `décida mademoiselle *Michonneau à livrer le forçat*` },
    { question: "Lors de l'arrestation, qu'est-ce qu'un coup sur la tête de Vautrin fait sauter ?", options: ["Sa perruque", "Son chapeau", "Ses lunettes"], answer: 0, page: 113,
      proof: `qu’il fit sauter *la perruque*` },
    { question: "À quoi Balzac compare-t-il Goriot quand sa fille lui fait mal ?", options: ["À un vieux soldat", "Au Christ de la paternité", "À un roi déchu"], answer: 1, page: 122,
      proof: `la physionomie de ce *Christ de la paternité*` },
    { question: "Où Delphine veut-elle aller alors que son père est très malade ?", options: ["À la campagne", "Chez sa sœur", "Au bal"], answer: 2, page: 143,
      proof: `capable de marcher sur le corps de son père *pour aller au bal*` },
    { question: "Qui est Bianchon ?", options: ["Un étudiant en médecine", "Un notaire", "Le domestique de la pension"], answer: 0, page: 77,
      proof: `lui dit *l’étudiant en médecine* en lui prenant le bras` },
    { question: "Selon Goriot mourant, pourquoi le soignait-on chez ses filles ?", options: ["Par affection", "Pour son argent", "Par devoir religieux"], answer: 1, page: 151,
      proof: `mais *c’était pour mon argent*.` },
    { question: "Qui se trouve derrière le corps à l'église ?", options: ["Les deux filles", "Les gendres", "Rastignac et Christophe"], answer: 2, page: 161,
      proof: `*Rastignac et Christophe accompagnèrent seuls*` },
    { question: "Où Goriot est-il enterré ?", options: ["Au Père-Lachaise", "À Montmartre", "Dans son village"], answer: 0, page: 161,
      proof: `suivirent le convoi jusqu’au *Père-Lachaise*.` },
    { question: "Que fait Rastignac après avoir lancé son défi à Paris ?", options: ["Il rentre en province", "Il va dîner chez madame de Nucingen", "Il retourne à la pension"], answer: 1, page: 162,
      proof: `Rastignac alla dîner chez *madame de Nucingen*.` },
  ],
  quotes: [
    { start: "All is true, il est si véritable,", end: "que chacun peut en reconnaître les éléments chez soi", theme: "Réalisme", use: "Pour la promesse de vérité du narrateur.", page: 3 },
    { start: "toute sa personne explique la pension,", end: "comme la pension implique la personne.", theme: "Réalisme", use: "Pour le lien entre le décor et le personnage.", page: 6 },
    { start: "Le démon du luxe le mordit au cœur,", end: "la fièvre du gain le prit", theme: "Ambition", use: "Pour la naissance de l'ambition de Rastignac.", page: 39 },
    { start: "Il n’y a pas de principes, il n’y a que des événements ;", end: "il n’y a pas de lois, il n’y a que des circonstances", theme: "Morale", use: "Pour la philosophie de Vautrin.", page: 64 },
    { start: "La vertu, mon cher étudiant, ne se scinde pas :", end: "elle est ou n’est pas.", theme: "Morale", use: "Pour le choix imposé à Eugène.", page: 64 },
    { start: "je n’ai point froid si elles ont chaud,", end: "je ne m’ennuie jamais si elles rient.", theme: "Paternité", use: "Pour l'amour sans limite de Goriot.", page: 74 },
    { start: "quand j’ai été père,", end: "j’ai compris Dieu.", theme: "Paternité", use: "Pour la paternité comme religion.", page: 75 },
    { start: "J’avais trop d’amour pour elles", end: "pour qu’elles en eussent pour moi.", theme: "Ingratitude", use: "Pour la lucidité du père mourant.", page: 151 },
    { start: "C’était la mort des pauvres,", end: "qui n’a ni faste, ni suivants, ni amis, ni parents.", theme: "Misère", use: "Pour la solitude de l'enterrement.", page: 161 },
    { start: "À nous deux maintenant !", end: "Et pour premier acte du défi qu’il portait à la Société", theme: "Ambition", use: "Pour la dernière page du roman.", page: 162 },
  ],
  oral: [
    {
      question: "Goriot est-il un père admirable ?",
      hints: [
        { label: "Le don.", text: "Il vit dans la misère pour que ses filles brillent.", page: 74 },
        { label: "L'excès.", text: "Il aime ses filles plus que tout, même plus que la raison.", page: 75 },
        { label: "L'aveu.", text: "Il reconnaît qu'il a trop aimé.", page: 151 },
      ],
    },
    {
      question: "Qui forme le plus Rastignac ?",
      hints: [
        { label: "Sa famille.", text: "La lettre de sa mère recommande la patience.", page: 53 },
        { label: "Vautrin.", text: "Il lui enseigne que tout s'achète.", page: 60 },
        { label: "Goriot.", text: "Sa mort est la dernière leçon.", page: 161 },
      ],
    },
    {
      question: "Vautrin est-il seulement un criminel ?",
      hints: [
        { label: "Le tentateur.", text: "Il propose un mariage payé par un meurtre.", page: 64 },
        { label: "La force.", text: "Sa maîtrise de lui étonne à l'arrestation.", page: 113 },
        { label: "La comparaison.", text: "Eugène le trouve plus grand que le monde poli.", page: 143 },
      ],
    },
    {
      question: "Quel portrait le roman fait-il de la société parisienne ?",
      hints: [
        { label: "La pension.", text: "La misère et la petitesse.", page: 6 },
        { label: "Les salons.", text: "Un luxe qui demande toujours de l'argent.", page: 39 },
        { label: "L'indifférence.", text: "Les pensionnaires oublient vite le mort.", page: 160 },
      ],
    },
  ],
  sheet: {
    story:
      "À la pension Vauquer, l'étudiant Rastignac observe le vieux Goriot qui se ruine pour ses filles mariées dans le grand monde. Vautrin lui propose de réussir par un crime, puis est arrêté. Goriot meurt abandonné. Après l'avoir enterré, Rastignac part à la conquête de Paris.",
    people: [
      { name: "Goriot", text: "ancien vermicellier, père passionné" },
      { name: "Rastignac", text: "étudiant ambitieux" },
      { name: "Vautrin", text: "Jacques Collin, forçat évadé" },
      { name: "Anastasie et Delphine", text: "les filles : comtesse de Restaud et baronne de Nucingen" },
      { name: "Bianchon", text: "étudiant en médecine, ami loyal" },
    ],
    themes: [
      { name: "L'argent", text: "il décide des liens et des destins" },
      { name: "La paternité", text: "un amour absolu et mal payé" },
      { name: "L'ambition", text: "l'apprentissage de Rastignac" },
      { name: "La société", text: "de la pension aux salons" },
    ],
    quotes: [3, 5, 7, 8, 9],
    passages: [
      { name: "La pension Vauquer", page: 3 },
      { name: "Le discours de Vautrin", page: 60 },
      { name: "La mort et l'enterrement", page: 161 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Balzac publie « Le Père Goriot » en 1835. L'action se passe en 1819, sous la Restauration, quand l'argent et le nom ouvrent les portes.",
          "Le roman fait partie de « La Comédie humaine » : Balzac y fait revenir des personnages d'un livre à l'autre, à commencer par Rastignac.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Après une longue exposition à la pension, trois intrigues se croisent : la ruine de Goriot, l'ascension de Rastignac et le secret de Vautrin.",
          "Les deux crises, l'arrestation puis l'agonie, débarrassent Rastignac de ses deux maîtres et le laissent seul devant Paris.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Balzac décrit longuement les lieux et les corps : le décor explique les caractères. Le narrateur commente et généralise.",
          "Les grands discours, celui de Vautrin et l'agonie de Goriot, ont la force de scènes de théâtre. Le parler des personnages change avec leur milieu.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "C'est un roman d'apprentissage : Rastignac perd ses illusions sans renoncer à réussir. La fin ne dit pas s'il est devenu meilleur ou pire.",
          "Goriot et le roi Lear, de Shakespeare, sont souvent rapprochés : deux pères qui ont tout donné à leurs filles et meurent abandonnés.",
        ],
      },
    ],
    passages: [
      { title: "La pension", quote: "les murailles y sentent la prison.", comment: "Dès l'ouverture, le quartier est présenté comme un lieu d'enfermement.", page: 3 },
      { title: "La tentation", quote: "comment réussirez-vous, si vous n’escomptez pas votre amour ?", comment: "Le vocabulaire de la banque appliqué à l'amour résume la leçon de Vautrin.", page: 64 },
      { title: "La chute du masque", quote: "Chacun comprit tout Vautrin, son passé, son présent, son avenir", comment: "La perruque enlevée révèle d'un coup le personnage entier.", page: 113 },
      { title: "Le choix d'Eugène", quote: "Il voyait le monde comme un océan de boue", comment: "L'image montre qu'il juge la société mais s'y enfonce aussi.", page: 143 },
      { title: "La dernière larme", quote: "il regarda la tombe et y ensevelit sa dernière larme de jeune homme", comment: "L'enterrement de Goriot est aussi celui de la jeunesse de Rastignac.", page: 161 },
    ],
    questions: [
      { question: "En quoi Le Père Goriot est-il un roman d'apprentissage ?", plan: ["Un jeune provincial ignorant des règles.", "Des maîtres : la mère, madame de Beauséant, Vautrin, Goriot.", "La décision finale."] },
      { question: "L'argent détruit-il tous les sentiments dans le roman ?", plan: ["Les filles et leur père.", "Le marché proposé par Vautrin.", "Les gestes désintéressés : la famille d'Eugène, Bianchon, Christophe."] },
      { question: "Comment les lieux expliquent-ils les personnages ?", plan: ["La pension Vauquer.", "La chambre de Goriot.", "Les salons et le Père-Lachaise."] },
    ],
  },
  checked: "2026-12-31",
};
