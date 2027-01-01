// Diderot, « Jacques le Fataliste et son maître » (publié en 1796) : PDF du site, édition Assézat avec notes. Pas de chapitres : découpage en huit étapes par nos soins.
import type { StudyPath } from "./study-paths";

export const JACQUES_LE_FATALISTE: StudyPath = {
  bookSlug: "jacques-le-fataliste-et-son-maitre",
  title: "Jacques le Fataliste et son maître",
  author: "Denis Diderot",
  year: 1796,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "Le roman qui joue avec le lecteur",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "Jacques le Fataliste de Diderot : résumé, quiz et analyse",
  metaDescription:
    "Jacques le Fataliste étape par étape : résumé, quiz de 20 questions avec la page, citations, analyse, questions d'oral et fiche à imprimer.",
  lead: "Un valet bavard, un maître curieux et un narrateur qui se moque de nos habitudes de lecteurs. Le livre n'a pas de chapitres : nous l'avons découpé en huit étapes pour vous guider.",
  unit: { one: "Étape", many: "Étapes" },
  unitNames: [
    "Le départ",
    "La montre et le cheval",
    "Les histoires de l'auberge",
    "Madame de La Pommeraye",
    "Qui est le maître ?",
    "Le père Hudson et la jeunesse de Jacques",
    "Les amours du maître",
    "Une fin à choisir",
  ],
  chapterPages: [6, 18, 59, 88, 132, 146, 182, 229],
  lastPage: 232,
  parts: [
    {
      title: "Sur la route",
      from: 1,
      to: 2,
      summary:
        "Jacques et son maître voyagent à cheval, sans que l'on sache où ils vont. Jacques répète que tout est écrit « là-haut » et commence l'histoire de ses amours, née d'une blessure au genou. Il est sans cesse interrompu : des brigands, une montre oubliée, un cheval volé, puis un nouveau cheval qui le mène toujours au gibet.",
      points: [
        "Le narrateur refuse de répondre aux questions du lecteur.",
        "Chaque aventure coupe le récit des amours : c'est la règle du livre.",
        "Le cheval étrange a une explication simple : il appartient au bourreau.",
      ],
    },
    {
      title: "À l'auberge du Grand-Cerf",
      from: 3,
      to: 4,
      summary:
        "Le mauvais temps retient les voyageurs dans une auberge. Après plusieurs anecdotes, l'hôtesse raconte la vengeance de Mme de La Pommeraye. Abandonnée par le marquis des Arcis, elle lui fait épouser une ancienne prostituée, puis lui révèle la vérité. Mais le marquis pardonne à sa femme.",
      points: [
        "L'hôtesse est une vraie conteuse, interrompue par son travail.",
        "Jacques, son maître et le narrateur ne jugent pas l'histoire de la même façon.",
        "La vengeance réussit, puis se retourne : le mariage devient heureux.",
      ],
    },
    {
      title: "Le valet et le maître",
      from: 5,
      to: 6,
      summary:
        "Une dispute éclate : le maître ordonne à Jacques de descendre, Jacques refuse. L'hôtesse sert de juge. Les deux hommes passent ensuite un accord : l'un aura le titre, l'autre le pouvoir. En route, le marquis raconte l'histoire du père Hudson, un religieux sévère en public et débauché en secret. Jacques, malade, raconte ses aventures de jeunesse.",
      points: [
        "« Jacques mène son maître » : le vrai pouvoir n'est pas là où on le croit.",
        "La scène se passe avant la Révolution, et elle remet l'ordre social en question.",
        "Le père Hudson montre l'hypocrisie de certains religieux.",
      ],
    },
    {
      title: "Les amours du maître et la fin",
      from: 7,
      to: 8,
      summary:
        "C'est au tour du maître de raconter : son ami, le chevalier de Saint-Ouin, l'a trompé avec Agathe et lui a fait payer l'enfant d'un autre. En arrivant chez le nourricier de cet enfant, le maître rencontre le chevalier et le tue. Jacques va en prison. Le narrateur s'arrête là, puis un « éditeur » propose trois fins ; dans la dernière, Jacques épouse Denise.",
      points: [
        "Le but du voyage n'apparaît que dans les dernières pages.",
        "Le récit des amours de Jacques n'est jamais fini par Jacques lui-même.",
        "Le lecteur doit choisir la fin qu'il préfère.",
      ],
    },
  ],
  quiz: [
    { question: "Comment Jacques et son maître se sont-ils rencontrés ?", options: ["Par hasard", "À la guerre", "Chez un ami"], answer: 0, proof: "*Par hasard, comme tout le monde.*", page: 6 },
    { question: "De qui Jacques tient-il l'idée que tout est écrit là-haut ?", options: ["De son père", "De son capitaine", "D'un prêtre"], answer: 1, proof: "et Jacques disait que *son capitaine disait* que tout ce qui nous arrive", page: 6 },
    { question: "Où Jacques a-t-il été blessé ?", options: ["À la main", "À la tête", "Au genou"], answer: 2, proof: "*un coup de feu au genou*", page: 7 },
    { question: "Que fait le maître quand Jacques commence son histoire ?", options: ["Il s'endort", "Il rit", "Il se fâche"], answer: 0, proof: "il faisait un temps lourd; *son maître s'endormit*.", page: 8 },
    { question: "À quoi Jacques compare-t-il le destin ?", options: ["À une roue", "À un grand rouleau", "À une rivière"], answer: 1, proof: "C'est comme *un grand rouleau* qui se déploie petit à petit...", page: 11 },
    { question: "Pourquoi Jacques retourne-t-il sur ses pas ?", options: ["Pour revoir Denise", "Pour chercher son cheval", "Parce que la montre du maître est restée à la cheminée"], answer: 2, proof: "Ne voilà-t-il pas que *ma montre est restée accrochée à la cheminée!*", page: 24 },
    { question: "Où le nouveau cheval conduit-il Jacques ?", options: ["Entre des fourches patibulaires", "À l'hôpital", "Dans un couvent"], answer: 0, proof: "se voit *entre des fourches patibulaires*", page: 37 },
    { question: "À qui ce cheval appartenait-il ?", options: ["À un prêtre", "Au bourreau", "À un voleur"], answer: 1, proof: "*Le bourreau!* --Oui, car ce cheval est le sien.", page: 56 },
    { question: "Pourquoi la femme à la cruche pleure-t-elle ?", options: ["Elle a perdu son fils", "On l'a volée", "Elle a cassé sa cruche d'huile"], answer: 2, proof: "je suis tombée, *ma cruche s'est cassée*", page: 67 },
    { question: "Qui raconte l'histoire de Mme de La Pommeraye ?", options: ["L'hôtesse", "Le marquis", "Jacques"], answer: 0, proof: "L'HÔTESSE. *M. le marquis en trouva pourtant une* assez bizarre pour lui tenir rigueur.", page: 90 },
    { question: "Comment Mme de La Pommeraye se venge-t-elle ?", options: ["Elle ruine le marquis", "Elle lui fait épouser une femme au passé honteux", "Elle le fait emprisonner"], answer: 1, proof: "elle s'est vengée *en vous en faisant épouser une digne de vous*.", page: 126 },
    { question: "Que fait finalement le marquis ?", options: ["Il chasse sa femme", "Il se tue", "Il pardonne à sa femme"], answer: 2, proof: "--Levez-vous, lui dit doucement le marquis; *je vous ai pardonné*", page: 128 },
    { question: "Que refuse de faire Jacques à l'auberge ?", options: ["Descendre", "Payer", "Manger"], answer: 0, proof: "Jacques lui répondit froidement: *«Je ne descends pas.»*", page: 138 },
    { question: "Qui juge la dispute entre Jacques et son maître ?", options: ["Le marquis", "L'hôtesse", "Un magistrat"], answer: 1, proof: "Alors *l'hôtesse s'asseyant sur la table*, et prenant le ton et le maintien d'un grave magistrat", page: 140 },
    { question: "Quel proverbe Jacques invente-t-il ?", options: ["Tel maître, tel valet", "Chacun son tour", "Jacques mène son maître"], answer: 2, proof: "*Jacques mène son maître.*", page: 142 },
    { question: "Qui est le père Hudson ?", options: ["Le supérieur d'une maison religieuse", "Le père de Denise", "Un chirurgien"], answer: 0, proof: "*un supérieur d'un caractère extraordinaire*: il s'appelait le père Hudson.", page: 147 },
    { question: "Qu'emporte toujours Jacques en voyage ?", options: ["Un livre", "Une gourde de vin", "Une montre"], answer: 1, proof: "Jacques n'allait jamais *sans une gourde remplie du meilleur*", page: 181 },
    { question: "Qui est le chevalier de Saint-Ouin, d'après le maître ?", options: ["Son frère", "Son juge", "Son intime ami"], answer: 2, proof: "Le chevalier de Saint-Ouin, *mon intime ami*, n'était jamais embarrassé de rien.", page: 183 },
    { question: "Qu'arrive-t-il à Jacques après la mort du chevalier ?", options: ["On l'envoie en prison", "Il s'enfuit avec son maître", "Il devient soldat"], answer: 0, proof: "on le conduit devant le juge du lieu, *qui l'envoie en prison*.", page: 229 },
    { question: "Dans la dernière fin proposée, qui Jacques épouse-t-il ?", options: ["Agathe", "Denise", "L'hôtesse"], answer: 1, proof: "Jacques obtient sa place et *épouse Denise*", page: 232 },
  ],
  quotes: [
    { start: "Où allaient-ils?", end: "Est-ce que l'on sait où l'on va?", theme: "Hasard", use: "Pour le début célèbre, qui refuse de renseigner le lecteur.", page: 6 },
    { start: "tout ce qui nous arrive de bien et de mal", end: "ici-bas était écrit là-haut.", theme: "Destin", use: "Pour la formule du fatalisme de Jacques.", page: 6 },
    { start: "Qu'il est facile", end: "de faire des contes!", theme: "Roman", use: "Pour montrer le narrateur qui dévoile les ficelles du métier.", page: 8 },
    { start: "Si, si la mer bouillait,", end: "il y aurait, comme on dit, bien des poissons de cuits.", theme: "Destin", use: "Pour l'humour de Jacques contre les « si » de son maître.", page: 13 },
    { start: "Celui qui prendrait ce que j'écris pour la vérité,", end: "serait peut-être moins dans l'erreur que celui qui le prendrait pour une fable.", theme: "Roman", use: "Pour la question du vrai et du faux dans le récit.", page: 17 },
    { start: "Nous croyons conduire le destin;", end: "mais c'est toujours lui qui nous mène", theme: "Destin", use: "Pour discuter la liberté des personnages.", page: 28 },
    { start: "Un Jacques! un Jacques, monsieur,", end: "est un homme comme un autre.", theme: "Égalité", use: "Pour la fierté du valet face au maître.", page: 137 },
    { start: "Il fut arrêté que vous auriez les titres,", end: "et que j'aurais la chose.", theme: "Pouvoir", use: "Pour l'accord entre Jacques et son maître.", page: 141 },
    { start: "on n'est jamais qu'un petit clerc", end: "quand on n'a pas lu dans le grand livre...", theme: "Savoir", use: "Pour l'idée que la vie apprend plus que les livres.", page: 142 },
    { start: "on ne peut s'intéresser", end: "qu'à ce qu'on croit vrai.", theme: "Roman", use: "Pour la fin, où le narrateur refuse d'inventer la suite.", page: 230 },
  ],
  oral: [
    {
      question: "Jacques est-il vraiment fataliste ?",
      hints: [
        { label: "Ses paroles.", text: "Il répète la phrase de son capitaine.", page: 6 },
        { label: "Ses actes.", text: "Il garde les clefs des brigands pour gagner du temps.", page: 15 },
        { label: "Son aveu.", text: "Il agit sans savoir ce qui est écrit.", page: 15 },
      ],
    },
    {
      question: "Quel rôle joue le lecteur dans ce roman ?",
      hints: [
        { label: "Il pose des questions.", text: "Le narrateur refuse de lui dire où vont les héros.", page: 8 },
        { label: "On le taquine.", text: "Il pourrait attendre l'histoire pendant trois ans.", page: 8 },
        { label: "Il choisit.", text: "À la fin, plusieurs conclusions lui sont proposées.", page: 230 },
      ],
    },
    {
      question: "Qui a le pouvoir, Jacques ou son maître ?",
      hints: [
        { label: "L'ordre refusé.", text: "Jacques ne descend pas.", page: 138 },
        { label: "Le jugement.", text: "L'hôtesse demande que l'un ordonne et que l'autre obéisse, « chacun de son mieux ».", page: 140 },
        { label: "Le contrat.", text: "Le titre pour l'un, la chose pour l'autre.", page: 141 },
      ],
    },
    {
      question: "Faut-il condamner Mme de La Pommeraye ?",
      hints: [
        { label: "La blessure.", text: "Elle avait cédé au marquis après une longue résistance.", page: 90 },
        { label: "La vengeance.", text: "Elle se sert de deux femmes pauvres pour punir le marquis.", page: 126 },
        { label: "Le débat.", text: "Le narrateur propose de la défendre.", page: 130 },
      ],
    },
  ],
  sheet: {
    story:
      "Jacques et son maître voyagent sans but connu. Jacques veut raconter ses amours, mais tout l'interrompt : aventures, rencontres, histoires dans l'histoire. Le maître tue l'ami qui l'avait trompé ; Jacques est arrêté. Le livre propose plusieurs fins, dont un mariage avec Denise.",
    people: [
      { name: "Jacques", text: "valet bavard, qui croit que tout est écrit" },
      { name: "Le maître", text: "noble sans nom, qui vit de récits" },
      { name: "L'hôtesse", text: "aubergiste et conteuse" },
      { name: "Mme de La Pommeraye", text: "veuve trahie qui se venge" },
      { name: "Le marquis des Arcis", text: "séducteur puni, qui pardonne" },
      { name: "Denise", text: "la jeune femme aimée de Jacques" },
    ],
    themes: [
      { name: "Le destin", text: "tout est écrit, mais il faut agir" },
      { name: "Le récit", text: "un roman qui montre comment on fait un roman" },
      { name: "Maître et valet", text: "le titre contre le vrai pouvoir" },
      { name: "L'inconstance", text: "les serments d'amour ne durent pas" },
    ],
    quotes: [0, 1, 4, 5, 7],
    passages: [
      { name: "Le début", page: 6 },
      { name: "La révélation au marquis", page: 126 },
      { name: "« Je ne descendrai pas »", page: 138 },
      { name: "Les trois fins", page: 230 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Diderot, l'un des directeurs de l'Encyclopédie, travaille longtemps à ce roman à la fin de sa vie. Le texte circule d'abord en copies. Il paraît en France en 1796, douze ans après la mort de l'auteur.",
          "Diderot s'inspire d'un roman anglais, « Tristram Shandy » de Sterne, lui aussi plein de détours. Il lui emprunte même des passages, comme celui du genou blessé, et le dit avec humour.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Le fil principal est simple : un voyage et une histoire d'amour à raconter. Mais ce fil est coupé sans arrêt. Plusieurs récits s'ajoutent, dont ceux de l'hôtesse, du marquis et du maître.",
          "Le désordre est voulu. Il fait sentir ce que dit le livre : la vie ne suit pas un plan que nous pourrions lire d'avance.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Une grande partie du texte ressemble à du théâtre : les noms sont écrits devant les répliques. Le rythme est vif, et les deux voix se répondent.",
          "Le narrateur parle au lecteur, prévoit ses questions, se moque de ses attentes. Il énumère les aventures qu'il pourrait inventer, et c'est une façon de les raconter quand même.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Le fatalisme de Jacques n'est pas de la paresse. Comme on ignore ce qui est écrit, il faut bien choisir et agir : Jacques désarme des brigands pendant que son maître tremble.",
          "On peut comparer ce couple avec Don Quichotte et Sancho, ou avec le comte et Figaro. L'histoire de Mme de La Pommeraye a aussi inspiré le cinéma, dont « Mademoiselle de Joncquières » d'Emmanuel Mouret (2018).",
        ],
      },
    ],
    passages: [
      { title: "Un début qui refuse de commencer", quote: "D'où venaient-ils? Du lieu le plus prochain.", comment: "Un roman classique donne des noms, un lieu, un but. Ici, chaque question reçoit une réponse qui n'en est pas une.", page: 6 },
      { title: "Le narrateur tout-puissant", quote: "il ne tiendrait qu'à moi de vous faire attendre un an, deux ans, trois ans", comment: "Le narrateur montre son pouvoir sur le lecteur, comme le destin montre le sien sur Jacques.", page: 8 },
      { title: "Une conteuse au travail", quote: "(Madame?--Qu'est-ce?--La clef du coffre à l'avoine?", comment: "La vie de l'auberge entre dans l'histoire d'amour. Le lecteur s'impatiente, comme Jacques.", page: 90 },
      { title: "Le calcul de Mme de La Pommeraye", quote: "renfermant en elle-même le dépit mortel dont elle était déchirée", comment: "Elle sourit et souffre : le lecteur sait ce que le marquis ignore.", page: 93 },
      { title: "La femme à genoux", quote: "La corruption s'est posée sur moi; mais elle ne s'y est point attachée.", comment: "Mlle d'Aisnon sépare ce qu'elle a fait de ce qu'elle est. C'est ce qui touche le marquis.", page: 128 },
      { title: "Dormir tranquille", quote: "tu auras beau faire, tu le seras", comment: "Dans la dernière fin, le fatalisme sert à Jacques à ne pas s'inquiéter et à s'endormir.", page: 232 },
    ],
    questions: [
      { question: "Jacques le Fataliste est-il encore un roman ?", plan: ["Un voyage, des personnages, des intrigues.", "Un narrateur qui refuse les règles du genre.", "Un roman qui fait réfléchir à ce qu'est un roman."] },
      { question: "Le livre dit-il que l'homme n'est pas libre ?", plan: ["Jacques répète que tout est écrit.", "Il agit pourtant, et mieux que son maître.", "Diderot pose la question sans la fermer."] },
      { question: "En quoi la relation entre Jacques et son maître est-elle nouvelle ?", plan: ["Un valet et un maître de comédie.", "Un besoin réciproque, presque une amitié.", "Un pouvoir discuté, puis partagé par contrat."] },
    ],
  },
  checked: "2027-01-01",
};
