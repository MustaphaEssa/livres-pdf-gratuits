import type { StudyPath } from "./study-paths";

export const CANDIDE: StudyPath = {
  bookSlug: "candide-ou-l-optimisme-voltaire",
  title: "Candide ou l'optimisme",
  author: "Voltaire",
  year: 1759,
  exam: "2e année du baccalauréat (Maroc), A-level French (Royaume-Uni, AQA)",
  theme: "un conte philosophique contre l'optimisme",
  source: {
    label: "Œuvres au choix de l'A-level French, AQA",
    url: "https://www.aqa.org.uk/subjects/french/a-level/french-7652/specification/subject-content/works",
  },
  metaTitle: "Candide de Voltaire : résumé, quiz et citations",
  metaDescription:
    "Préparez Candide de Voltaire : planning de lecture réglé sur votre examen, résumé par partie, quiz de 20 questions avec la page du livre, citations vérifiées, analyse et fiche à imprimer.",
  lead: "Lisez les trente chapitres à votre rythme, vérifiez que vous avez compris, puis entraînez-vous. Chaque réponse renvoie à la page du livre. Les notes signées B., placées entre les paragraphes, sont de l'éditeur Beuchot et non de Voltaire.",
  chapterPages: [5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 18, 20, 21, 23, 24, 26, 28, 30, 33, 34, 35, 41, 42, 45, 47, 49, 51, 53, 53],
  lastPage: 55,
  parts: [
    {
      title: "Chassé du château, jeté dans la guerre",
      from: 1,
      to: 4,
      summary:
        "Candide vit heureux dans un château de Vestphalie, où Pangloss lui enseigne que tout est au mieux. Il embrasse Cunégonde : le baron le chasse. Enrôlé de force chez les Bulgares, il subit les coups, voit une bataille, puis s'enfuit en Hollande. Jacques, un anabaptiste, le recueille. Il retrouve Pangloss malade, qui lui annonce la mort de Cunégonde.",
      points: [
        "Le château est présenté comme un paradis, mais par les yeux d'un naïf.",
        "La guerre est décrite comme un beau spectacle : c'est de l'ironie.",
        "Le seul homme vraiment bon, Jacques, n'a pas de grande théorie.",
      ],
    },
    {
      title: "De Lisbonne à Cadix",
      from: 5,
      to: 10,
      summary:
        "Le bateau coule devant Lisbonne et Jacques se noie. La terre tremble. Pour empêcher un nouveau séisme, on organise un auto-da-fé : Pangloss est pendu et Candide fouetté. Une vieille femme le soigne et le conduit à Cunégonde, qui est vivante. Candide tue les deux hommes qui se la partageaient, don Issachar et l'inquisiteur. Tous trois s'enfuient et embarquent pour l'Amérique.",
      points: [
        "Le séisme de Lisbonne a vraiment eu lieu, en 1755.",
        "Pangloss explique tout, même la noyade de son bienfaiteur.",
        "Candide le doux devient meurtrier malgré lui.",
      ],
    },
    {
      title: "Vers l'Amérique",
      from: 11,
      to: 16,
      summary:
        "Sur le bateau, la vieille raconte sa vie : fille d'un pape, elle a tout perdu. À Buenos-Ayres, le gouverneur veut épouser Cunégonde et Candide doit fuir avec son valet Cacambo. Chez les jésuites du Paraguay, il retrouve le frère de Cunégonde, qui refuse le mariage ; Candide le frappe de son épée. Les Oreillons manquent de manger les deux voyageurs.",
      points: [
        "Chaque personnage a son récit de malheurs : le mal est partout.",
        "Le frère de Cunégonde reste prisonnier de ses titres de noblesse.",
        "Cacambo sait se sortir des dangers : il est le contraire de Pangloss.",
      ],
    },
    {
      title: "L'Eldorado, puis l'esclave de Surinam",
      from: 17,
      to: 20,
      summary:
        "Candide et Cacambo arrivent dans l'Eldorado, pays sans prison, sans procès et sans prêtres, où l'or ne vaut rien. Ils repartent pourtant, chargés de richesses. Près de Surinam, ils rencontrent un esclave mutilé : Candide pleure et renonce à l'optimisme. Un marchand le vole. Il part pour l'Europe avec Martin, un savant qui voit le mal partout.",
      points: [
        "L'Eldorado est un monde idéal qui sert à critiquer l'Europe.",
        "Candide le quitte par amour et par vanité.",
        "Martin est l'opposé de Pangloss : avec lui commence un vrai débat.",
      ],
    },
    {
      title: "Retour en Europe",
      from: 21,
      to: 26,
      summary:
        "À Paris, Candide est trompé et volé. Près des côtes d'Angleterre, il voit fusiller un amiral. À Venise, il retrouve Paquette, malheureuse, rend visite au riche Pococurante, que tout ennuie, et soupe avec six rois qui ont perdu leur trône.",
      points: [
        "Ni l'argent, ni la culture, ni le pouvoir ne rendent heureux.",
        "Voltaire se moque de la société parisienne qu'il connaît bien.",
        "Candide juge de plus en plus par lui-même.",
      ],
    },
    {
      title: "Le jardin",
      from: 27,
      to: 30,
      summary:
        "En route vers Constantinople, Candide retrouve parmi les galériens Pangloss et le frère de Cunégonde, qui ne sont pas morts. Il rachète Cunégonde, devenue laide, et l'épouse. Dans leur petite ferme, tous s'ennuient. Un vieux Turc leur apprend que le travail éloigne les malheurs. Chacun se met à l'ouvrage.",
      points: [
        "Le mariage tant désiré arrive quand Candide n'en a plus envie.",
        "Le derviche refuse de discuter du mal ; le Turc donne un exemple simple.",
        "Candide a le dernier mot : l'élève ne suit plus son maître.",
      ],
    },
  ],
  quiz: [
    { question: "Qu'est-ce que Pangloss enseigne ?", options: ["Que tout est fait pour la meilleure fin", "Que le mal domine le monde", "Qu'il faut se méfier des livres"], answer: 0, page: 5, proof: "tout est nécessairement *pour la meilleure fin*" },
    { question: "Pourquoi Candide est-il chassé du château ?", options: ["Il a volé le baron", "Le baron l'a surpris avec Cunégonde", "Il a contredit Pangloss"], answer: 1, page: 6, proof: "voyant cette cause et cet effet, *chassa Candide du château* à grands coups de pied dans le derrière" },
    { question: "Que fait Candide pendant la bataille ?", options: ["Il devient un héros", "Il soigne les blessés", "Il se cache"], answer: 2, page: 7, proof: "Candide, qui tremblait comme un philosophe, *se cacha* du mieux qu’il put pendant cette boucherie héroïque." },
    { question: "Qui recueille Candide en Hollande ?", options: ["L'anabaptiste Jacques", "Un orateur d'église", "Martin"], answer: 0, page: 8, proof: "*un bon anabaptiste, nommé Jacques*, vit la manière cruelle" },
    { question: "Comment meurt Jacques ?", options: ["De maladie", "Noyé devant Lisbonne", "Dans l'auto-da-fé"], answer: 1, page: 10, proof: "la rade de Lisbonne avait été formée exprès *pour que cet anabaptiste s’y noyât*" },
    { question: "À quoi doit servir l'auto-da-fé ?", options: ["À fêter une victoire", "À accueillir le roi", "À empêcher les tremblements de terre"], answer: 2, page: 11, proof: "Comment on fit un bel auto-da-fé *pour empêcher les tremblements de terre*" },
    { question: "Qu'arrive-t-il à Pangloss pendant la cérémonie ?", options: ["Il est pendu", "Il est brûlé", "Il s'enfuit"], answer: 0, page: 12, proof: "et *Pangloss fut pendu*, quoique ce ne soit pas la coutume" },
    { question: "Qui est le père de la vieille, d'après son récit ?", options: ["Un baron allemand", "Un pape", "Un corsaire"], answer: 1, page: 16, proof: "Je suis *la fille du pape Urbain X*" },
    { question: "Pourquoi la vieille ne s'est-elle pas tuée ?", options: ["Par peur de l'enfer", "Elle attendait Candide", "Elle aimait encore la vie"], answer: 2, page: 20, proof: "je voulus cent fois me tuer, mais *j’aimais encore la vie*" },
    { question: "Pourquoi le frère de Cunégonde refuse-t-il le mariage ?", options: ["À cause de la noblesse de sa sœur", "Parce que Candide est pauvre en or", "Parce qu'elle est morte"], answer: 0, page: 24, proof: "vous auriez l’impudence d’épouser ma soeur qui a *soixante et douze quartiers*!" },
    { question: "Pour qui les Oreillons prennent-ils Candide ?", options: ["Un roi", "Un jésuite", "Un marchand"], answer: 1, page: 25, proof: "*C’est un jésuite*, c’est un jésuite! nous serons vengés" },
    { question: "Que demandent à Dieu les habitants de l'Eldorado ?", options: ["De l'or", "La paix", "Rien"], answer: 2, page: 29, proof: "*nous n’avons rien à lui demander*, il nous a donné tout ce qu’il nous faut" },
    { question: "Qu'est-ce qui plaît le plus à Candide dans la ville de l'Eldorado ?", options: ["Le palais des sciences", "La prison", "Le marché"], answer: 0, page: 29, proof: "qui lui fit le plus de plaisir, ce fut *le palais des sciences*" },
    { question: "Pourquoi l'esclave de Surinam a-t-il perdu une jambe ?", options: ["Un accident de bateau", "C'est la punition de ceux qui s'enfuient", "Une blessure de guerre"], answer: 1, page: 31, proof: "*quand nous voulons nous enfuir, on nous coupe la jambe*" },
    { question: "Quelle est la philosophie de Martin ?", options: ["L'optimisme", "Il n'en a pas", "Il est manichéen"], answer: 2, page: 33, proof: "la vérité du fait est que *je suis manichéen*" },
    { question: "Pour Martin, à quelle fin le monde a-t-il été formé ?", options: ["Pour nous faire enrager", "Pour notre bonheur", "Pour nous instruire"], answer: 0, page: 35, proof: "*Pour nous faire enrager*, répondit Martin." },
    { question: "Pourquoi tue-t-on un amiral en Angleterre, selon le conte ?", options: ["Il a trahi le roi", "Pour encourager les autres", "Il a volé un bateau"], answer: 1, page: 42, proof: "tuer de temps en temps un amiral *pour encourager les autres*" },
    { question: "Que dit Martin de Pococurante ?", options: ["Qu'il est le plus sage", "Qu'il est avare", "Qu'il est dégoûté de tout ce qu'il possède"], answer: 2, page: 47, proof: "qu’il est *dégoûté de tout ce qu’il possède*?" },
    { question: "Que fait Cunégonde quand Cacambo donne de ses nouvelles ?", options: ["Elle lave la vaisselle, esclave d'un prince", "Elle est reine", "Elle vit dans un couvent"], answer: 0, page: 50, proof: "*Cunégonde lave les écuelles* sur le bord de la Propontide" },
    { question: "D'après le vieux Turc, quels maux le travail éloigne-t-il ?", options: ["La guerre, la peste et la faim", "L'ennui, le vice et le besoin", "La colère, l'envie et la peur"], answer: 1, page: 55, proof: "le travail éloigne de nous trois grands maux, *l’ennui, le vice, et le besoin*" },
  ],
  quotes: [
    { start: "ceux qui ont avancé que tout est bien ont dit une sottise;", end: "il fallait dire que tout est au mieux", page: 5, theme: "L'optimisme", use: "Pour présenter la leçon de Pangloss et son ridicule." },
    { start: "Candide, qui tremblait comme un philosophe, se cacha du mieux qu’il put", end: "pendant cette boucherie héroïque.", page: 7, theme: "La guerre", use: "Pour l'ironie : deux mots qui se contredisent jugent la guerre." },
    { start: "Si c’est ici le meilleur des mondes possibles,", end: "que sont donc les autres?", page: 12, theme: "L'optimisme", use: "Pour le premier doute de Candide." },
    { start: "je voulus cent fois me tuer,", end: "mais j’aimais encore la vie", page: 20, theme: "Le mal", use: "Pour la force de vivre malgré tout." },
    { start: "C’est à ce prix", end: "que vous mangez du sucre en Europe.", page: 31, theme: "L'esclavage", use: "Pour la critique de l'esclavage et de ceux qui en profitent." },
    { start: "c’est la rage de soutenir que tout est bien", end: "quand on est mal", page: 31, theme: "L'optimisme", use: "Pour la définition que Candide donne enfin de l'optimisme." },
    { start: "dans ce pays-ci il est bon de tuer de temps en temps un amiral", end: "pour encourager les autres", page: 42, theme: "La guerre", use: "Pour une justice absurde, montrée sans commentaire." },
    { start: "Les sots admirent tout", end: "dans un auteur estimé.", page: 46, theme: "L'esprit critique", use: "Pour le droit de juger par soi-même." },
    { start: "le travail éloigne de nous trois grands maux,", end: "l’ennui, le vice, et le besoin", page: 55, theme: "Le travail", use: "Pour la leçon pratique de la fin." },
    { start: "Cela est bien dit, répondit Candide,", end: "mais il faut cultiver notre jardin", page: 55, theme: "Le travail", use: "Pour la conclusion du conte, à expliquer avec soin." },
  ],
  oral: [
    {
      question: "Comment Candide change-t-il au cours du conte ?",
      hints: [
        { label: "Au début", text: "Il croit tout ce que dit Pangloss.", page: 5 },
        { label: "Au milieu", text: "Devant l'esclave, il renonce à l'optimisme.", page: 31 },
        { label: "À la fin", text: "Il coupe la parole à son maître.", page: 55 },
      ],
    },
    {
      question: "Pourquoi Candide quitte-t-il l'Eldorado ?",
      hints: [
        { label: "Un pays parfait", text: "Pas de procès, pas de prison.", page: 29 },
        { label: "L'amour", text: "Cunégonde n'y est pas.", page: 29 },
        { label: "Le départ", text: "Le roi fait construire une machine pour eux.", page: 30 },
      ],
    },
    {
      question: "Comment Voltaire critique-t-il la religion ?",
      hints: [
        { label: "L'intolérance", text: "Un homme affamé est chassé pour ses idées.", page: 8 },
        { label: "L'Inquisition", text: "On punit des innocents contre un séisme.", page: 11 },
        { label: "Un autre modèle", text: "L'Eldorado remercie Dieu sans prêtres.", page: 29 },
      ],
    },
    {
      question: "Que veut dire « il faut cultiver notre jardin » ?",
      hints: [
        { label: "Travailler", text: "C'est l'exemple du vieux Turc.", page: 55 },
        { label: "Agir ensemble", text: "Chacun met son talent au service des autres.", page: 55 },
        { label: "Moins parler", text: "Le derviche conseille déjà de se taire.", page: 54 },
      ],
    },
  ],
  sheet: {
    story:
      "Candide, élève naïf de Pangloss, croit vivre dans le meilleur des mondes. Chassé de son château, il traverse la guerre, un tremblement de terre, l'Inquisition, l'Amérique et l'Europe à la recherche de Cunégonde. Il la retrouve, l'épouse et choisit, avec ses compagnons, de travailler plutôt que de discuter.",
    people: [
      { name: "Candide", text: "jeune homme simple et sincère" },
      { name: "Pangloss", text: "son maître, philosophe de l'optimisme" },
      { name: "Cunégonde", text: "fille du baron, aimée de Candide" },
      { name: "La vieille", text: "fille de pape tombée dans le malheur" },
      { name: "Cacambo", text: "valet fidèle et débrouillard" },
      { name: "Martin", text: "savant pessimiste" },
      { name: "Jacques", text: "l'anabaptiste au grand cœur" },
    ],
    themes: [
      { name: "L'optimisme", text: "une théorie démentie par les faits" },
      { name: "Le mal", text: "guerre, catastrophes, fanatisme, esclavage" },
      { name: "Le voyage", text: "voir le monde pour apprendre à juger" },
      { name: "Le travail", text: "une réponse modeste et concrète" },
    ],
    quotes: [0, 2, 4, 5, 9],
    passages: [
      { name: "La leçon de Pangloss", page: 5 },
      { name: "La bataille", page: 7 },
      { name: "L'esclave de Surinam", page: 31 },
      { name: "La conclusion", page: 55 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Voltaire publie Candide au début de 1759, sans le signer. Il a soixante-quatre ans et une longue expérience de la censure.",
          "Deux événements récents marquent le livre : le tremblement de terre de Lisbonne, le 1er novembre 1755, et la guerre de Sept Ans, commencée en 1756.",
          "Pangloss caricature la pensée de Leibniz, philosophe allemand pour qui Dieu a créé le meilleur des mondes possibles. Voltaire vise surtout la version simplifiée que ses disciples en donnaient.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Le conte est un voyage : chaque chapitre, très court, apporte un lieu, un malheur et une occasion de juger la théorie de Pangloss.",
          "L'Eldorado occupe le milieu du livre. Avant, Candide subit le monde ; après, il l'observe et discute.",
          "Le jardin de la fin répond au château du début : le premier paradis était reçu, le second est travaillé.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "L'ironie est partout. Voltaire fait semblant d'admirer ce qu'il condamne et laisse le lecteur comprendre.",
          "Le rythme est très rapide : les pires horreurs tiennent en une ligne, comme si elles étaient ordinaires.",
          "Pangloss relie tout par des causes et des effets. Sa logique paraît sérieuse, mais elle prouve n'importe quoi.",
        ],
      },
      {
        title: "Personnages",
        paragraphs: [
          "Les personnages sont des figures simples plus que des êtres complexes. Chacun porte une idée : Pangloss l'optimisme, Martin le pessimisme, Cacambo le bon sens.",
          "Candide seul évolue vraiment. Son nom dit sa naïveté, qui est aussi une force : il regarde sans préjugé.",
          "Plusieurs morts reviennent à la vie. Cette fantaisie rappelle que nous lisons un conte.",
        ],
      },
      {
        title: "Pour aller plus loin (université)",
        paragraphs: [
          "La dernière phrase a reçu plusieurs lectures : repli sur soi, morale du travail, ou programme d'action collective. Le mot « notre » empêche d'y voir un simple égoïsme.",
          "Voltaire ne remplace pas l'optimisme par le pessimisme de Martin, qui se trompe aussi : Cacambo, qu'il croyait infidèle, revient.",
          "On peut comparer le conte avec le Poème sur le désastre de Lisbonne, où Voltaire traite le même sujet sur un ton grave.",
        ],
      },
    ],
    passages: [
      { title: "Les nez et les lunettes", page: 5, quote: "Remarquez bien que les nez ont été faits pour porter des lunettes; aussi avons-nous des lunettes", comment: "Pangloss prend l'effet pour la cause. L'exemple est si absurde que toute la théorie devient comique." },
      { title: "Deux armées si belles", page: 7, quote: "Rien n’était si beau, si leste, si brillant, si bien ordonné que les deux armées.", comment: "La phrase imite les récits officiels de bataille. L'éloge prépare le choc : quelques lignes plus bas, il y a trente mille morts." },
      { title: "Dix écus pour un enfant", page: 31, quote: "on nous coupe la main: quand nous voulons nous enfuir, on nous coupe la jambe: je me suis trouvé dans les deux cas", comment: "L'esclave parle avec calme, sans se plaindre. Cette simplicité accuse plus fort qu'un long discours." },
      { title: "Travailler sans raisonner", page: 55, quote: "Travaillons sans raisonner, dit Martin, c’est le seul moyen de rendre la vie supportable.", comment: "Martin garde son pessimisme, mais il accepte d'agir. Le groupe se réunit autour du travail, pas autour d'une idée." },
    ],
    questions: [
      { question: "Candide est-il un livre pessimiste ?", plan: ["Le conte accumule les malheurs et montre la cruauté des hommes.", "Le rire, le rythme et la bonté de quelques personnages allègent le récit.", "La fin propose une réponse limitée mais possible : agir là où l'on est."] },
      { question: "En quoi le conte est-il une arme pour Voltaire ?", plan: ["Il rend une idée abstraite vivante et facile à suivre.", "L'ironie permet de critiquer la guerre, l'Église et l'esclavage.", "Le lecteur doit conclure lui-même : il apprend à penser."] },
      { question: "L'Eldorado est-il un modèle à suivre ?", plan: ["Il montre ce qui manque à l'Europe : justice, tolérance, goût des sciences.", "C'est un pays fermé, presque impossible à atteindre, que Candide choisit de quitter.", "Le jardin final est moins parfait, mais il est réel et construit par des hommes."] },
    ],
  },
  checked: "2027-01-01",
};
