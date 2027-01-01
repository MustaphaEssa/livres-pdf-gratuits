// Musset, « Lorenzaccio » (1834) : dans le PDF du site « Les Caprices de Marianne et autres pièces », p. 49 à 175.
// Texte numérisé : quelques coquilles et débuts de ligne perdus (surtout actes IV et V), citations choisies hors de ces zones.
import type { StudyPath } from "./study-paths";

export const LORENZACCIO: StudyPath = {
  bookSlug: "les-caprices-de-marianne-musset",
  title: "Lorenzaccio",
  author: "Alfred de Musset",
  year: 1834,
  exam: "Suisse, maturité professionnelle fédérale · Sénégal, terminale",
  theme: "Le masque et le meurtre",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "Lorenzaccio de Musset : résumé par acte, quiz et analyse",
  metaDescription:
    "Lorenzaccio acte par acte : résumé simple, quiz de 20 questions avec la page, citations, analyse de Lorenzo, questions d'oral et fiche.",
  lead: "À Florence, Lorenzo joue les lâches et les débauchés pour approcher le tyran qu'il veut tuer. La pièce se trouve dans un recueil de Musset, à partir de la page 51.",
  unit: { one: "Acte", many: "Actes" },
  chapterPages: [51, 77, 105, 133, 157],
  lastPage: 175,
  parts: [
    {
      title: "Florence sous le tyran",
      from: 1,
      to: 1,
      summary:
        "Florence, 1537. Le duc Alexandre de Médicis enlève une jeune fille avec l'aide de son cousin Lorenzo. Les marchands et les bourgeois se plaignent du duc et des soldats allemands qui le protègent. Devant la cour, Lorenzo s'évanouit à la vue d'une épée. Sa mère pleure le fils pur qu'il était. Les bannis quittent la ville en la maudissant.",
      points: [
        "La ville entière est un personnage : nobles, artisans, écoliers, bannis.",
        "Lorenzo paraît lâche, mais un cardinal se méfie.",
        "Le surnom « Lorenzaccio » est une insulte.",
      ],
    },
    {
      title: "La cotte de mailles",
      from: 2,
      to: 2,
      summary:
        "Louise Strozzi est insultée par Salviati, un proche du duc ; son frère Pierre le blesse. Lorenzo provoque un jeune peintre, Tebaldeo, sur l'art et la liberté. Pendant que le peintre fait le portrait du duc, Lorenzo prend sa cotte de mailles, la seule protection du tyran, et la fait disparaître.",
      points: [
        "Tebaldeo défend un art libre et pur.",
        "La mère de Lorenzo a vu le « spectre » de son fils d'autrefois.",
        "Le vol de la cotte de mailles est le premier vrai pas vers le meurtre.",
      ],
    },
    {
      title: "L'aveu à Philippe",
      from: 3,
      to: 3,
      summary:
        "Lorenzo s'entraîne au meurtre en faisant du bruit pour habituer les voisins. Pierre et Thomas Strozzi sont arrêtés. Lorenzo révèle son secret à leur père, Philippe : il va tuer Alexandre. Mais il a tant joué le vice qu'il l'a dans la peau, et il ne croit plus aux hommes. Louise meurt empoisonnée ; Philippe renonce à se battre.",
      points: [
        "La scène III est le cœur de la pièce.",
        "Lorenzo tue pour sauver ce qui reste de sa vertu.",
        "Philippe parle de liberté, mais n'agit pas.",
      ],
    },
    {
      title: "Le meurtre",
      from: 4,
      to: 4,
      summary:
        "Lorenzo promet au duc un rendez-vous avec sa tante Catherine, dans sa propre chambre. Il prévient les républicains, qui ne le croient pas. Le cardinal avertit le duc, qui rit. Dans la nuit, Lorenzo frappe Alexandre. Celui-ci le mord au doigt. Après le crime, Lorenzo respire enfin.",
      points: [
        "Le monologue de la scène IX montre un esprit en désordre.",
        "Personne n'écoute ceux qui disent la vérité.",
        "Le meurtre est bref ; le bonheur de Lorenzo aussi.",
      ],
    },
    {
      title: "Un crime pour rien",
      from: 5,
      to: 5,
      summary:
        "On cache la mort du duc et on élit très vite un autre Médicis, Côme. Les républicains n'ont rien fait ; des étudiants meurent seuls. À Venise, Lorenzo apprend la mort de sa mère. Sa tête est mise à prix, il sort quand même et il est tué. Son corps est jeté dans la lagune. Côme prête serment.",
      points: [
        "Lorenzo avait gagné son pari : personne n'a bougé.",
        "Sa mort ressemble à un suicide.",
        "La pièce finit comme elle a commencé : un Médicis règne.",
      ],
    },
  ],
  quiz: [
    { question: "Dans quelle ville se passe la pièce ?", options: ["Florence", "Rome", "Venise"], answer: 0, proof: "La scène est *à Florence.*", page: 50 },
    { question: "Qui est Alexandre de Médicis ?", options: ["Un marchand", "Le duc", "Un banni"], answer: 1, proof: "ALEXANDRE DE MEDICIS, *duc de Florence*", page: 50 },
    { question: "Que fait le marchand pendant le bal des nobles ?", options: ["Il danse", "Il dort", "Il admire ses étoffes sur les danseurs"], answer: 2, proof: "*ce sont mes étoffes qui dansent*, mes belles étoffes du bon Dieu", page: 55 },
    { question: "Comment le duc décrit-il Lorenzo ?", options: ["Glissant comme une anguille", "Fort comme un lion", "Fier comme un roi"], answer: 0, proof: "*Il est glissant comme une anguille* ; il se fourre partout et me dit tout.", page: 66 },
    { question: "Que fait Lorenzo devant l'épée ?", options: ["Il se bat", "Il tombe à terre", "Il rit"], answer: 1, proof: "Lorenzo chancelle ; il s'appuie sur la balustrade et *glisse à terre tout d'un coup.*", page: 67 },
    { question: "Que font les bannis en quittant Florence ?", options: ["Ils prient pour elle", "Ils chantent", "Ils la maudissent"], answer: 2, proof: "*Malédiction sur la dernière goutte* de ton sang corrompu !", page: 76 },
    { question: "Qui Tebaldeo appelle-t-il sa mère ?", options: ["Florence", "La peinture", "La Vierge"], answer: 0, proof: "Qu'appelles-tu ta mère ? TEBALDEO *Florence, seigneur.*", page: 82 },
    { question: "Quelle forme a le « spectre » vu par Marie ?", options: ["Le duc mort", "Lorenzo jeune, un livre sous le bras", "Un ange"], answer: 1, proof: "et j'ai reconnu *mon Lorenzino d'autrefois.*", page: 92 },
    { question: "Pourquoi le duc ne quitte-t-il presque jamais sa cotte de mailles ?", options: ["Par peur de Lorenzo", "Sur l'ordre du pape", "Par habitude de soldat, dit-il"], answer: 2, proof: "*pure habitude de soldat.*", page: 102 },
    { question: "Où Giomo a-t-il vu Lorenzo penché ?", options: ["Sur le puits du jardin", "Sur le balcon", "Sur un coffre"], answer: 0, proof: "Le voilà en contemplation *devant le puits* qui est au milieu du jardin", page: 103 },
    { question: "Que fait Lorenzo avec Scoronconcolo ?", options: ["Il joue aux dés", "Il fait des armes en criant", "Il peint"], answer: 1, proof: "*Meurs, infâme !* Je te saignerai, pourceau, je te saignerai !", page: 105 },
    { question: "Quel secret Lorenzo avoue-t-il à Philippe ?", options: ["Il va fuir", "Il aime Louise", "Il va tuer Alexandre"], answer: 2, proof: "Je suis en effet précieux pour vous, *car je tuerai Alexandre.*", page: 116 },
    { question: "À quel Romain Lorenzo se compare-t-il ?", options: ["Brutus", "César", "Cicéron"], answer: 0, proof: "*il faut que je sois un Brutus.*", page: 117 },
    { question: "Quel pari Lorenzo fait-il avec Philippe ?", options: ["Que le duc survivra", "Que personne ne fera rien après le meurtre", "Que Pierre sera pendu"], answer: 1, proof: "Je te gage que *ni eux ni le peuple ne feront rien.*", page: 121 },
    { question: "Comment meurt Louise Strozzi ?", options: ["D'une chute", "D'un coup d'épée", "Par le poison"], answer: 2, proof: "*C'est du poison des Médicis.*", page: 131 },
    { question: "Où Philippe veut-il partir ?", options: ["À Venise", "À Pise", "À Rome"], answer: 0, proof: "*Je m'en vais de ce pas à Venise.*", page: 133 },
    { question: "Comment Alamanno réagit-il à l'annonce du meurtre ?", options: ["Il prend son épée", "Il croit que Lorenzo a bu", "Il prévient le duc"], answer: 1, proof: "Allons donc ! *tu as un coup de vin dans la tête.*", page: 148 },
    { question: "Que garde Lorenzo du meurtre ?", options: ["L'épée du duc", "Une lettre", "Une morsure au doigt"], answer: 2, proof: "Regarde, *il m'a mordu au doigt.*", page: 156 },
    { question: "Qui est élu après la mort d'Alexandre ?", options: ["Côme de Médicis", "Philippe Strozzi", "Le cardinal"], answer: 0, proof: "de vous prier de mettre aux voix *l'élection de Côme de Médicis*", page: 160 },
    { question: "Que devient le corps de Lorenzo ?", options: ["Il est enterré à Florence", "On le pousse dans la lagune", "On le brûle"], answer: 1, proof: "*On le pousse dans la lagune.*", page: 174 },
  ],
  quotes: [
    { start: "La cour !", end: "le peuple la porte sur le dos, voyez-vous.", theme: "Tyrannie", use: "Pour la colère des artisans contre les nobles.", page: 56 },
    { start: "comme une fumée malfaisante,", end: "la souillure de son cœur lui est montée au visage.", theme: "Corruption", use: "Pour le regard de la mère sur son fils.", page: 74 },
    { start: "quand la pensée veut être libre,", end: "le corps doit l'être aussi.", theme: "Liberté", use: "Pour l'idéal de l'artiste Tebaldeo.", page: 83 },
    { start: "j'étais bon, et pour mon malheur éternel,", end: "j'ai voulu être grand.", theme: "Idéal", use: "Pour l'origine du projet de Lorenzo.", page: 117 },
    { start: "Ma jeunesse", end: "a été pure comme l'or.", theme: "Idéal", use: "Pour opposer le jeune Lorenzo à Lorenzaccio.", page: 116 },
    { start: "Songes-tu que ce meurtre,", end: "c'est tout ce qui me reste de ma vertu ?", theme: "Meurtre", use: "Pour la vraie raison du crime.", page: 122 },
    { start: "il faut que le monde sache un peu", end: "qui je suis et qui il est.", theme: "Masque", use: "Pour le besoin d'être enfin reconnu.", page: 122 },
    { start: "Si les républicains étaient des hommes,", end: "quelle révolution demain dans la ville !", theme: "Politique", use: "Pour le doute juste avant le meurtre.", page: 151 },
    { start: "Que la nuit est belle !", end: "Que l'air du ciel est pur !", theme: "Meurtre", use: "Pour le soulagement de Lorenzo après le crime.", page: 156 },
    { start: "J'étais une machine à meurtre,", end: "mais à un meurtre seulement.", theme: "Vide", use: "Pour l'homme qui n'a plus de raison de vivre.", page: 172 },
  ],
  oral: [
    {
      question: "Lorenzo joue-t-il encore un rôle à la fin ?",
      hints: [
        { label: "Le masque.", text: "Il s'évanouit devant une épée, mais son oncle l'a vu bien se battre à Rome.", page: 93 },
        { label: "Le piège.", text: "Il avoue à Philippe qu'il est devenu vicieux.", page: 118 },
        { label: "Le vide.", text: "Après le meurtre, il se dit plus creux qu'une statue de fer-blanc.", page: 172 },
      ],
    },
    {
      question: "Pourquoi le meurtre ne change-t-il rien ?",
      hints: [
        { label: "L'incrédulité.", text: "Les républicains prévenus haussent les épaules.", page: 163 },
        { label: "L'habileté.", text: "On cache la mort du duc et on vote vite.", page: 160 },
        { label: "Le retour.", text: "Un autre Médicis devient duc.", page: 174 },
      ],
    },
    {
      question: "Philippe Strozzi est-il un homme d'action ?",
      hints: [
        { label: "L'homme respecté.", text: "L'orfèvre le dit le plus brave homme de Florence.", page: 56 },
        { label: "Le désir d'agir.", text: "Il crie « agir », sans savoir comment.", page: 113 },
        { label: "Le départ.", text: "Après la mort de Louise, il quitte tout.", page: 133 },
      ],
    },
    {
      question: "Quelle place Florence tient-elle dans la pièce ?",
      hints: [
        { label: "La rue.", text: "Les boutiquiers commentent la politique.", page: 57 },
        { label: "L'art.", text: "Tebaldeo aime sa ville comme une mère.", page: 82 },
        { label: "L'exil.", text: "Les bannis l'aiment et la maudissent.", page: 76 },
      ],
    },
  ],
  sheet: {
    story:
      "Lorenzo de Médicis fait semblant d'être lâche et débauché pour approcher le duc Alexandre, tyran de Florence. Il le tue dans sa chambre. Mais les républicains ne bougent pas et un autre Médicis prend la place. Lorenzo, vide, se laisse tuer à Venise.",
    people: [
      { name: "Lorenzo", text: "jeune idéaliste devenu l'homme qu'il jouait" },
      { name: "Alexandre", text: "duc de Florence, brutal et débauché" },
      { name: "Philippe Strozzi", text: "vieux républicain respecté" },
      { name: "Pierre Strozzi", text: "son fils, violent" },
      { name: "La marquise Cibo", text: "elle veut changer le duc par l'amour" },
      { name: "Le cardinal Cibo", text: "manipulateur, il fait les ducs" },
      { name: "Marie Soderini", text: "la mère de Lorenzo" },
    ],
    themes: [
      { name: "Le masque", text: "à force de jouer, on devient" },
      { name: "L'action inutile", text: "un acte héroïque sans effet" },
      { name: "La corruption", text: "d'une ville et d'un homme" },
      { name: "Parole et action", text: "ceux qui parlent n'agissent pas" },
    ],
    quotes: [3, 4, 5, 6, 9],
    passages: [
      { name: "L'évanouissement", page: 67 },
      { name: "La cotte de mailles", page: 102 },
      { name: "L'aveu à Philippe", page: 116 },
      { name: "« Ce meurtre, c'est tout ce qui me reste »", page: 122 },
      { name: "Le meurtre du duc", page: 155 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Musset publie la pièce en 1834, à vingt-trois ans. L'idée vient d'un texte que George Sand lui a donné, tiré des chroniques de Florence.",
          "Quatre ans plus tôt, la révolution de 1830 avait chassé un roi pour en installer un autre. Beaucoup de jeunes gens étaient déçus : la pièce parle aussi d'eux.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Trois intrigues se croisent : le projet de Lorenzo, la famille Strozzi, la marquise et le cardinal Cibo. Toutes visent le duc, aucune ne libère la ville.",
          "Musset n'a pas écrit pour la scène, mais pour la lecture. Les décors changent sans cesse. La pièce n'a été jouée qu'en 1896, avec Sarah Bernhardt dans le rôle de Lorenzo.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "La pièce est en prose. Chaque groupe a son langage : les marchands plaisantent, le duc jure, Philippe fait de grandes phrases.",
          "Lorenzo parle par images : océan, boue, vêtement collé à la peau. Ses longues répliques font entendre une pensée qui tourne sur elle-même.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "On compare souvent Lorenzo à Hamlet : un jeune homme cultivé, qui simule et qui hésite, face à un pouvoir corrompu.",
          "Le surnom change selon celui qui parle : Renzo pour la mère et le duc, Lorenzino pour l'enfant d'autrefois, Lorenzaccio pour le mépris.",
        ],
      },
    ],
    passages: [
      { title: "Les Médicis vus par un orfèvre", quote: "ils nous dévorent comme", comment: "L'image est médicale : le tyran est une maladie qui mange la ville de l'intérieur.", page: 57 },
      { title: "Un portrait trompeur", quote: "ce visage morne, qui sourit quelquefois, mais qui n'a pas la force de rire.", comment: "Le duc croit décrire un faible. Le spectateur, lui, peut y voir un homme triste et dangereux.", page: 66 },
      { title: "L'art et la douleur", quote: "L'enthousiasme est frère de la souffrance.", comment: "Tebaldeo croit que l'art naît du malheur. Lorenzo se moque : cette idée arrange les tyrans.", page: 82 },
      { title: "La tristesse de Lorenzo", quote: "la nuit la plus sombre est une lumière éblouissante.", comment: "Première fêlure dans le masque : Lorenzo parle enfin sans plaisanter.", page: 114 },
      { title: "Le brin d'herbe", quote: "ce meurtre est le seul brin d'herbe où", comment: "Sur un mur à pic, il s'accroche à presque rien. Le crime n'est plus politique, il est personnel.", page: 122 },
      { title: "La bague sanglante", quote: "inestimable diamant.", comment: "Une morsure devient un bijou : Lorenzo épouse son crime, comme il l'avait annoncé en parlant de « jour de noces ».", page: 156 },
    ],
    questions: [
      { question: "Lorenzo est-il un héros ?", plan: ["Il risque sa vie pour tuer un tyran.", "Il a fait le mal et ne croit plus à sa cause.", "Un héros moderne : lucide, seul, inutile."] },
      { question: "La pièce condamne-t-elle l'action politique ?", plan: ["Toutes les tentatives échouent.", "Mais l'échec vient de la lâcheté des hommes.", "Le courage des étudiants laisse une lueur."] },
      { question: "Comment la pièce rompt-elle avec le théâtre classique ?", plan: ["Des lieux et des intrigues multiples.", "Le mélange du noble, du trivial et du violent.", "Un héros divisé, sans vraie grandeur finale."] },
    ],
  },
  checked: "2027-01-01",
};
