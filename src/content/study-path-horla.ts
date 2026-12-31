import type { StudyPath } from "./study-paths";

export const LE_HORLA: StudyPath = {
  bookSlug: "le-horla",
  title: "Le Horla",
  author: "Guy de Maupassant",
  year: 1887,
  exam: "Collège et lycée : une nouvelle fantastique souvent étudiée",
  theme: "Le fantastique : folie ou présence invisible ?",
  metaTitle: "Le Horla : résumé, quiz et citations",
  metaDescription:
    "Révisez Le Horla de Maupassant : plan de lecture, quiz de 20 questions avec les pages, citations vérifiées, questions d'oral et fiche à imprimer.",
  lead: "Lisez le journal en six moments, vérifiez que vous l'avez compris et préparez votre oral. Chaque réponse vous renvoie à la bonne page. Il s'agit de la version de 1887, en forme de journal.",
  unit: { one: "Moment", many: "Moments" },
  chapterPages: [2, 4, 5, 7, 11, 17],
  lastPage: 18,
  parts: [
    {
      title: "Les premiers troubles",
      from: 1,
      to: 2,
      summary:
        "Au bord de la Seine, le narrateur heureux salue un navire brésilien. Bientôt viennent la fièvre, l'angoisse et les cauchemars. Au mont Saint-Michel, un moine lui rappelle que l'on ne voit pas tout ce qui existe.",
      points: [
        "Le récit est un journal daté.",
        "Le malaise arrive sans cause visible.",
        "La discussion avec le moine ouvre la porte à l'invisible.",
      ],
    },
    {
      title: "La preuve et la suggestion",
      from: 3,
      to: 4,
      summary:
        "La nuit, l'eau et le lait disparaissent. Il fait des expériences, puis part à Paris où il se croit guéri. Il assiste alors à une séance d'hypnose : sa cousine obéit à un ordre donné pendant le sommeil.",
      points: [
        "Le narrateur raisonne et vérifie.",
        "Il soupçonne d'abord son propre somnambulisme.",
        "La suggestion montre qu'une volonté peut en commander une autre.",
      ],
    },
    {
      title: "Le Horla",
      from: 5,
      to: 6,
      summary:
        "Une rose est cueillie par une main invisible, des pages tournent seules, sa volonté lui échappe. Il nomme l'être : le Horla. Il ne se voit plus dans son miroir, puis enferme la créature et met le feu à sa maison, oubliant ses domestiques. Il conclut qu'il doit se tuer.",
      points: [
        "L'angoisse devient une certitude.",
        "La volonté du narrateur est prisonnière.",
        "La fin reste ouverte : le Horla est-il mort, a-t-il existé ?",
      ],
    },
  ],
  quiz: [
    {
      question: "Quel navire le narrateur salue-t-il le 8 mai ?",
      options: ["Un trois-mâts brésilien", "Un vapeur anglais", "Une barque de pêche"],
      answer: 0,
      page: 2,
      proof: `venait un superbe *trois-mats brésilien*`,
    },
    {
      question: "Qu'éprouve-t-il à partir du 16 mai ?",
      options: ["Une grande joie", "La fièvre et le pressentiment d'un danger", "Une douleur à la jambe"],
      answer: 1,
      page: 3,
      proof: `cette sensation affreuse d'un *danger menaçant*`,
    },
    {
      question: "Que fait-il dans son cauchemar ?",
      options: ["Il se noie", "Il tombe d'une tour", "Quelqu'un le prend au cou pour l'étrangler"],
      answer: 2,
      page: 3,
      proof: `me prend le cou entre ses mains et serre... serre... de toute sa force pour *m'étrangler*.`,
    },
    {
      question: "Quel lieu visite-t-il avant de revenir le 2 juillet ?",
      options: ["Le mont Saint-Michel", "Lourdes", "La ville de Chartres"],
      answer: 0,
      page: 4,
      proof: `J'ai visité le *mont Saint-Michel* que je ne connaissais pas.`,
    },
    {
      question: "Quel exemple le moine donne-t-il d'une chose réelle qu'on ne voit pas ?",
      options: ["La mer", "Le vent", "La nuit"],
      answer: 1,
      page: 5,
      proof: `voici le vent, qui est la *plus grande force de la nature*`,
    },
    {
      question: "Qu'est-ce qui est vide à son réveil le 5 juillet ?",
      options: ["Sa bourse", "Son verre de vin", "Sa carafe d'eau"],
      answer: 2,
      page: 6,
      proof: `ma *carafe*. Je la soulevai`,
    },
    {
      question: "Que place-t-il sur sa table pour faire une expérience ?",
      options: ["Du vin, du lait, de l'eau, du pain et des fraises", "Des pièces d'or", "Une lettre"],
      answer: 0,
      page: 6,
      proof: `j'ai placé sur ma table *du vin, du lait, de l'eau, du pain et*`,
    },
    {
      question: "Qu'est-ce qui disparaît ?",
      options: ["Le vin et le pain", "L'eau et le lait", "Les fraises"],
      answer: 1,
      page: 6,
      proof: `On avait bu *toute l'eau! on avait bu tout le lait!*`,
    },
    {
      question: "Où part-il le 12 juillet ?",
      options: ["À Rouen", "Au Brésil", "À Paris"],
      answer: 2,
      page: 6,
      proof: `_12 juillet_.--*Paris*.`,
    },
    {
      question: "Qui endort la cousine du narrateur ?",
      options: ["Le docteur Parent", "Un moine", "Le serrurier"],
      answer: 0,
      page: 8,
      proof: `Le *docteur Parent* lui dit`,
    },
    {
      question: "Que vient-elle demander le lendemain matin ?",
      options: ["Une photographie", "Cinq mille francs", "La clef de la maison"],
      answer: 1,
      page: 9,
      proof: `J'ai besoin, absolument besoin, de *cinq mille francs*.`,
    },
    {
      question: "Qu'observe-t-il dans le jardin le 6 août ?",
      options: ["Une ombre sur le mur", "Un chien noir", "Une rose cueillie par une main invisible"],
      answer: 2,
      page: 11,
      proof: `je vis distinctement, tout près de moi, la tige d'une de ces roses se plier, comme si *une* *main invisible*`,
    },
    {
      question: "Qu'est-ce qui lui arrive le 14 août ?",
      options: ["Sa volonté est commandée par un autre", "Il perd la vue", "Il se marie"],
      answer: 0,
      page: 13,
      proof: `*Quelqu'un possède mon âme et la gouverne!*`,
    },
    {
      question: "Que voit-il se produire avec son livre ?",
      options: ["Il brûle", "Ses pages tournent seules", "Il disparaît"],
      answer: 1,
      page: 14,
      proof: `il me sembla qu'une page du livre resté ouvert sur ma table venait de *tourner toute seule*.`,
    },
    {
      question: "D'où vient, selon lui, l'être invisible ?",
      options: ["Du mont Saint-Michel", "De Paris", "Du navire brésilien"],
      answer: 2,
      page: 15,
      proof: `L'Être était *dessus, venant de là-bas*`,
    },
    {
      question: "Quel nom donne-t-il à cet être ?",
      options: ["Le Horla", "Le Rôdeur", "L'Invisible"],
      answer: 0,
      page: 15,
      proof: `J'ai entendu... *le Horla*... c'est lui`,
    },
    {
      question: "Que se passe-t-il devant son miroir ?",
      options: ["Le miroir se brise", "Il ne se voit plus", "Il voit le moine"],
      answer: 1,
      page: 16,
      proof: `*je ne me vis pas dans ma glace!*`,
    },
    {
      question: "Que commande-t-il au serrurier ?",
      options: ["Une cage", "Un coffre", "Des persiennes et une porte de fer"],
      answer: 2,
      page: 17,
      proof: `*persiennes de fer*`,
    },
    {
      question: "Qui a-t-il oublié dans la maison en feu ?",
      options: ["Ses domestiques", "Sa cousine", "Son médecin"],
      answer: 0,
      page: 17,
      proof: `J'avais oublié *mes domestiques!*`,
    },
    {
      question: "Quelle est sa dernière conclusion ?",
      options: ["Il est guéri", "Il faut qu'il se tue", "Il partira au Brésil"],
      answer: 1,
      page: 18,
      proof: `il va donc falloir que *je me tue* moi!`,
    },
  ],
  quotes: [
    { start: "D'où viennent ces influences mystérieuses", end: "qui changent en découragement notre bonheur", page: 2, theme: "Angoisse", use: "La question de départ du journal." },
    { start: "Comme il est profond,", end: "ce mystère de l'Invisible!", page: 2, theme: "Invisible", use: "Pour annoncer le thème." },
    { start: "j'attends le sommeil", end: "comme on attendrait le bourreau.", page: 3, theme: "Angoisse", use: "Pour la peur de la nuit." },
    { start: "Est-ce que nous voyons la cent-millième partie", end: "de ce qui existe?", page: 5, theme: "Invisible", use: "L'argument du moine." },
    { start: "Je deviens fou.", end: "On a encore bu toute ma carafe cette nuit", page: 6, theme: "Folie", use: "Pour le doute sur sa raison." },
    { start: "Quand nous sommes seuls longtemps,", end: "nous peuplons le vide de fantômes.", page: 7, theme: "Folie", use: "L'explication rationnelle, avant la rechute." },
    { start: "Quelqu'un possède mon âme", end: "et la gouverne!", page: 13, theme: "Possession", use: "Pour la perte de volonté." },
    { start: "A présent, je sais, je devine.", end: "Le règne de l'homme est fini.", page: 15, theme: "Le Horla", use: "La grande peur : un successeur de l'homme." },
    { start: "Elle était vide, claire,", end: "profonde, pleine de lumière!", page: 16, theme: "Le Horla", use: "Pour la scène du miroir." },
    { start: "Après l'homme", end: "le Horla.", page: 18, theme: "Le Horla", use: "La formule finale." },
  ],
  oral: [
    {
      question: "Le narrateur est-il fou ?",
      hints: [
        { label: "Les symptômes", text: "Fièvre, cauchemars.", page: 3 },
        { label: "La lucidité", text: "Il s'analyse.", page: 12 },
        { label: "Les faits", text: "La rose, les pages.", page: 11 },
      ],
    },
    {
      question: "Comment le fantastique s'installe-t-il ?",
      hints: [
        { label: "Le quotidien", text: "Une maison, un jardin.", page: 2 },
        { label: "La légende", text: "Le mont Saint-Michel.", page: 5 },
        { label: "La science", text: "L'hypnose.", page: 7 },
      ],
    },
    {
      question: "Quel rôle joue la forme du journal ?",
      hints: [
        { label: "Les dates", text: "On suit la montée de l'angoisse.", page: 3 },
        { label: "La rupture", text: "Les phrases se brisent.", page: 15 },
        { label: "La fin", text: "Aucune réponse après la dernière ligne.", page: 18 },
      ],
    },
    {
      question: "Que dit la nouvelle de la place de l'homme ?",
      hints: [
        { label: "Nos sens", text: "Ils sont limités.", page: 2 },
        { label: "Le successeur", text: "Un être plus fort.", page: 15 },
        { label: "Le miroir", text: "L'homme s'efface.", page: 16 },
      ],
    },
  ],
  sheet: {
    story:
      "Dans son journal, un homme raconte comment un être invisible, le Horla, boit son eau puis s'empare de sa volonté. Pour le détruire, il brûle sa maison, sans être sûr de l'avoir tué.",
    people: [
      { name: "Le narrateur", text: "bourgeois aisé vivant près de Rouen" },
      { name: "Le Horla", text: "l'être invisible qu'il croit sentir" },
      { name: "Le moine", text: "au mont Saint-Michel, il parle de ce qu'on ne voit pas" },
      { name: "Mme Sablé", text: "la cousine hypnotisée" },
      { name: "Le docteur Parent", text: "il pratique la suggestion" },
    ],
    themes: [
      { name: "Le fantastique", text: "on hésite entre folie et surnaturel" },
      { name: "La folie", text: "un homme lucide qui doute de lui" },
      { name: "L'invisible", text: "les limites de nos sens" },
      { name: "La possession", text: "perdre sa propre volonté" },
    ],
    quotes: [2, 3, 4, 6, 7],
    passages: [
      { name: "Le navire brésilien", page: 2 },
      { name: "La carafe", page: 6 },
      { name: "La rose", page: 11 },
      { name: "Le miroir", page: 16 },
      { name: "L'incendie", page: 18 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Le contexte",
        paragraphs: [
          "Maupassant publie cette version en 1887 ; une première version, plus courte, avait paru en 1886.",
          "À l'époque, l'hypnose et les maladies nerveuses passionnent les savants. La nouvelle cite l'école de Nancy.",
        ],
      },
      {
        title: "La structure",
        paragraphs: [
          "Un journal de mai à septembre. Les accalmies (le voyage, Paris) sont suivies de rechutes plus fortes.",
          "La montée va du malaise au cauchemar, puis à la preuve, à la possession et enfin à la destruction.",
        ],
      },
      {
        title: "L'écriture",
        paragraphs: [
          "La première personne enferme le lecteur dans la conscience du narrateur : personne ne confirme ni ne contredit.",
          "Les questions, les répétitions et les points de suspension miment la panique.",
          "Le vocabulaire scientifique donne du poids à l'incroyable.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Le texte ne tranche pas : c'est la définition même du fantastique, l'hésitation entre une explication naturelle et une explication surnaturelle.",
        ],
      },
    ],
    passages: [
      {
        title: "Une belle journée",
        page: 2,
        quote: "Quelle journée admirable!",
        comment:
          "Le début est heureux et ancré dans un paysage réel. Ce bonheur rend la suite plus inquiétante ; le navire salué en passant aura son importance.",
      },
      {
        title: "La carafe vide",
        page: 6,
        quote: "Elle était vide complètement!",
        comment:
          "Un objet banal devient une preuve. L'exclamation répétée montre une raison qui vacille.",
      },
      {
        title: "La fleur cueillie",
        page: 11,
        quote: "Je ne puis plus douter...",
        comment:
          "En plein soleil, hors du sommeil, le narrateur voit. Le fantastique sort de la nuit.",
      },
      {
        title: "Le miroir",
        page: 16,
        quote: "Mon image n'était pas dedans... et j'étais en face, moi!",
        comment:
          "La présence invisible efface le reflet : l'identité même du narrateur est menacée.",
      },
      {
        title: "La dernière phrase",
        page: 18,
        quote: "il n'est pas mort...",
        comment:
          "La destruction de la maison n'a rien réglé. La seule issue envisagée est terrible, et le doute demeure.",
      },
    ],
    questions: [
      {
        question: "En quoi Le Horla est-il un récit fantastique ?",
        plan: [
          "Un cadre réaliste.",
          "Des faits inexplicables qui s'accumulent.",
          "Une hésitation jamais levée entre folie et surnaturel.",
        ],
      },
      {
        question: "La science aide-t-elle le narrateur ?",
        plan: [
          "Le médecin prescrit des remèdes sans effet.",
          "L'hypnose prouve qu'une volonté peut être dominée.",
          "La science nourrit la peur au lieu de la calmer.",
        ],
      },
      {
        question: "Comment l'angoisse progresse-t-elle ?",
        plan: [
          "Malaise et cauchemars.",
          "Preuves matérielles.",
          "Perte de soi et destruction.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
