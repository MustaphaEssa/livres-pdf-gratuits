// Flaubert, « Un cœur simple » (1877) : PDF du site, texte de l'édition Conard (1910), sans accents sur certaines capitales.
import type { StudyPath } from "./study-paths";

export const UN_COEUR_SIMPLE: StudyPath = {
  bookSlug: "un-coeur-simple",
  title: "Un cœur simple",
  author: "Gustave Flaubert",
  year: 1877,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "Le conte réaliste",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "Un cœur simple de Flaubert : résumé, quiz et analyse",
  metaDescription:
    "Un cœur simple partie par partie : résumé, quiz de 20 questions avec la page, citations, analyse, questions d'oral et fiche à imprimer.",
  lead: "Suivez Félicité, servante à Pont-l'Évêque pendant un demi-siècle, de son premier amour à sa dernière vision. Chaque réponse renvoie à la bonne page du livre.",
  unit: { one: "Partie", many: "Parties" },
  chapterPages: [2, 3, 9, 17, 22],
  lastPage: 23,
  parts: [
    {
      title: "Le portrait de la servante",
      from: 1,
      to: 1,
      summary:
        "Félicité sert Mme Aubain, une veuve de Pont-l'Évêque, depuis un demi-siècle. Pour cent francs par an, elle fait tout dans la maison. Flaubert décrit les pièces, les meubles, puis la servante : économe, pieuse, silencieuse, sans âge.",
      points: [
        "Le récit commence par la fin : on sait déjà qu'elle restera toute sa vie.",
        "La maison, avec son salon fermé, garde le souvenir d'un temps plus riche.",
        "Félicité est vue de l'extérieur, presque comme une machine.",
      ],
    },
    {
      title: "L'amour déçu et la vie chez Mme Aubain",
      from: 2,
      to: 2,
      summary:
        "Orpheline, battue, Félicité rencontre Théodore, qui la trompe et épouse une riche veuve pour échapper à l'armée. Elle part et entre chez Mme Aubain. Elle s'attache aux enfants, Paul et Virginie, les sauve d'un taureau et découvre la mer à Trouville, où elle retrouve une sœur.",
      points: [
        "Le chagrin d'amour est raconté en quelques lignes.",
        "Face au taureau, elle est courageuse sans le savoir.",
        "Elle donne son affection à tous ceux qu'elle rencontre, même à ceux qui en profitent.",
      ],
    },
    {
      title: "Les deuils",
      from: 3,
      to: 3,
      summary:
        "Félicité découvre la religion en accompagnant Virginie au catéchisme. Puis elle perd ceux qu'elle aime : son neveu Victor, marin, meurt au loin ; Virginie meurt au couvent. Des années plus tard, devant les affaires de la petite, maîtresse et servante s'embrassent. Félicité reçoit enfin un perroquet.",
      points: [
        "Les deux morts se répondent : celle du neveu pauvre et celle de la fille riche.",
        "Devant le chapeau de Virginie, la différence de classe disparaît un instant.",
        "Le perroquet vient d'Amérique, comme le souvenir de Victor.",
      ],
    },
    {
      title: "Loulou",
      from: 4,
      to: 4,
      summary:
        "Le perroquet Loulou devient la compagnie de Félicité, qui perd peu à peu l'ouïe. Il meurt ; elle le fait empailler et finit par le confondre avec le Saint-Esprit. Mme Aubain meurt à son tour, la maison se vide. Vieille et malade, Félicité offre Loulou pour le reposoir de la Fête-Dieu.",
      points: [
        "Son monde se réduit : elle n'entend plus que l'oiseau.",
        "L'image du Saint-Esprit et celle du perroquet se mélangent.",
        "Elle donne « sa seule richesse » avant de mourir.",
      ],
    },
    {
      title: "La mort de Félicité",
      from: 5,
      to: 5,
      summary:
        "La procession de la Fête-Dieu traverse la ville et s'arrête dans la cour. Pendant que l'encens monte dans sa chambre, Félicité meurt doucement. Elle croit voir un perroquet immense dans le ciel.",
      points: [
        "Dehors la fête, dedans l'agonie : les deux scènes avancent ensemble.",
        "Les sens dominent : odeurs, sons, couleurs.",
        "Flaubert ne dit pas s'il faut sourire ou être ému.",
      ],
    },
  ],
  quiz: [
    { question: "Combien Félicité gagne-t-elle par an ?", options: ["Cent francs", "Cinq cents francs", "Mille francs"], answer: 0, proof: "*Pour cent francs par an*, elle faisait la cuisine et le ménage", page: 2 },
    { question: "Comment Flaubert juge-t-il Mme Aubain dès le début ?", options: ["Généreuse", "Peu agréable", "Drôle"], answer: 1, proof: "qui cependant *n'était pas une personne agréable*.", page: 2 },
    { question: "À quoi la servante ressemble-t-elle ?", options: ["À une statue", "À une religieuse", "À une femme en bois"], answer: 2, proof: "semblait *une femme en bois*, fonctionnant d'une manière automatique.", page: 3 },
    { question: "Pourquoi est-elle chassée de sa première ferme ?", options: ["Pour un vol qu'elle n'a pas commis", "Parce qu'elle est malade", "Parce qu'elle a fui"], answer: 0, proof: "fut chassée pour un vol de trente sols, *qu'elle n'avait pas commis*.", page: 3 },
    { question: "Pourquoi Théodore épouse-t-il une autre femme ?", options: ["Par amour", "Pour éviter l'armée", "Pour obéir à son père"], answer: 1, proof: "*Pour se garantir de la conscription*, Théodore avait épousé une vieille femme très riche", page: 4 },
    { question: "Comment s'appellent les enfants de Mme Aubain ?", options: ["Victor et Nastasie", "Théodore et Félicité", "Paul et Virginie"], answer: 2, proof: "*Paul et Virginie*, l'un âgé de sept ans, l'autre de quatre à peine", page: 5 },
    { question: "Quel animal attaque la famille dans la prairie ?", options: ["Un taureau", "Un chien", "Un cheval"], answer: 0, proof: "*C'était un taureau*, que cachait le brouillard.", page: 6 },
    { question: "Comment Félicité retient-elle l'animal ?", options: ["Avec un bâton", "En lui jetant de la terre dans les yeux", "En criant seulement"], answer: 1, proof: "elle arrachait à deux mains des plaques de terre *qu'elle lui jetait dans les yeux*.", page: 6 },
    { question: "Qui Félicité retrouve-t-elle à Trouville ?", options: ["Son père", "Théodore", "Une sœur"], answer: 2, proof: "Elle avait *retrouvé une soeur*", page: 8 },
    { question: "Que fait Félicité à la messe, quant aux dogmes ?", options: ["Elle n'y comprend rien", "Elle pose des questions", "Elle les récite"], answer: 0, proof: "Quant aux dogmes, *elle n'y comprenait rien*", page: 9 },
    { question: "Que demande-t-elle à Bourais devant la carte ?", options: ["Le prix du voyage", "La maison de Victor", "Le nom de la mer"], answer: 1, proof: "elle le pria de lui montrer *la maison où demeurait Victor*.", page: 12 },
    { question: "De quoi Victor meurt-il ?", options: ["D'un naufrage", "D'une bagarre", "D'avoir été trop saigné, pour la fièvre jaune"], answer: 2, proof: "On l'avait *trop saigné à l'hôpital, pour la fièvre jaune*.", page: 13 },
    { question: "Que garde Félicité de Virginie morte ?", options: ["Une mèche de cheveux", "Son livre de messe", "Une lettre"], answer: 0, proof: "Félicité en coupa *une grosse mèche*", page: 14 },
    { question: "Que se passe-t-il devant le petit chapeau ?", options: ["Mme Aubain le jette", "Les deux femmes s'embrassent", "Félicité s'évanouit"], answer: 1, proof: "la maîtresse ouvrit ses bras, *la servante s'y jeta*", page: 16 },
    { question: "Que rappelle à Félicité le mot « Amérique » ?", options: ["Son père", "Mme de Larsonnière", "Victor"], answer: 2, proof: "car il venait d'Amérique; et *ce mot lui rappelait Victor*", page: 16 },
    { question: "Quel seul bruit Félicité entend-elle encore ?", options: ["La voix du perroquet", "Les cloches", "La voix de Paul"], answer: 0, proof: "Un seul bruit arrivait maintenant à ses oreilles, *la voix du perroquet*.", page: 18 },
    { question: "À quoi trouve-t-elle que le Saint-Esprit ressemble ?", options: ["À une colombe", "Au perroquet", "À Virginie"], answer: 1, proof: "et observa qu'il avait *quelque chose du perroquet*.", page: 20 },
    { question: "Quelle rente Mme Aubain lui laisse-t-elle ?", options: ["Cent francs", "Mille francs", "Trois cent quatre-vingts francs"], answer: 2, proof: "Elle avait une rente de *trois cent quatre-vingts francs*, léguée par sa maîtresse.", page: 21 },
    { question: "À qui demande-t-elle pardon avant de mourir ?", options: ["À Fabu, qu'elle soupçonnait", "À Paul", "Au curé"], answer: 0, proof: "*Pardonnez-moi*, dit-elle avec un effort pour étendre le bras, je croyais que c'était vous qui l'aviez tué!", page: 22 },
    { question: "Que croit-elle voir en mourant ?", options: ["Virginie", "Un perroquet gigantesque", "La mer"], answer: 1, proof: "elle crut voir, dans les cieux entr'ouverts, *un perroquet gigantesque*", page: 23 },
  ],
  quotes: [
    { start: "Pendant un demi-siècle, les bourgeoises de Pont l'Evêque", end: "envièrent à Mme Aubain sa servante Félicité.", theme: "Servitude", use: "Pour la première phrase : toute une vie au service des autres.", page: 2 },
    { start: "Elle avait eu, comme une autre,", end: "son histoire d'amour.", theme: "Amour", use: "Pour le ton simple et un peu ironique du narrateur.", page: 3 },
    { start: "Félicité n'en tira aucun orgueil,", end: "ne se doutant même pas qu'elle eût rien fait d'héroïque.", theme: "Bonté", use: "Pour montrer une bonté qui s'ignore.", page: 6 },
    { start: "avec l'imagination que donnent les vraies tendresses,", end: "il lui sembla qu'elle était elle-même cette enfant", theme: "Amour", use: "Pour sa capacité à vivre par les autres.", page: 9 },
    { start: "Ça ne leur fait rien,", end: "à eux!", theme: "Inégalité", use: "Pour la seule plainte de Félicité après la mort de Victor.", page: 13 },
    { start: "elles s'étreignirent, satisfaisant leur douleur", end: "dans un baiser qui les égalisait.", theme: "Inégalité", use: "Pour le moment où maîtresse et servante sont égales.", page: 16 },
    { start: "La bonté de son coeur", end: "se développa.", theme: "Bonté", use: "Pour montrer que le malheur ne la rend pas amère.", page: 16 },
    { start: "Le petit cercle de ses idées", end: "se rétrécit encore", theme: "Solitude", use: "Pour l'isolement de la vieillesse.", page: 18 },
    { start: "Félicité la pleura,", end: "comme on ne pleure pas les maîtres.", theme: "Servitude", use: "Pour un dévouement plus fort que la condition sociale.", page: 20 },
    { start: "elle crut voir, dans les cieux entr'ouverts,", end: "un perroquet gigantesque, planant au-dessus de sa tête.", theme: "Foi", use: "Pour la dernière image, à la fois belle et étrange.", page: 23 },
  ],
  oral: [
    {
      question: "Flaubert se moque-t-il de Félicité ?",
      hints: [
        { label: "La naïveté.", text: "Elle cherche la maison de Victor sur la carte.", page: 12 },
        { label: "Le courage.", text: "Elle tient tête au taureau sans s'en vanter.", page: 6 },
        { label: "La fin.", text: "Sa vision est bizarre, mais sa mort est douce.", page: 23 },
      ],
    },
    {
      question: "Quelle place l'amour tient-il dans sa vie ?",
      hints: [
        { label: "L'amour trahi.", text: "Théodore l'abandonne pour une femme riche.", page: 4 },
        { label: "L'amour maternel.", text: "Victor et Virginie ont pour elle la même importance.", page: 12 },
        { label: "L'amour reporté.", text: "Le perroquet est presque un fils.", page: 18 },
      ],
    },
    {
      question: "Comment le récit montre-t-il l'inégalité sociale ?",
      hints: [
        { label: "Le mépris.", text: "Mme Aubain hausse les épaules quand on parle de Victor.", page: 12 },
        { label: "L'égalité d'un instant.", text: "Le baiser devant l'armoire.", page: 16 },
        { label: "L'héritage.", text: "La maison se vide, Félicité reste seule.", page: 21 },
      ],
    },
    {
      question: "Pourquoi un perroquet ?",
      hints: [
        { label: "Le souvenir.", text: "Il vient d'Amérique, comme les lettres qu'elle attendait.", page: 16 },
        { label: "La parole.", text: "Il répète trois phrases, et elle lui répond.", page: 18 },
        { label: "Le sacré.", text: "Elle l'associe au Saint-Esprit.", page: 20 },
      ],
    },
  ],
  sheet: {
    story:
      "Félicité, servante de Mme Aubain à Pont-l'Évêque, perd tour à tour son fiancé, son neveu Victor, la petite Virginie, son perroquet Loulou et sa maîtresse. Elle continue d'aimer. Elle meurt pendant la Fête-Dieu en croyant voir un perroquet géant dans le ciel.",
    people: [
      { name: "Félicité", text: "servante dévouée, pauvre et sans instruction" },
      { name: "Mme Aubain", text: "veuve, maîtresse froide" },
      { name: "Virginie", text: "fille de Mme Aubain, morte au couvent" },
      { name: "Paul", text: "fils dépensier" },
      { name: "Victor", text: "neveu marin de Félicité" },
      { name: "Loulou", text: "le perroquet, vivant puis empaillé" },
    ],
    themes: [
      { name: "La bonté", text: "aimer sans rien attendre" },
      { name: "La perte", text: "une suite de deuils" },
      { name: "L'inégalité", text: "maîtresse et servante" },
      { name: "La foi", text: "une religion simple, par les images" },
    ],
    quotes: [0, 2, 5, 8, 9],
    passages: [
      { name: "Le taureau", page: 6 },
      { name: "L'annonce de la mort de Victor", page: 12 },
      { name: "L'armoire de Virginie", page: 16 },
      { name: "La mort de Félicité", page: 23 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "« Un cœur simple » ouvre le recueil « Trois contes », publié en 1877. C'est l'un des derniers livres de Flaubert, vingt ans après « Madame Bovary ».",
          "L'action se passe en Normandie, entre Pont-l'Évêque, Trouville et Honfleur, des lieux que l'auteur connaît bien. L'histoire suit la première moitié du XIXe siècle, mais la politique reste au loin : la révolution de Juillet tient en une phrase.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Cinq parties racontent toute une vie. La première est un portrait, la dernière une agonie ; au milieu, les pertes se suivent : Théodore, Victor, Virginie, Loulou, Mme Aubain.",
          "Le rythme change beaucoup. Des années passent en quelques lignes, puis une scène est racontée lentement, comme la course vers Honfleur ou la visite de l'armoire.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Le narrateur ne donne presque jamais son avis. Il place des faits et des objets, et laisse le lecteur juger : le chapeau mangé de vermine dit plus que de longues phrases sur le chagrin.",
          "Le style indirect libre fait entendre les pensées des personnages sans guillemets ni « elle pensa que ».",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Le titre peut se lire de deux façons : un cœur pur, ou une personne peu intelligente. Toute la nouvelle joue entre ces deux sens.",
          "On peut comparer Félicité et Emma Bovary : Emma rêve d'une autre vie et n'aime pas la sienne ; Félicité n'a rien et donne tout.",
        ],
      },
    ],
    passages: [
      { title: "Un portrait mécanique", quote: "toujours silencieuse, la taille droite et les gestes mesurés", comment: "Le portrait retient l'allure, pas les sentiments : c'est ainsi que les bourgeoises la voient.", page: 3 },
      { title: "Le départ de Victor", quote: "il faisait une tache noire qui pâlissait toujours, s'enfonça, disparut.", comment: "Les trois verbes éloignent le bateau par étapes. On comprend avant elle que Victor ne reviendra pas.", page: 11 },
      { title: "La lessive après la nouvelle", quote: "les coups forts qu'elle donnait s'entendaient dans les autres jardins à côté.", comment: "Flaubert ne parle pas de douleur : les coups de battoir la font entendre.", page: 13 },
      { title: "Toute une vie en une phrase", quote: "la misère de son enfance, la déception du premier amour, le départ de son neveu, la mort de Virginie", comment: "L'énumération résume le conte. La suite compare ces souvenirs à une marée.", page: 19 },
      { title: "La chambre", quote: "avait l'air tout à la fois d'une chapelle et d'un bazar", comment: "Le sacré et le bric-à-brac sont mis au même niveau, avec tendresse et ironie.", page: 19 },
      { title: "Le dernier souffle", quote: "comme une fontaine s'épuise, comme un écho disparaît", comment: "Deux comparaisons calmes ralentissent la phrase, comme le cœur ralentit.", page: 23 },
    ],
    questions: [
      { question: "Félicité est-elle une héroïne ?", plan: ["Une vie ordinaire, sans gloire.", "Des actes de courage et de bonté.", "Une héroïne que personne ne voit, sauf le lecteur."] },
      { question: "La fin du conte est-elle religieuse ou ironique ?", plan: ["Une mort paisible, pendant une fête chrétienne.", "Un perroquet à la place du Saint-Esprit.", "Un mélange que Flaubert laisse ouvert."] },
      { question: "En quoi ce conte est-il réaliste ?", plan: ["Des lieux et des dates précis.", "Le poids de l'argent et des objets.", "Une écriture qui montre sans juger."] },
    ],
  },
  checked: "2027-01-01",
};
