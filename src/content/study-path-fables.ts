// La Fontaine, « Fables » : édition Garnier de 1868, les douze livres.
import type { StudyPath } from "./study-paths";

export const FABLES: StudyPath = {
  bookSlug: "fables-de-la-fontaine",
  title: "Fables",
  author: "Jean de La Fontaine",
  year: 1668,
  exam: "Collège et lycée",
  theme: "Récit et morale",
  metaTitle: "Fables de La Fontaine : réviser en classe",
  metaDescription:
    "Les Fables de La Fontaine livre par livre : planning de lecture, quiz de 20 questions avec la page, citations des morales, oral et fiche à imprimer.",
  lead: "Relisez les fables les plus étudiées, vérifiez que vous avez compris les morales et entraînez-vous à l'oral. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Livre", many: "Livres" },
  unitNames: ["Livre I", "Livre II", "Livre III", "Livre IV", "Livre V", "Livre VI", "Livre VII", "Livre VIII", "Livre IX", "Livre X", "Livre XI", "Livre XII"],
  chapterPages: [16, 26, 36, 45, 56, 65, 75, 87, 103, 114, 126, 133],
  lastPage: 151,
  parts: [
    {
      title: "Livre I : les grandes fables d'animaux",
      units: [1],
      summary:
        "Le premier livre réunit les fables les plus connues. Des animaux parlent et agissent comme des hommes : une cigale imprévoyante, un corbeau vaniteux, un loup qui préfère la liberté, un autre qui dévore un agneau.",
      points: [
        "La fable est un court récit en vers suivi ou précédé d'une morale.",
        "La Fontaine s'inspire d'Ésope et dédie le recueil au Dauphin.",
        "Le livre se ferme sur « Le Chêne et le Roseau ».",
      ],
    },
    {
      title: "Livres II et III : la ruse et le pouvoir",
      units: [2, 3],
      summary:
        "Le faible peut sauver le fort, comme le rat qui délivre le lion. La ruse l'emporte aussi sur la sottise : le meunier veut plaire à tout le monde, les grenouilles réclament un roi, le renard abandonne le bouc au fond du puits.",
      points: [
        "« On a souvent besoin d'un plus petit que soi. »",
        "Le meunier apprend qu'on ne peut pas contenter tout le monde.",
        "Les grenouilles regrettent d'avoir voulu changer de maître.",
      ],
    },
    {
      title: "Livres IV à VI : travail, avarice et patience",
      units: [4, 5, 6],
      summary:
        "Ces livres donnent des leçons de sagesse pratique : le travail est un trésor, l'avidité fait tout perdre, la constance vaut mieux que la vitesse.",
      points: [
        "Le laboureur fait croire à ses fils qu'un trésor est caché dans le champ.",
        "Le maître de la poule aux œufs d'or la tue et perd tout.",
        "La tortue gagne la course parce que le lièvre s'amuse.",
      ],
    },
    {
      title: "Livres VII à IX : la société et la cour",
      units: [7, 8, 9],
      summary:
        "Le second recueil (1678) devient plus politique et plus personnel. Les animaux malades de la peste montrent une justice injuste ; la laitière rêve ; le savetier préfère sa gaieté à l'argent ; deux pigeons apprennent le prix de l'amitié.",
      points: [
        "À la cour du lion, le plus faible est condamné.",
        "Le pouvoir des fables : un orateur réveille son public avec un conte.",
        "La Fontaine parle de lui-même à la fin des « Deux Pigeons ».",
      ],
    },
    {
      title: "Livres X à XII : la sagesse du soir",
      units: [10, 11, 12],
      summary:
        "Les derniers livres mêlent récits plus longs et réflexions. Une tortue curieuse se perd par vanité ; un renard décime un poulailler à cause d'une porte oubliée.",
      points: [
        "Le bavardage et la vanité perdent la tortue voyageuse.",
        "Le fermier négligent accuse son chien.",
        "Le douzième livre paraît en 1694.",
      ],
    },
  ],
  quiz: [
    { question: "À qui La Fontaine dit-il qu'il se sert d'animaux pour instruire ?", options: ["Aux paysans", "Aux hommes", "Aux courtisans seuls"], answer: 1, page: 16,
      proof: `Je me sers d'animaux pour instruire *les hommes*.` },
    { question: "Qu'a fait la cigale pendant tout l'été ?", options: ["Elle a dormi", "Elle a amassé", "Elle a chanté"], answer: 2, page: 16,
      proof: `La cigale, ayant *chanté* Tout l'été,` },
    { question: "De quoi vit le flatteur, selon le renard ?", options: ["De celui qui l'écoute", "De son travail", "Du hasard"], answer: 0, page: 17,
      proof: `Apprenez que tout flatteur Vit *aux dépens de celui qui l'écoute*:` },
    { question: "Qu'est-ce que le corbeau tenait en son bec ?", options: ["Une noix", "Un fromage", "Un morceau de viande"], answer: 1, page: 17,
      proof: `Tenoit en son bec *un fromage*.` },
    { question: "Qu'est-ce que le loup affamé rencontre ?", options: ["Un berger", "Un renard", "Un dogue gras"], answer: 2, page: 18,
      proof: `Ce loup rencontre *un dogue* aussi puissant que beau,` },
    { question: "Que fait le bûcheron accablé quand la Mort arrive ?", options: ["Il lui demande de l'aider à recharger son bois", "Il la suit aussitôt", "Il s'enfuit"], answer: 0, page: 23,
      proof: `C'est, dit-il, afin de *m'aider A recharger ce bois*;` },
    { question: "Quel animal délivre le lion pris dans des rets ?", options: ["Une souris blanche", "Un rat", "Une fourmi"], answer: 1, page: 31,
      proof: `*Sire rat* accourut, et fit tant par ses dents` },
    { question: "Que demandaient les grenouilles à Jupin ?", options: ["Une mare plus grande", "De la pluie", "Un autre régime, avec un roi"], answer: 2, page: 38,
      proof: `Que Jupin les soumit au *pouvoir monarchique*.` },
    { question: "Que conclut le meunier : qui est fou ?", options: ["Celui qui veut contenter tout le monde", "Celui qui marche à pied", "Celui qui vend son âne"], answer: 0, page: 37,
      proof: `est bien fou du cerveau *Qui prétend contenter tout le monde* et son père.` },
    { question: "Que trouvent les fils du laboureur en retournant le champ ?", options: ["Un coffre d'or", "Une plus belle récolte", "Une source"], answer: 1, page: 61,
      proof: `au bout de l'an Il en *rapporta davantage*.` },
    { question: "De quoi accouche la montagne ?", options: ["D'une ville", "D'un géant", "D'une souris"], answer: 2, page: 61,
      proof: `Elle accoucha *d'une souris*.` },
    { question: "Que pondait la poule du maître avare ?", options: ["Un œuf d'or chaque jour", "Deux œufs par semaine", "Des perles"], answer: 0, page: 62,
      proof: `Pondoit tous les jours *un œuf d'or*.` },
    { question: "Que faut-il faire, plutôt que courir ?", options: ["Se reposer", "Partir à point", "Prendre un raccourci"], answer: 1, page: 69,
      proof: `Rien ne sert de courir; il faut *partir à point*:` },
    { question: "Quel mal frappe les animaux au début de la fable VII, 1 ?", options: ["La famine", "La guerre", "La peste"], answer: 2, page: 76,
      proof: `*La peste* (puisqu'il faut l'appeler par son nom),` },
    { question: "Que porte Perrette sur sa tête ?", options: ["Un pot au lait", "Un panier d'œufs", "Une cruche d'eau"], answer: 0, page: 81,
      proof: `Perrette, sur sa tête ayant *un pot au lait*` },
    { question: "Où le héron aurait-il pu prendre aisément du poisson ?", options: ["Dans un étang gelé", "Dans la rivière qu'il longeait", "Dans la mer"], answer: 1, page: 78,
      proof: `Il côtoyoit *une rivière*.` },
    { question: "Qui chante du matin jusqu'au soir ?", options: ["Un financier", "Un berger", "Un savetier"], answer: 2, page: 88,
      proof: `*Un savetier* chantoit du matin jusqu'au soir;` },
    { question: "Pourquoi l'un des deux pigeons part-il ?", options: ["Il s'ennuie au logis", "Il cherche à manger", "Il fuit un faucon"], answer: 0, page: 105,
      proof: `L'un d'eux, *s'ennuyant au logis*,` },
    { question: "Qui propose à la tortue de la transporter ?", options: ["Deux cigognes", "Deux canards", "Un aigle"], answer: 1, page: 118,
      proof: `*Deux canards*, à qui la commère Communiqua ce beau dessein,` },
    { question: "Que laisse ouvert le fermier ?", options: ["La porte de la cave", "La grille du jardin", "Son poulailler"], answer: 2, page: 128,
      proof: `Laissant ouvert *son poulailler*,` },
  ],
  quotes: [
    { start: "La raison du plus fort", end: "est toujours la meilleure;", page: 20, theme: "Pouvoir", use: "Pour montrer que la force passe avant le droit." },
    { start: "Selon que vous serez puissant ou misérable,", end: "Les jugements de cour vous rendront blanc ou noir.", page: 76, theme: "Pouvoir", use: "Pour la critique de la justice et de la cour." },
    { start: "Apprenez que tout flatteur", end: "Vit aux dépens de celui qui l'écoute:", page: 17, theme: "Ruse", use: "Pour le danger de la vanité." },
    { start: "La ruse la mieux ourdie", end: "Peut nuire à son inventeur;", page: 50, theme: "Ruse", use: "Pour le trompeur trompé." },
    { start: "Patience et longueur de temps", end: "Font plus que force ni que rage.", page: 31, theme: "Sagesse", use: "Pour l'éloge de la constance." },
    { start: "Rien ne sert de courir;", end: "il faut partir à point:", page: 69, theme: "Sagesse", use: "Pour la prévoyance, face à la légèreté." },
    { start: "Travaillez, prenez de la peine;", end: "C'est le fonds qui manque le moins.", page: 61, theme: "Travail", use: "Pour la valeur du travail." },
    { start: "On a souvent besoin", end: "d'un plus petit que soi.", page: 31, theme: "Solidarité", use: "Pour l'entraide entre les forts et les faibles." },
    { start: "L'avarice perd tout", end: "en voulant tout gagner.", page: 62, theme: "Excès", use: "Pour la critique de l'avidité." },
    { start: "Je me sers d'animaux", end: "pour instruire les hommes.", page: 16, theme: "La fable", use: "Pour l'introduction : le projet de La Fontaine." },
  ],
  oral: [
    {
      question: "Pourquoi La Fontaine fait-il parler des animaux ?",
      hints: [
        { label: "Pour instruire.", text: "Il l'annonce dès la dédicace en vers.", page: 16 },
        { label: "Pour peindre des types.", text: "Le corbeau est vaniteux, le renard flatteur.", page: 17 },
        { label: "Pour critiquer sans danger.", text: "Le lion et sa cour représentent le roi et les courtisans.", page: 76 },
      ],
    },
    {
      question: "La morale des Fables est-elle toujours généreuse ?",
      hints: [
        { label: "Parfois oui.", text: "Le lion épargne le rat, qui le sauve.", page: 31 },
        { label: "Souvent réaliste.", text: "L'agneau a raison et meurt quand même.", page: 20 },
        { label: "Discutable.", text: "La fourmi refuse tout secours à la cigale.", page: 16 },
      ],
    },
    {
      question: "Comment la fable rend-elle la leçon agréable ?",
      hints: [
        { label: "Le dialogue.", text: "Le loup et l'agneau débattent comme au tribunal.", page: 20 },
        { label: "La surprise.", text: "La Mort arrive et le bûcheron change d'avis.", page: 23 },
        { label: "L'humour.", text: "La mouche croit faire avancer le coche.", page: 81 },
      ],
    },
    {
      question: "Quelle place La Fontaine donne-t-il au bonheur simple ?",
      hints: [
        { label: "La gaieté.", text: "Le savetier perd le sommeil quand il a de l'argent.", page: 88 },
        { label: "L'amitié.", text: "Le pigeon voyageur revient brisé vers son ami.", page: 105 },
        { label: "La liberté.", text: "Le loup préfère la faim au collier.", page: 18 },
      ],
    },
  ],
  sheet: {
    story:
      "Les Fables, publiées en douze livres de 1668 à 1694, mettent en scène des animaux, des hommes et parfois des dieux. Chaque récit court, en vers libres, débouche sur une leçon sur le pouvoir, la ruse, le travail ou le bonheur.",
    people: [
      { name: "Le loup", text: "la force brutale, mais aussi la liberté" },
      { name: "Le renard", text: "la ruse et la parole habile" },
      { name: "Le lion", text: "le roi et le pouvoir" },
      { name: "L'agneau, le rat, la fourmi", text: "les petits, tantôt victimes, tantôt utiles" },
    ],
    themes: [
      { name: "Le pouvoir", text: "cour, justice, loi du plus fort" },
      { name: "La ruse", text: "flatterie et trompeur trompé" },
      { name: "La sagesse", text: "patience, travail, mesure" },
      { name: "Le bonheur", text: "liberté, amitié, simplicité" },
    ],
    quotes: [0, 2, 4, 5, 7],
    passages: [
      { name: "La Cigale et la Fourmi", page: 16 },
      { name: "Le Loup et l'Agneau", page: 20 },
      { name: "Les Animaux malades de la peste", page: 76 },
    ],
  },
  analysis: {
    sections: [
      { title: "Un genre ancien renouvelé", paragraphs: ["La Fontaine reprend des sujets d'Ésope et de Phèdre, des fabulistes de l'Antiquité. Il les transforme en petites scènes vivantes, avec des dialogues, un décor et un narrateur qui intervient.", "Le vers change de longueur selon l'action : un vers court crée la surprise, un vers long donne de la solennité."] },
      { title: "Le récit et la morale", paragraphs: ["La morale peut ouvrir la fable, la fermer ou rester sous-entendue. « La Cigale et la Fourmi » s'arrête sur une réplique et laisse le lecteur juger.", "Le récit n'illustre pas toujours docilement la leçon : il la nuance, parfois il la met en doute."] },
      { title: "Une comédie de la société", paragraphs: ["Le poète parle lui-même d'une ample comédie dont la scène est l'univers. Les animaux jouent les rôles de la cour, de la ville et de la campagne.", "Sous le règne de Louis XIV, l'animal permet de critiquer les puissants sans les nommer."] },
      { title: "Pouvoir et justice", paragraphs: ["Le loup invente des accusations puis emporte l'agneau : le procès n'était qu'un prétexte. Dans la peste, le lion et les forts sont excusés, l'âne est sacrifié.", "La Fontaine ne propose pas de révolte : il apprend à voir clair."] },
      { title: "Une sagesse de la mesure", paragraphs: ["Beaucoup de fables condamnent l'excès : l'avare, le rêveur, l'orgueilleux perdent ce qu'ils avaient.", "Le bonheur se trouve plutôt dans le travail, l'amitié et la liberté."] },
    ],
    passages: [
      { title: "Le loup juge et partie", page: 20,
      quote: "La raison du plus fort est toujours la meilleure; Nous l'allons montrer tout à l'heure.", comment: "La morale vient avant le récit : le lecteur sait que l'agneau n'a aucune chance, et observe comment la violence se déguise en droit." },
      { title: "La Mort refusée", page: 24,
      quote: "Le trépas vient tout guérir, Mais ne bougeons d'où nous sommes:", comment: "Après la plainte vient le réflexe de vivre. Le ton grave tourne au sourire." },
      { title: "La rêverie de Perrette", page: 81,
      quote: "Notre laitière, ainsi troussée, Comptoit déjà dans sa pensée Tout le prix de son lait,", comment: "L'imagination s'emballe avant même la vente : la chute est préparée par le verbe « comptoit »." },
      { title: "Le fabuliste amoureux", page: 105,
      quote: "Amants, heureux amants, voulez-vous voyager Que ce soit aux rives prochaines.", comment: "Le récit des pigeons s'achève en confidence lyrique : la fable devient poème personnel." },
    ],
    questions: [
      { question: "La fable est-elle faite seulement pour les enfants ?", plan: ["Un récit simple et plaisant.", "Une satire politique et sociale.", "Une réflexion sur la condition humaine."] },
      { question: "Les animaux des Fables sont-ils vraiment des animaux ?", plan: ["Des traits physiques et des habitudes.", "Des caractères et des rangs humains.", "Un masque qui permet la critique."] },
      { question: "Quelle morale se dégage du recueil ?", plan: ["La prudence face aux forts.", "La modération et le travail.", "Des leçons parfois contradictoires, qui obligent à penser."] },
    ],
  },
  checked: "2026-12-31",
};
