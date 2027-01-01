// Françoise de Graffigny, « Lettres d'une Péruvienne », première édition (1747), transcription relue sur Wikisource,
// orthographe modernisée par nos soins. Les ajouts de 1752 (introduction historique, lettres XXVIII, XXIX, XXX et XXXIV) ne sont pas dans ce PDF.
import type { StudyPath } from "./study-paths";

export const LETTRES_PERUVIENNE: StudyPath = {
  bookSlug: "lettres-d-une-peruvienne-francoise-de-graffigny",
  title: "Lettres d'une Péruvienne",
  author: "Françoise de Graffigny",
  year: 1747,
  exam: "Bac de français 2027",
  theme: "« Un nouvel univers s'est offert à mes yeux »",
  source: {
    label: "programme de français 2027 (Bulletin officiel)",
    url: "https://www.education.gouv.fr/bo/2025/Hebdo30/MENE2518792N",
  },
  metaTitle: "Lettres d'une Péruvienne : résumé, quiz et analyse (bac 2027)",
  metaDescription:
    "Graffigny au bac 2027 : résumé des lettres, quiz de 20 questions avec la page, citations à apprendre, analyse, questions d'oral et fiche à imprimer.",
  lead: "Zilia, jeune Péruvienne enlevée de son pays, découvre la France et la juge. Attention : notre PDF donne la première édition (1747, 38 lettres). Le bac demande aussi les ajouts de 1752 : l'introduction historique et les lettres 28, 29, 30 et 34. Lisez-les dans votre édition de classe, où les numéros changent à partir de la lettre 28.",
  unit: { one: "Lettre", many: "Lettres" },
  chapterPages: [3, 4, 7, 8, 10, 11, 12, 12, 13, 14, 15, 17, 19, 21, 22, 23, 24, 25, 26, 27, 29, 30, 31, 34, 35, 36, 38, 40, 41, 43, 44, 45, 49, 49, 50, 51, 52, 53],
  lastPage: 54,
  parts: [
    {
      title: "L'enlèvement",
      from: 1,
      to: 2,
      summary:
        "Le jour où elle doit épouser Aza, l'Inca, Zilia est enlevée par des soldats espagnols dans le Temple du Soleil. Prisonnière, elle raconte son malheur à Aza en nouant des quipos, des cordons de couleur. Elle se souvient de leur rencontre et lui dit de se méfier des Espagnols.",
      points: [
        "Les « sauvages » ne sont pas ceux qu'on croit : ce sont les Européens.",
        "Zilia écrit pour garder un lien avec celui qu'elle aime.",
        "Grâce à Aza, elle a étudié, ce qui est rare pour une femme de son pays.",
      ],
    },
    {
      title: "La maison flottante",
      from: 3,
      to: 9,
      summary:
        "Zilia est mise sur un bateau, sans comprendre ce que c'est. Après un combat, elle passe aux mains des Français. Malade et désespérée, elle veut mourir. Déterville, qui commande, la soigne avec respect. Il lui fait voir la terre et lui apprend ses premiers mots de français.",
      points: [
        "Zilia décrit ce qu'elle ne sait pas nommer : le lecteur devine l'objet.",
        "Elle se trompe souvent : elle croit arriver dans l'empire d'Aza.",
        "Déterville est amoureux. Elle ne le voit pas, nous oui.",
      ],
    },
    {
      title: "L'arrivée en France",
      from: 10,
      to: 12,
      summary:
        "Dans la première ville, Zilia découvre le miroir, les beaux habits et les regards moqueurs. Puis elle part en carrosse vers Paris. Pendant le voyage, la campagne et les bois la remplissent de joie.",
      points: [
        "Chaque objet banal redevient étonnant.",
        "On la regarde comme une curiosité, mais elle aussi observe.",
        "La nature lui donne un bonheur vrai, sans mensonge.",
      ],
    },
    {
      title: "Paris, ses spectacles et ses manières",
      from: 13,
      to: 17,
      summary:
        "Zilia habite chez la mère de Déterville, qui l'accueille froidement. Céline, la sœur, devient son amie. On rit d'elle dans les salons. Elle voit une tragédie, qu'elle trouve cruelle, puis un spectacle de chants et de danses, qui lui plaît. Ses quipos sont presque finis : elle apprend à écrire.",
      points: [
        "La politesse française lui paraît souvent fausse.",
        "La musique parle à tous, même sans connaître la langue.",
        "La fin des quipos est vécue comme une deuxième séparation.",
      ],
    },
    {
      title: "Le couvent et la vérité",
      from: 18,
      to: 25,
      summary:
        "Zilia sait maintenant écrire et comprend enfin où elle est. Déterville est parti à la guerre ; elle vit avec Céline dans un couvent. Elle critique la misère, le pouvoir de l'argent et les vœux forcés. À son retour, Déterville lui dit son amour. Elle aime toujours Aza. Il lui apprend alors qu'Aza est vivant, en Espagne.",
      points: [
        "Comprendre la langue, c'est aussi perdre ses illusions.",
        "La critique devient sociale : l'argent, la religion, la famille.",
        "Déterville agit contre son propre intérêt : il est généreux.",
      ],
    },
    {
      title: "Le monde et la maison de Zilia",
      from: 26,
      to: 33,
      summary:
        "Zilia attend Aza. Elle retrouve les trésors du Temple, pris sur le bateau espagnol. Céline se marie. Dans les salons, Zilia voit la médisance, les duels et l'injustice faite aux femmes. Déterville et Céline lui offrent une surprise : une maison à la campagne, achetée avec la chaise d'or du Temple.",
      points: [
        "Le portrait des Français est drôle, mais sévère.",
        "Zilia montre que les hommes et les femmes ne sont pas jugés de la même façon.",
        "Avec la maison, elle obtient une vie indépendante.",
      ],
    },
    {
      title: "La trahison et la liberté",
      from: 34,
      to: 38,
      summary:
        "Déterville part à Malte pour laisser la place à Aza. Mais Aza arrive froid et changé : converti, il veut épouser une Espagnole. Zilia croit mourir de douleur. Elle se retire dans sa maison, lit et retrouve le calme. Déterville revient. Elle refuse de l'épouser et lui propose une amitié, l'étude et le plaisir d'exister.",
      points: [
        "Les dernières lettres ne sont plus écrites à Aza, mais à Déterville.",
        "Le roman ne finit ni par un mariage, ni par une mort.",
        "Zilia choisit elle-même sa vie : c'est la grande surprise de la fin.",
      ],
    },
  ],
  quiz: [
    { question: "Où Zilia se trouve-t-elle quand on l'enlève ?", options: ["Dans le Temple du Soleil", "Dans le palais d'Aza", "Dans un port"], answer: 0, proof: "Arrachée de la demeure sacrée, traînée ignominieusement *hors du Temple*", page: 4 },
    { question: "Qu'a-t-elle pu garder avec elle ?", options: ["Un bijou d'or", "Ses quipos", "Un portrait d'Aza"], answer: 1, proof: "je ne sais par quel heureux hasard *j'ai conservé mes Quipos*", page: 4 },
    { question: "Que cherchent surtout les soldats dans le Temple ?", options: ["Des armes", "Des livres", "De l'or"], answer: 2, proof: "ils arrachaient *jusqu'aux lames d'or* dont les murs étaient revêtus", page: 4 },
    { question: "Qu'est-ce qu'Aza a voulu pour Zilia ?", options: ["Qu'elle reçoive un savoir", "Qu'elle quitte le pays", "Qu'elle apprenne l'espagnol"], answer: 0, proof: "*ornassent mon entendement* de leurs sublimes connaissances", page: 5 },
    { question: "Qu'est-ce que la « maison flottante » ?", options: ["Une île", "Un bateau", "Un pont"], answer: 1, proof: "Je suis dans une de *ces maisons flottantes*, dont les Espagnols se sont servis pour atteindre jusqu'à nos malheureuses Contrées", page: 11 },
    { question: "Avec quel objet Déterville lui fait-il voir la terre ?", options: ["Une carte", "Un miroir", "Une longue-vue"], answer: 2, proof: "en me faisant regarder à travers *une espèce de canne percée*, il m'a fait voir la terre dans un éloignement", page: 13 },
    { question: "Quelle phrase Déterville lui fait-il répéter, sans qu'elle la comprenne ?", options: ["« Je vous aime »", "« Je vous remercie »", "« Je veux partir »"], answer: 0, proof: "dès que j'ai répété après lui, *oui, je vous aime*", page: 14 },
    { question: "Qui est la jeune personne habillée en Vierge du Soleil qu'elle court embrasser ?", options: ["Une amie du Pérou", "Son reflet dans un miroir", "Une statue"], answer: 1, proof: "Le Cacique m'a fait comprendre que *la figure que je voyais, était la mienne*", page: 15 },
    { question: "Comment appelle-t-elle le carrosse ?", options: ["Le char du Soleil", "La chaise d'or", "La cabane roulante"], answer: 2, proof: "me faire sortir tous les jours de *la cabane roulante* pour me laisser contempler à loisir les merveilles", page: 18 },
    { question: "Dans un salon, comment une femme réagit-elle en voyant Zilia ?", options: ["Elle éclate de rire", "Elle la salue", "Elle s'enfuit"], answer: 0, proof: "elle fit, en jetant les yeux sur moi, *un éclat de rire*", page: 21 },
    { question: "Pourquoi doit-elle apprendre à écrire avec une plume ?", options: ["Déterville l'y oblige", "Ses cordons sont presque finis", "Aza le lui demande"], answer: 1, proof: "Il me reste *si peu de Quipos*, mon cher Aza, qu'à peine j'ose en faire usage.", page: 23 },
    { question: "Pourquoi Madame Déterville veut-elle faire de Céline une religieuse ?", options: ["Pour la punir d'un vol", "Parce que Céline le désire", "Pour enrichir son fils aîné"], answer: 2, proof: "pour obliger Céline à prendre l'habit de Vierge, afin de *rendre son fils aîné plus riche*", page: 27 },
    { question: "Selon Zilia, que ne peut-on pas avoir en France sans or ?", options: ["Un morceau de terre", "Un ami", "Un maître à écrire"], answer: 0, proof: "Sans avoir de l'or, il est impossible d'*acquérir une portion de cette terre*", page: 28 },
    { question: "Quand elle dit « je vous aime » à Déterville, que veut-elle dire ?", options: ["Qu'elle veut l'épouser", "Qu'elle a pour lui de l'amitié", "Qu'elle oublie Aza"], answer: 1, proof: "que *l'amitié et la reconnaissance* m'attachent à vous", page: 32 },
    { question: "Où se trouve Aza quand elle reçoit enfin de ses nouvelles ?", options: ["Au Pérou", "À Malte", "À la cour d'Espagne"], answer: 2, proof: "que tu vis sans péril *à la Cour d'Espagne*", page: 35 },
    { question: "Qu'est devenue la chaise d'or de l'Inca ?", options: ["Une maison avec un jardin", "Un cadeau pour le roi", "Une statue du Soleil"], answer: 0, proof: "s'est *transformée en maison, en jardin, en terres*", page: 48 },
    { question: "Qu'est-ce qui oblige un homme à risquer sa vie en duel ?", options: ["Une dette", "Des paroles dites contre lui", "Un ordre du roi"], answer: 1, proof: "s'il apprend que cet autre *a tenu quelques discours contre lui*", page: 45 },
    { question: "Qui Aza veut-il épouser ?", options: ["Zilia", "Céline", "Une jeune Espagnole"], answer: 2, proof: "Séduit par les charmes d'*une jeune Espagnole*, prêt à s'unir à elle", page: 51 },
    { question: "Que propose Zilia à Déterville à la fin ?", options: ["Son amitié", "Le mariage", "De partir au Pérou"], answer: 0, proof: "tout ce que *l'amitié inspire de sentiments sont à vous*", page: 53 },
    { question: "Quel plaisir trop oublié célèbre-t-elle dans la dernière lettre ?", options: ["Le plaisir de voyager", "Le plaisir d'exister", "Le plaisir d'être riche"], answer: 1, proof: "*Le plaisir d'être* ; ce plaisir oublié, ignoré même de tant d'aveugles humains", page: 54 },
  ],
  quotes: [
    { start: "cette pensée si douce, ce bonheur si pur,", end: "je suis, je vis, j'existe", theme: "Le bonheur", use: "Pour montrer que Zilia trouve son bonheur en elle-même.", page: 54 },
    { start: "Heureuse la nation qui n'a que la nature pour guide,", end: "la vérité pour mobile et la vertu pour principe.", theme: "La critique", use: "Pour opposer le Pérou rêvé à la France des apparences.", page: 44 },
    { start: "Le bon sens sourit à leurs gentillesses", end: "et les remet froidement à leur place.", theme: "La satire", use: "Pour parler du ton moqueur de Zilia envers les Français.", page: 44 },
    { start: "L'intelligence des Langues", end: "serait-elle celle de l'âme ?", theme: "Le langage", use: "Pour montrer le lien entre parler et comprendre.", page: 14 },
    { start: "je serais restée dans le néant,", end: "où mon sexe est condamné.", theme: "Les femmes", use: "Pour parler de l'accès des femmes au savoir.", page: 5 },
    { start: "ces nœuds qui me semblaient être", end: "une chaîne de communication de mon cœur au tien", theme: "L'écriture", use: "Pour expliquer le rôle des quipos.", page: 25 },
    { start: "une portion de cette terre", end: "que la nature a donnée à tous les hommes", theme: "L'argent", use: "Pour parler de la critique de la propriété et des inégalités.", page: 28 },
    { start: "tout ce que je vois", end: "me ravit et m'enchante", theme: "La découverte", use: "Pour illustrer le parcours : un univers nouveau.", page: 18 },
    { start: "elle me paraît un univers", end: "plutôt qu'une habitation particulière", theme: "Le regard", use: "Pour montrer Paris vu par une étrangère.", page: 19 },
    { start: "fidèle à moi-même,", end: "je ne serai point parjure", theme: "La liberté", use: "Pour expliquer le refus d'épouser Déterville.", page: 53 },
  ],
  oral: [
    {
      question: "Comment le regard de Zilia rend-il la France étrange ?",
      hints: [
        { label: "Les objets", text: "Elle décrit sans nommer : miroir, longue-vue, carrosse.", page: 15 },
        { label: "Les gens", text: "Les Français sont appelés « Sauvages ».", page: 21 },
        { label: "L'effet", text: "Nous revoyons notre monde comme pour la première fois.", page: 18 },
      ],
    },
    {
      question: "Quelle critique de la société trouve-t-on dans ces lettres ?",
      hints: [
        { label: "L'argent", text: "Sans or, on ne peut ni vivre ni être respecté.", page: 28 },
        { label: "Les apparences", text: "On loue les présents, on critique les absents.", page: 43 },
        { label: "La justice", text: "Les hommes offensent les femmes sans être punis.", page: 45 },
      ],
    },
    {
      question: "Zilia est-elle une héroïne libre ?",
      hints: [
        { label: "Au début", text: "Elle est prisonnière et ne vit que pour Aza.", page: 3 },
        { label: "Le savoir", text: "Elle apprend la langue et l'écriture.", page: 23 },
        { label: "À la fin", text: "Elle refuse de nouvelles chaînes et choisit sa vie.", page: 53 },
      ],
    },
    {
      question: "Pourquoi avoir choisi la forme des lettres ?",
      hints: [
        { label: "L'émotion", text: "Zilia écrit sur le moment, avec ses peurs et ses joies.", page: 11 },
        { label: "L'erreur", text: "Elle se trompe, et le lecteur comprend avant elle.", page: 14 },
        { label: "Le silence", text: "Nous ne lisons presque jamais de réponse.", page: 34 },
      ],
    },
  ],
  sheet: {
    story:
      "Zilia, promise à l'Inca Aza, est enlevée par les Espagnols, puis recueillie par un Français, Déterville. En France, elle apprend la langue, observe et critique. Aza la trahit. Elle refuse d'épouser Déterville et choisit une vie libre, dans sa maison, avec l'étude et l'amitié.",
    people: [
      { name: "Zilia", text: "jeune Péruvienne, Vierge du Soleil, auteur des lettres" },
      { name: "Aza", text: "prince inca aimé de Zilia ; il finit par la trahir" },
      { name: "Déterville", text: "chevalier français, généreux, amoureux sans espoir" },
      { name: "Céline", text: "sœur de Déterville et amie de Zilia" },
      { name: "Madame Déterville", text: "mère dure, qui sacrifie ses enfants à l'aîné" },
    ],
    themes: [
      { name: "Le regard étranger", text: "il montre ce que l'habitude cache" },
      { name: "La langue", text: "des quipos à la plume, apprendre à dire" },
      { name: "La critique sociale", text: "argent, apparences, place des femmes" },
      { name: "La liberté", text: "une femme qui refuse le mariage" },
    ],
    quotes: [0, 1, 3, 4, 7],
    passages: [
      { name: "L'attaque du Temple", page: 4 },
      { name: "Le miroir", page: 15 },
      { name: "La critique de l'argent", page: 28 },
      { name: "Le refus et le plaisir d'être", page: 54 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Le roman paraît sans nom d'auteur en 1747 et connaît un grand succès. Françoise de Graffigny le reprend en 1752 : elle ajoute une introduction historique et de nouvelles lettres.",
          "L'avertissement reprend une question célèbre des « Lettres persanes » de Montesquieu (1721) : comment peut-on être Persan ? L'idée est la même : faire juger la France par un étranger. Mais ici, l'étranger est une femme, et elle est seule.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Dans ce PDF, les lettres 1 à 33 s'adressent à Aza et les cinq dernières à Déterville. Le changement de destinataire marque la fin d'un amour et le début d'une autre vie.",
          "Les lettres 1 à 17 sont nouées avec les quipos. Ensuite, Zilia écrit en français. Plus elle maîtrise la langue, plus sa critique devient précise.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Graffigny fait décrire sans nommer. Le bateau est une « maison flottante », la longue-vue une « canne percée ». Le lecteur joue à deviner, et le monde habituel devient neuf.",
          "Le style mélange deux tons : le cri de l'amour, avec ses exclamations, et la phrase nette du moraliste, qui juge en peu de mots.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "La fin a surpris les premiers lecteurs : beaucoup attendaient un mariage. Zilia garde sa maison, ses livres et son indépendance.",
          "Dans votre édition de classe, lisez la lettre 34 de 1752, sur l'éducation des femmes : elle complète la lettre 32 de ce PDF. Le Pérou du roman reste en partie imaginaire : il sert surtout à faire réfléchir sur la France.",
        ],
      },
    ],
    passages: [
      { title: "Qui sont les barbares ?", quote: "La ville du Soleil, livrée à la fureur d'une Nation barbare", comment: "Dès la première lettre, les mots sont renversés : ce sont les conquérants européens qui sont barbares.", page: 3 },
      { title: "Des sens qui trompent", quote: "l'usage des miens m'entraîne d'erreurs en erreurs", comment: "Zilia parle de ses sens. Voir ne suffit pas : il faut aussi comprendre la langue et les usages.", page: 14 },
      { title: "Le spectacle de la nature", quote: "semble nous rapprocher du Créateur de tant de merveilles", comment: "Devant la campagne, l'étonnement n'est plus une peur mais une joie.", page: 18 },
      { title: "Des écrivains mal payés", quote: "réduits à la triste nécessité de vendre leurs pensées", comment: "L'autrice, qui vit elle-même avec peu d'argent, glisse ici une plainte sur le sort des gens de lettres.", page: 30 },
      { title: "Des jouets brillants", quote: "du poids aux yeux, de la légèreté au tact, la surface coloriée, un intérieur informe", comment: "Les Français sont comparés à des jouets : beaux dehors, vides dedans. L'accumulation rend l'attaque plus vive.", page: 44 },
      { title: "Plus de chaînes", quote: "C'est en vain que vous vous flatteriez de faire prendre à mon cœur de nouvelles chaînes.", comment: "Le mot « chaînes » rappelle la prison du début. Cette fois, Zilia peut dire non.", page: 53 },
    ],
    questions: [
      { question: "En quoi la découverte d'un nouvel univers change-t-elle Zilia ?", plan: ["Un choc : la peur et les erreurs.", "Un apprentissage : la langue, l'écriture, l'observation.", "Une liberté : elle juge et choisit seule."] },
      { question: "Les Lettres d'une Péruvienne sont-elles surtout un roman d'amour ?", plan: ["Une passion qui guide presque toutes les lettres.", "Une critique de la société française.", "Le récit d'une femme qui devient indépendante."] },
      { question: "Pourquoi faire parler une étrangère pour critiquer la France ?", plan: ["Pour surprendre : son regard est neuf.", "Pour critiquer avec prudence et humour.", "Pour inviter le lecteur à douter de ses habitudes."] },
    ],
  },
  checked: "2027-01-01",
};
