// Flaubert, « Madame Bovary » : trois parties, trente-cinq chapitres.
import type { StudyPath } from "./study-paths";

export const MADAME_BOVARY: StudyPath = {
  bookSlug: "madame-bovary",
  title: "Madame Bovary",
  author: "Gustave Flaubert",
  year: 1857,
  exam: "Lycée et université",
  theme: "Rêve et réalité",
  metaTitle: "Madame Bovary : résumé, quiz et analyse",
  metaDescription:
    "Madame Bovary de Flaubert partie par partie : planning de lecture, résumé, quiz de 20 questions avec la page, citations, entraînement à l'oral et fiche à imprimer.",
  lead: "Suivez Emma Bovary, de ses rêves de jeune fille à sa mort, vérifiez votre lecture et préparez l'oral. Chaque réponse renvoie à la bonne page.",
  unit: { one: "Chapitre", many: "Chapitres" },
  unitNames: [
    "I, 1", "I, 2", "I, 3", "I, 4", "I, 5", "I, 6", "I, 7", "I, 8", "I, 9",
    "II, 1", "II, 2", "II, 3", "II, 4", "II, 5", "II, 6", "II, 7", "II, 8", "II, 9", "II, 10", "II, 11", "II, 12", "II, 13", "II, 14", "II, 15",
    "III, 1", "III, 2", "III, 3", "III, 4", "III, 5", "III, 6", "III, 7", "III, 8", "III, 9", "III, 10", "III, 11",
  ],
  chapterPages: [
    2, 8, 12, 15, 18, 20, 23, 27, 33,
    39, 45, 49, 55, 58, 63, 72, 77, 92, 99, 104, 112, 121, 127, 133,
    139, 149, 155, 157, 159, 170, 181, 190, 202, 207, 211,
  ],
  lastPage: 216,
  parts: [
    {
      title: "Partie I : le mariage et l'ennui",
      from: 1,
      to: 9,
      summary:
        "Charles Bovary, élève maladroit devenu officier de santé, épouse Emma, fille du père Rouault. Élevée au couvent et nourrie de romans, elle s'ennuie vite. Un bal à la Vaubyessard lui montre une vie dont elle ne sortira plus en pensée.",
      points: [
        "Le roman s'ouvre sur le ridicule de la casquette de Charles.",
        "La conversation de Charles déçoit Emma.",
        "Pour sa santé, le couple déménage.",
      ],
    },
    {
      title: "Partie II, début : Yonville",
      from: 10,
      to: 17,
      summary:
        "À Yonville, les Bovary rencontrent le pharmacien Homais, le marchand Lheureux et le clerc Léon. Emma a une fille, Berthe. Léon part. Pendant les comices agricoles, Rodolphe fait la cour à Emma.",
      points: [
        "Homais incarne la bêtise satisfaite.",
        "Emma et Léon partagent des rêveries sans s'avouer leur amour.",
        "Les discours des comices se mêlent aux mots de Rodolphe.",
      ],
    },
    {
      title: "Partie II, fin : Rodolphe",
      from: 18,
      to: 24,
      summary:
        "Emma devient la maîtresse de Rodolphe. L'opération du pied bot d'Hippolyte, tentée par Charles, échoue. Emma veut s'enfuir, mais Rodolphe rompt par une lettre cachée dans une corbeille d'abricots. Elle tombe malade, puis revoit Léon à l'opéra de Rouen.",
      points: [
        "Charles perd tout prestige aux yeux d'Emma.",
        "Lheureux l'entraîne dans les dettes.",
        "La maladie suit l'abandon.",
      ],
    },
    {
      title: "Partie III, début : Léon à Rouen",
      from: 25,
      to: 29,
      summary:
        "Emma et Léon se retrouvent à Rouen ; la promenade en fiacre scelle leur liaison. Emma ment à Charles pour rejoindre son amant chaque jeudi et dépense sans compter.",
      points: [
        "Le mensonge organise sa vie.",
        "Lheureux obtient des signatures.",
        "Homais et son arsenic préparent la suite.",
      ],
    },
    {
      title: "Partie III, fin : la ruine et la mort",
      from: 30,
      to: 35,
      summary:
        "La saisie menace. Personne n'aide Emma, ni Léon ni Rodolphe. Elle avale de l'arsenic et meurt. Charles, ruiné, découvre les lettres et meurt à son tour. Berthe finit ouvrière, tandis qu'Homais reçoit la croix d'honneur.",
      points: [
        "La mort d'Emma n'a rien d'un beau roman.",
        "Charles pardonne et accuse la fatalité.",
        "La médiocrité triomphe à la fin.",
      ],
    },
  ],
  quiz: [
    { question: "Où se trouve le narrateur quand le nouveau élève arrive ?", options: ["À la cantine", "À l'Étude", "Dans la cour"], answer: 1, page: 2,
      proof: `Nous étions *à l’Étude*, quand le Proviseur entra,` },
    { question: "Quel nom la classe répète-t-elle en riant ?", options: ["« Charbovari »", "« Bovarot »", "« Charlot »"], answer: 0, page: 3,
      proof: `on répétait: *Charbovari!* Charbovari!` },
    { question: "Que cherche Charles aux Bertaux quand il frôle Emma ?", options: ["Son chapeau", "Son sac", "Sa cravache"], answer: 2, page: 10,
      proof: `*Ma cravache*, s’il vous plaît, répondit-il.` },
    { question: "Quels mots Emma voudrait-elle comprendre ?", options: ["Devoir et vertu", "Félicité, passion et ivresse", "Travail et famille"], answer: 1, page: 20,
      proof: `les mots de *félicité, de passion et d’ivresse*` },
    { question: "Comment le narrateur juge-t-il la conversation de Charles ?", options: ["Plate comme un trottoir de rue", "Vive comme un torrent", "Profonde comme un puits"], answer: 0, page: 23,
      proof: `La conversation de Charles était *plate comme un trottoir de rue*` },
    { question: "Chez qui a lieu le bal qui éblouit Emma ?", options: ["Chez Homais", "Chez Lheureux", "Chez le marquis d'Andervilliers"], answer: 2, page: 26,
      proof: `Vaubyessard, chez le *marquis d’Andervilliers*.` },
    { question: "Qui est Lheureux ?", options: ["Un notaire", "Un marchand d'étoffes", "Un curé"], answer: 1, page: 45,
      proof: `M. Lheureux, *marchand d’étoffes*,` },
    { question: "Qui est Justin ?", options: ["L'élève en pharmacie", "Le clerc de notaire", "Le fils d'Homais"], answer: 0, page: 49,
      proof: `Justin, *l’élève en pharmacie*,` },
    { question: "Que se répète Emma après avoir cédé à Rodolphe ?", options: ["« Je suis perdue ! »", "« Que j'ai honte ! »", "« J'ai un amant ! »"], answer: 2, page: 97,
      proof: `*J’ai un amant! un amant!*` },
    { question: "À quoi le narrateur compare-t-il la parole humaine ?", options: ["D'un miroir brisé", "D'un chaudron fêlé", "D'une cloche muette"], answer: 1, page: 115,
      proof: `*un chaudron fêlé* où nous battons des mélodies à faire danser les ours` },
    { question: "Qu'est-ce qui sert à Rodolphe pour envoyer sa lettre de rupture ?", options: ["Une corbeille d'abricots", "Un livre", "Un bouquet"], answer: 0, page: 123,
      proof: `*corbeille d’abricots*. Il disposa la lettre dans le fond,` },
    { question: "Quel est le métier d'Hippolyte ?", options: ["Cocher", "Sacristain", "Garçon d'auberge"], answer: 2, page: 83,
      proof: `Hippolyte, *le garçon de l’auberge*,` },
    { question: "Comment Homais appelle-t-il le cabinet où sont ses produits ?", options: ["Le laboratoire bleu", "Le capharnaüm", "L'officine secrète"], answer: 1, page: 150,
      proof: `L’apothicaire appelait ainsi *un cabinet, sous les toits*, plein des ustensiles` },
    { question: "Qu'a pensé Emma juste avant de boire de l'eau, après le poison ?", options: ["Que la mort est peu de chose", "Qu'elle veut vivre", "Que Léon viendra"], answer: 0, page: 195,
      proof: `Ah! *c’est bien peu de chose, la mort!*` },
    { question: "Que découvre Charles dans le bureau d'Emma ?", options: ["Un testament", "Un journal", "Les lettres de Léon"], answer: 2, page: 215,
      proof: `*Toutes les lettres de Léon* s’y trouvaient.` },
    { question: "Quel « grand mot » Charles dit-il à Rodolphe ?", options: ["« C'est la faute des livres ! »", "« C'est la faute de la fatalité ! »", "« C'est votre faute ! »"], answer: 1, page: 216,
      proof: `C’est *la faute de la fatalité!*` },
    { question: "Que tient Charles quand sa fille le trouve mort ?", options: ["Une mèche de cheveux noirs", "Une lettre", "Un flacon"], answer: 0, page: 216,
      proof: `*une longue mèche de cheveux noirs*.` },
    { question: "Que devient Berthe ?", options: ["Elle entre au couvent", "Elle vit chez Homais", "Elle travaille dans une filature de coton"], answer: 2, page: 216,
      proof: `dans une *filature de coton*.` },
    { question: "Combien de médecins ont échoué à Yonville après Charles ?", options: ["Un", "Trois", "Cinq"], answer: 1, page: 216,
      proof: `*trois médecins* se sont succédé à Yonville sans pouvoir y réussir,` },
    { question: "Qui reçoit la croix d'honneur à la dernière ligne ?", options: ["Homais", "Le curé", "Lheureux"], answer: 0, page: 216,
      proof: `*Il vient de recevoir la croix d’honneur*.` },
  ],
  quotes: [
    { start: "Nous étions à l’Étude,", end: "quand le Proviseur entra,", page: 2, theme: "Ouverture", use: "Pour le narrateur camarade, qui disparaît ensuite." },
    { start: "Avant qu’elle se mariât,", end: "elle avait cru avoir de l’amour;", page: 20, theme: "Illusions", use: "Pour la déception dès le mariage." },
    { start: "La conversation de Charles était plate", end: "comme un trottoir de rue,", page: 23, theme: "Ennui", use: "Pour le regard d'Emma sur son mari." },
    { start: "Pourquoi, mon Dieu!", end: "me suis-je mariée?", page: 25, theme: "Ennui", use: "Pour le regret et le désir d'une autre vie." },
    { start: "J’ai un amant!", end: "un amant!", page: 97, theme: "Illusions", use: "Pour l'exaltation : Emma croit entrer dans un roman." },
    { start: "un chaudron fêlé où nous battons des mélodies à faire danser les ours,", end: "quand on voudrait attendrir les étoiles.", page: 115, theme: "Langage", use: "Pour la réflexion sur les mots, trop pauvres pour les sentiments." },
    { start: "Ah! c’est bien peu de chose,", end: "la mort!", page: 195, theme: "Mort", use: "Pour l'illusion d'une mort douce, aussitôt démentie." },
    { start: "Il y a toujours après la mort de quelqu’un", end: "comme une stupéfaction qui se dégage,", page: 202, theme: "Mort", use: "Pour la voix réfléchie du narrateur." },
    { start: "C’est la faute", end: "de la fatalité!", page: 216, theme: "Destin", use: "Pour discuter la responsabilité des personnages." },
    { start: "Il vient de recevoir", end: "la croix d’honneur.", page: 216, theme: "Société", use: "Pour l'ironie finale : la médiocrité récompensée." },
  ],
  oral: [
    {
      question: "Qu'est-ce que le « bovarysme » ?",
      hints: [
        { label: "Les lectures.", text: "Emma a rêvé d'après les romans.", page: 20 },
        { label: "Les mots.", text: "Elle cherche dans la vie les mots des livres.", page: 20 },
        { label: "La déception.", text: "Le réel n'est jamais à la hauteur.", page: 25 },
      ],
    },
    {
      question: "Emma est-elle victime ou coupable ?",
      hints: [
        { label: "Victime.", text: "Elle étouffe auprès d'un mari sans curiosité.", page: 23 },
        { label: "Responsable.", text: "Elle s'endette et ment.", page: 176 },
        { label: "Abandonnée.", text: "Rodolphe la quitte par une lettre.", page: 123 },
      ],
    },
    {
      question: "Quel rôle joue Homais ?",
      hints: [
        { label: "Le bavard.", text: "Sa maison est couverte d'inscriptions.", page: 41 },
        { label: "Le danger.", text: "Son cabinet renferme l'arsenic.", page: 150 },
        { label: "Le vainqueur.", text: "Il obtient la décoration qu'il désirait.", page: 216 },
      ],
    },
    {
      question: "La fin du roman est-elle tragique ou ironique ?",
      hints: [
        { label: "Tragique.", text: "Charles meurt de chagrin, Berthe devient pauvre.", page: 216 },
        { label: "Sans éclat.", text: "L'autopsie de Charles ne trouve rien.", page: 216 },
        { label: "Ironique.", text: "La dernière phrase honore Homais.", page: 216 },
      ],
    },
  ],
  sheet: {
    story:
      "Emma, fille d'un fermier élevée au couvent, épouse un médecin de campagne sans éclat. Pour échapper à l'ennui, elle prend des amants, Rodolphe puis Léon, et s'endette auprès de Lheureux. Ruinée et abandonnée, elle s'empoisonne.",
    people: [
      { name: "Emma Bovary", text: "la rêveuse insatisfaite" },
      { name: "Charles Bovary", text: "le mari bon et médiocre" },
      { name: "Rodolphe et Léon", text: "les deux amants" },
      { name: "Homais et Lheureux", text: "le pharmacien bavard et le marchand usurier" },
    ],
    themes: [
      { name: "L'illusion", text: "romans, rêves, déceptions" },
      { name: "L'ennui", text: "province, mariage" },
      { name: "L'argent", text: "dettes, saisie" },
      { name: "La bêtise", text: "discours creux, Homais" },
    ],
    quotes: [2, 4, 5, 8, 9],
    passages: [
      { name: "L'arrivée de Charles en classe", page: 2 },
      { name: "La mort d'Emma", page: 195 },
      { name: "La fin", page: 216 },
    ],
  },
  analysis: {
    sections: [
      { title: "Un sujet ordinaire", paragraphs: ["Le roman raconte une histoire d'adultère et de dettes dans une petite ville normande. Flaubert veut que la valeur vienne du style et non de la grandeur du sujet.", "Sa publication en 1857 lui valut un procès, dont il sortit acquitté."] },
      { title: "Le style indirect libre", paragraphs: ["Le narrateur glisse dans les pensées d'Emma sans les annoncer. Le lecteur entend sa voix et en mesure en même temps les naïvetés.", "Cette technique permet de juger sans faire de leçon."] },
      { title: "Le romantisme mis à l'épreuve", paragraphs: ["Emma cherche dans la vie ce que les livres promettaient. Chaque amant rejoue les mêmes phrases, puis la même lassitude.", "Le roman n'oppose pas simplement rêve et réalité : il montre des mots usés."] },
      { title: "La province et la bêtise", paragraphs: ["Homais, Lheureux, le curé, les orateurs des comices parlent beaucoup. Leurs discours sont des clichés qui couvrent l'intérêt.", "Les comices mêlent les prix de bétail et les déclarations de Rodolphe : l'ironie naît du montage."] },
      { title: "La mort sans grandeur", paragraphs: ["L'agonie est longue et physique. Le narrateur refuse la belle mort des romans.", "Après elle, la vie continue et récompense les habiles."] },
    ],
    passages: [
      { title: "L'arrivée du « nouveau »", page: 3,
      quote: "le nouveau tenait encore sa casquette sur ses deux genoux.", comment: "Un détail matériel suffit à dessiner la maladresse de Charles, vue par toute une classe." },
      { title: "Les mots des livres", page: 20,
      quote: "Et Emma cherchait à savoir ce que l’on entendait au juste dans la vie par les mots de félicité, de passion et d’ivresse,", comment: "La phrase place les mots avant l'expérience : c'est le cœur de l'illusion." },
      { title: "La dernière soif", page: 195,
      quote: "Ce n’est rien!... Ouvre la fenêtre..., j’étouffe!", comment: "Le corps dément aussitôt l'idée d'un simple sommeil ; les phrases se brisent." },
      { title: "Berthe après la ruine", page: 216,
      quote: "Elle est pauvre et l’envoie, pour gagner sa vie, dans une filature de coton.", comment: "Le ton neutre fait sentir la chute sociale sans aucun pathétique." },
    ],
    questions: [
      { question: "Madame Bovary est-il un roman réaliste ?", plan: ["Des milieux et des détails précis.", "Une histoire ordinaire.", "Un travail du style qui dépasse la copie du réel."] },
      { question: "Le narrateur condamne-t-il Emma ?", plan: ["Une ironie envers ses rêves.", "Une compassion dans le récit de ses souffrances.", "Un jugement laissé au lecteur."] },
      { question: "Quelle image de la société le roman donne-t-il ?", plan: ["L'ennui de la province.", "Le pouvoir de l'argent.", "Le triomphe de la médiocrité."] },
    ],
  },
  checked: "2026-12-31",
};
