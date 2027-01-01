// Maupassant, « La Morte » (1887) : dernière nouvelle du recueil « La Main gauche », PDF du site, pages 72 à 75.
import type { StudyPath } from "./study-paths";

export const LA_MORTE: StudyPath = {
  bookSlug: "la-main-gauche",
  title: "La Morte",
  author: "Guy de Maupassant",
  year: 1887,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "La nouvelle fantastique",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "La Morte de Maupassant : résumé, quiz et analyse",
  metaDescription:
    "La Morte en quatre moments : résumé, quiz de 16 questions avec la page, citations, analyse du fantastique et fiche à imprimer.",
  lead: "Une nouvelle de quatre pages : un homme passe la nuit sur la tombe de la femme qu'il aimait et voit les morts corriger leurs épitaphes. Lisez-la, puis vérifiez vos réponses dans le livre.",
  unit: { one: "Moment", many: "Moments" },
  unitStarts: [
    "Je l'avais aimée éperdument!",
    "Hier, je suis rentré à Paris.",
    "Au bout du cimetière habité",
    "Et soudain il me sembla que la dalle de marbre",
  ],
  chapterPages: [72, 73, 74, 74],
  chapterEnds: [73, 73, 74, 75],
  lastPage: 75,
  parts: [
    {
      title: "L'amour et la perte",
      from: 1,
      to: 1,
      summary:
        "Le narrateur raconte un amour total, qui a duré un an. Un soir, la femme rentre mouillée par la pluie. Elle tousse, s'alite et meurt. Il ne se souvient presque de rien, sauf de son dernier soupir et du bruit du cercueil qu'on cloue.",
      points: [
        "Le récit est à la première personne.",
        "Le détail de la pluie semble sans importance : il reviendra à la fin.",
        "« Je ne sais plus » revient sans cesse : la mémoire du narrateur est fragile.",
      ],
    },
    {
      title: "Le miroir et la tombe",
      from: 2,
      to: 2,
      summary:
        "De retour à Paris, il souffre de revoir leur chambre. Il s'arrête devant le grand miroir où elle se regardait. Puis il va au cimetière, lit l'inscription de sa tombe et décide d'y passer la nuit en cachette.",
      points: [
        "Le miroir garde et oublie : il annonce le thème de la vérité cachée.",
        "L'épitaphe donne une image parfaite de la morte.",
        "Le cimetière est décrit comme une ville.",
      ],
    },
    {
      title: "La nuit dans le cimetière",
      from: 3,
      to: 3,
      summary:
        "Il se cache dans un arbre, puis cherche la tombe dans le noir, à tâtons. Il ne la retrouve pas. La peur monte. Assis sur une tombe, il entend un bruit qu'il ne peut pas expliquer.",
      points: [
        "Il ne voit rien : il touche, il palpe.",
        "Les répétitions et les exclamations font sentir la panique.",
        "Le doute s'installe : le bruit est-il dans sa tête ?",
      ],
    },
    {
      title: "La vérité des morts",
      from: 4,
      to: 4,
      summary:
        "La dalle se soulève. Un squelette sort, efface son épitaphe flatteuse et écrit la vérité sur sa vie. Tous les morts font de même. Le narrateur court vers la tombe de sa bien-aimée et lit qu'elle l'avait trompé. On le retrouve évanoui au matin.",
      points: [
        "Les vivants mentent sur les tombes ; les morts disent vrai.",
        "La pluie du début s'explique enfin.",
        "Rien ne prouve que la scène a eu lieu.",
      ],
    },
  ],
  quiz: [
    { question: "Combien de temps leur amour a-t-il duré ?", options: ["Un an", "Dix ans", "Quelques jours"], answer: 0, proof: "Et j'avais vécu *pendant un an* dans sa tendresse", page: 72 },
    { question: "Que se passe-t-il avant la maladie ?", options: ["Un voyage", "Elle rentre mouillée par la pluie", "Une dispute"], answer: 1, proof: "*Elle rentra mouillée, un soir de pluie*, et le lendemain, elle toussait.", page: 72 },
    { question: "De quoi le narrateur se souvient-il très bien ?", options: ["Des paroles du médecin", "De leurs conversations", "De son petit soupir"], answer: 2, proof: "je me rappelle très bien *son petit soupir*", page: 72 },
    { question: "Pourquoi chasse-t-il le premier prêtre ?", options: ["Il a dit « votre maîtresse »", "Il est arrivé trop tard", "Il a demandé de l'argent"], answer: 0, proof: "Je vis un prêtre qui prononça ce mot: *«Votre maîtresse»*.", page: 73 },
    { question: "Devant quel objet s'arrête-t-il chez lui ?", options: ["Un portrait", "Un miroir", "Un lit"], answer: 1, proof: "je m'arrêtai net *en face de ce miroir* qui l'avait si souvent reflétée.", page: 73 },
    { question: "Comment est la glace quand il la touche ?", options: ["Brisée", "Brûlante", "Froide"], answer: 2, proof: "je la touchai,--*elle était froide*!", page: 73 },
    { question: "Que lit-il d'abord sur la tombe ?", options: ["«Elle aima, fut aimée, et mourut»", "«Ici repose mon amour»", "Seulement un nom"], answer: 0, proof: "ces quelques mots: *«Elle aima, fut aimée, et mourut»*.", page: 73 },
    { question: "Pourquoi se cache-t-il ?", options: ["Il a peur des morts", "On le chasserait", "Il fuit un rival"], answer: 1, proof: "Mais on me verrait, *on me chasserait*.", page: 73 },
    { question: "Où se cache-t-il en attendant la nuit ?", options: ["Derrière une croix", "Dans une chapelle", "Dans un arbre"], answer: 2, proof: "*Je me blottis dans un arbre vert*.", page: 74 },
    { question: "Comment lit-il les noms dans le noir ?", options: ["Avec les doigts", "Avec une allumette", "À la lumière de la lune"], answer: 0, proof: "Je lisais les noms *avec mes doigts*", page: 74 },
    { question: "Qu'est-ce qui remue sous lui ?", options: ["La terre", "La dalle de la tombe", "Une branche"], answer: 1, proof: "il me sembla que *la dalle de marbre sur laquelle j'étais assis remuait*.", page: 74 },
    { question: "Comment s'appelle le premier mort ?", options: ["Jacques Ducroux", "Jean Boitelle", "Jacques Olivant"], answer: 2, proof: "«Ici repose *Jacques Olivant*, décédé à l'âge de cinquante et un ans.", page: 74 },
    { question: "Que fait ce mort avec une petite pierre ?", options: ["Il gratte les mots de sa tombe", "Il menace le narrateur", "Il creuse la terre"], answer: 0, proof: "une petite pierre aiguë, *et se mit à les gratter avec soin*, ces choses.", page: 74 },
    { question: "Qu'effacent tous les morts ?", options: ["Leur nom", "Les mensonges des parents", "La date de leur mort"], answer: 1, proof: "tous avaient effacé *les mensonges inscrits par les parents* sur la pierre funéraire", page: 75 },
    { question: "Pourquoi la femme était-elle sortie sous la pluie ?", options: ["Pour voir sa mère", "Pour acheter un cadeau", "Pour tromper son amant"], answer: 2, proof: "«Étant sortie un jour *pour tromper son amant*, elle eut froid sous la pluie, et mourut.»", page: 75 },
    { question: "Dans quel état retrouve-t-on le narrateur ?", options: ["Évanoui", "Mort", "Endormi dans l'arbre"], answer: 0, proof: "me ramassa, *inanimé*, au jour levant, auprès d'une tombe.", page: 75 },
  ],
  quotes: [
    { start: "Je l'avais aimée éperdument!", end: "Pourquoi aime-t-on?", theme: "Amour", use: "Pour l'ouverture, passionnée et pleine de questions.", page: 72 },
    { start: "L'amour n'en a qu'une;", end: "toujours la même.", theme: "Amour", use: "Pour un narrateur qui croit son histoire banale et pure.", page: 72 },
    { start: "J'ai tout oublié,", end: "tout, tout!", theme: "Doute", use: "Pour montrer un narrateur peu sûr.", page: 72 },
    { start: "Heureux les hommes dont le coeur,", end: "comme une glace où glissent et s'effacent les reflets, oublie tout ce qu'il a contenu", theme: "Souvenir", use: "Pour le miroir comme image de la mémoire.", page: 73 },
    { start: "La terre les reprend,", end: "l'oubli les efface.", theme: "Mort", use: "Pour la réflexion sur le sort des morts.", page: 74 },
    { start: "Des tombes! des tombes! des tombes!", end: "Toujours des tombes!", theme: "Peur", use: "Pour la répétition qui fait monter l'angoisse.", page: 74 },
    { start: "J'étais paralysé par la terreur,", end: "j'étais ivre d'épouvante", theme: "Peur", use: "Pour l'état du narrateur juste avant l'apparition.", page: 74 },
    { start: "la cruelle, terrible et sainte vérité", end: "que tout le monde ignore ou feint d'ignorer sur la terre.", theme: "Vérité", use: "Pour l'idée centrale de la nouvelle.", page: 75 },
    { start: "«Étant sortie un jour pour tromper son amant,", end: "elle eut froid sous la pluie, et mourut.»", theme: "Vérité", use: "Pour la chute.", page: 75 },
  ],
  oral: [
    {
      question: "La scène du cimetière est-elle réelle ou rêvée ?",
      hints: [
        { label: "Le bruit.", text: "Il se demande s'il vient de sa tête.", page: 74 },
        { label: "Les certitudes.", text: "Il répète qu'il voit très bien.", page: 74 },
        { label: "Le réveil.", text: "On le retrouve inanimé au matin.", page: 75 },
      ],
    },
    {
      question: "Quel rôle joue l'épitaphe ?",
      hints: [
        { label: "L'image parfaite.", text: "« Elle aima, fut aimée, et mourut ».", page: 73 },
        { label: "Le mensonge.", text: "Celle de Jacques Olivant cache ses fautes.", page: 74 },
        { label: "La correction.", text: "La nouvelle inscription renverse toute l'histoire.", page: 75 },
      ],
    },
    {
      question: "Comment Maupassant fait-il naître la peur ?",
      hints: [
        { label: "L'obscurité.", text: "Le narrateur avance à tâtons.", page: 74 },
        { label: "Les répétitions.", text: "Le mot « tombes » envahit la phrase.", page: 74 },
        { label: "Le corps.", text: "Genoux qui plient, cœur qui bat.", page: 74 },
      ],
    },
    {
      question: "Quelle idée des hommes cette nouvelle donne-t-elle ?",
      hints: [
        { label: "Les vivants.", text: "Ils mentent par respect ou par intérêt.", page: 75 },
        { label: "Les morts.", text: "Presque tous ont mal agi.", page: 75 },
        { label: "L'amour.", text: "Il était aveugle.", page: 75 },
      ],
    },
  ],
  sheet: {
    story:
      "Un homme pleure la femme qu'il a aimée pendant un an. Il passe une nuit dans le cimetière et voit les morts sortir pour remplacer leurs épitaphes mensongères par la vérité. Sur la tombe de son amie, il lit qu'elle le trompait. On le retrouve évanoui.",
    people: [
      { name: "Le narrateur", text: "amoureux désespéré, sans nom" },
      { name: "La morte", text: "aimée, sans nom ; infidèle selon la dernière phrase" },
      { name: "Jacques Olivant", text: "premier mort à corriger son épitaphe" },
    ],
    themes: [
      { name: "Le fantastique", text: "une hésitation entre le réel et le rêve" },
      { name: "Le mensonge", text: "les belles phrases des tombes" },
      { name: "Le deuil", text: "souvenir, objets, miroir" },
      { name: "L'illusion de l'amour", text: "on ne connaît pas l'autre" },
    ],
    quotes: [0, 2, 5, 7, 8],
    passages: [
      { name: "Le miroir", page: 73 },
      { name: "Le squelette écrit", page: 74 },
      { name: "La dernière épitaphe", page: 75 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Maupassant publie « La Morte » dans la presse en 1887, l'année de la seconde version du « Horla ». La nouvelle ferme le recueil « La Main gauche », en 1889.",
          "Le titre du recueil fait penser au « mariage de la main gauche », c'est-à-dire à une union hors mariage : c'est bien le cas de ce couple.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "La première moitié est réaliste : l'amour, la maladie, l'enterrement, le retour à Paris. Le surnaturel n'arrive qu'à la fin de la nuit, quand la peur a déjà troublé le narrateur.",
          "La chute répond au début : la pluie, donnée comme un simple détail, devient la preuve de la trahison.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Les phrases sont courtes, coupées d'exclamations et de questions. Le narrateur se répète, hésite, oublie : on entend quelqu'un qui perd pied.",
          "Le fantastique naît du doute. Le texte emploie « il me sembla », puis « je vis » : on passe de l'impression à l'affirmation, sans preuve.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "La nouvelle peut se lire comme une satire : si chacun écrivait la vérité sur sa tombe, que resterait-il des familles respectables ?",
          "On peut la comparer à « La Vénus d'Ille » de Mérimée, aussi sur la liste suisse : dans les deux récits, l'amour et la mort se rejoignent une nuit, et le doute demeure.",
        ],
      },
    ],
    passages: [
      { title: "Un amour qui enferme", quote: "enveloppé, lié, emprisonné dans tout ce qui venait d'elle", comment: "Les trois participes vont de la douceur à la prison : cet amour empêche de voir clair.", page: 72 },
      { title: "Le miroir", quote: "miroir douloureux, miroir brûlant, miroir vivant, miroir horrible", comment: "L'objet devient presque une personne. Il a vu la morte, mais ne dit rien.", page: 73 },
      { title: "La ville des morts", quote: "Comme elle est petite cette ville à côté de l'autre, celle où l'on vit!", comment: "La comparaison rend le cimetière familier, avant de le rendre effrayant.", page: 73 },
      { title: "Le doute", quote: "Était-ce dans ma tête affolée, dans la nuit impénétrable, ou sous la terre mystérieuse", comment: "Trois explications possibles : c'est exactement l'hésitation fantastique.", page: 74 },
      { title: "La liste ironique", quote: "ces bons pères, ces épouses fidèles, ces fils dévoués", comment: "Maupassant reprend les formules des tombes juste après la liste des fautes : l'ironie est cruelle.", page: 75 },
    ],
    questions: [
      { question: "En quoi « La Morte » est-elle une nouvelle fantastique ?", plan: ["Un cadre réel et un narrateur ordinaire.", "L'arrivée d'un fait impossible.", "Deux explications : le surnaturel ou le délire."] },
      { question: "La chute est-elle préparée ?", plan: ["La pluie et l'oubli dès le début.", "L'exemple de Jacques Olivant.", "Une surprise qui oblige à relire la nouvelle."] },
      { question: "Faut-il toujours dire la vérité sur les morts ?", plan: ["Le respect et la consolation.", "Le mensonge social montré par Maupassant.", "La place du souvenir honnête."] },
    ],
  },
  checked: "2027-01-01",
};
