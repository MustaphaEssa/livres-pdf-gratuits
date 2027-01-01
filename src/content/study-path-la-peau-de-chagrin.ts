// Balzac, « La Peau de chagrin » (1831) : PDF du site, édition ÉFÉLÉ d'après le texte Furne (1845). Beaucoup de mots coupés en fin de ligne.
import type { StudyPath } from "./study-paths";

export const LA_PEAU_DE_CHAGRIN: StudyPath = {
  bookSlug: "honore-de-balzac-la-peau-de-chagrin",
  title: "La Peau de chagrin",
  author: "Honoré de Balzac",
  year: 1831,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "Le roman de l'énergie",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "La Peau de chagrin de Balzac : résumé, quiz et analyse",
  metaDescription:
    "La Peau de chagrin partie par partie : résumé, quiz de 20 questions avec la page, citations, analyse, questions d'oral et fiche à imprimer.",
  lead: "Un jeune homme ruiné reçoit une peau qui réalise tous ses souhaits, mais qui rétrécit à chaque désir, et sa vie avec elle. Chaque réponse renvoie à la bonne page du livre.",
  unit: { one: "Partie", many: "Parties" },
  unitNames: ["Le Talisman", "La Femme sans cœur", "L'Agonie"],
  chapterPages: [4, 159, 384],
  lastPage: 590,
  parts: [
    {
      title: "Le Talisman",
      from: 1,
      to: 1,
      summary:
        "Raphaël de Valentin perd sa dernière pièce d'or au jeu et décide de se noyer le soir même. En attendant la nuit, il entre chez un marchand de curiosités. Le vieil homme lui montre une peau de chagrin qui exauce tous les vœux, mais qui rétrécit à chaque fois, comme la vie de son maître. Raphaël accepte. Ses amis l'emmènent aussitôt à un grand banquet.",
      points: [
        "Le roman commence par une perte au jeu : Raphaël n'a plus rien à risquer que sa vie.",
        "Le marchand explique sa règle : vouloir et pouvoir usent l'homme, savoir le repose.",
        "Le premier souhait, une fête, est réalisé d'une manière qui peut sembler naturelle.",
      ],
    },
    {
      title: "La Femme sans cœur",
      from: 2,
      to: 2,
      summary:
        "Pendant la fête, Raphaël raconte sa vie à Émile : trois ans de travail et de pauvreté dans une mansarde, l'affection de la jeune Pauline, puis l'amour malheureux pour la comtesse Fœdora, riche et froide. Poussé par Rastignac, il a tout gaspillé. À la fin de la nuit, il souhaite être riche : le matin, il apprend un héritage énorme et voit que la peau a diminué.",
      points: [
        "C'est un long retour en arrière : il explique la tentative de suicide du début.",
        "Deux femmes s'opposent : Pauline, pauvre et aimante ; Fœdora, brillante et sans cœur.",
        "Dès qu'il peut tout avoir, Raphaël n'ose plus rien vouloir.",
      ],
    },
    {
      title: "L'Agonie et l'épilogue",
      from: 3,
      to: 3,
      summary:
        "Raphaël vit enfermé, servi par Jonathas, pour ne plus rien désirer. Il retrouve Pauline, devenue riche, et l'aime ; la peau rétrécit toujours. Les savants ne peuvent ni l'étirer ni la détruire, les médecins ne comprennent pas son mal. Il tue un homme en duel, part à la montagne, revient mourir à Paris. Un dernier désir pour Pauline l'emporte.",
      points: [
        "Pour ne pas mourir, il a cessé de vivre.",
        "La science et la médecine échouent devant la peau.",
        "L'épilogue répond à deux questions : que deviennent Pauline et Fœdora ?",
      ],
    },
  ],
  quiz: [
    { question: "Que perd Raphaël à la maison de jeu ?", options: ["Sa dernière pièce d'or", "Une bague de famille", "Un héritage"], answer: 0, proof: "*son dernier napoléon*", page: 18 },
    { question: "Que lui dit une vieille femme près de la Seine ?", options: ["De rentrer chez lui", "Que le temps est mauvais pour se noyer", "De lui donner une pièce"], answer: 1, proof: "*Mauvais temps pour se noyer*, lui dit en riant une vieille femme vêtue de haillons.", page: 24 },
    { question: "Que prend le talisman en échange des vœux ?", options: ["L'argent", "L'amour", "La vie"], answer: 2, proof: "*MAIS TA VIE M’APPARTIENDRA.*", page: 70 },
    { question: "Quel est le premier souhait de Raphaël ?", options: ["Vivre avec excès", "Devenir savant", "Retrouver son père"], answer: 0, proof: "oui, *je veux vivre avec excès*, dit l’inconnu en saisissant la Peau de chagrin.", page: 77 },
    { question: "Qui rencontre-t-il en sortant du magasin ?", options: ["Fœdora", "Trois amis qui le cherchaient", "La police"], answer: 1, proof: "Ah bien ! *nous te cherchions.*", page: 82 },
    { question: "Combien de temps veut-il vivre avec onze cents francs ?", options: ["Six mois", "Un an", "Trois ans"], answer: 2, proof: "Mes onze cents francs devaient suffire à ma vie *pendant trois ans*", page: 191 },
    { question: "Comment Rastignac présente-t-il Fœdora ?", options: ["Comme la femme à la mode", "Comme une actrice", "Comme une savante"], answer: 0, proof: "la belle comtesse Fœdora, *la femme à la mode*.", page: 221 },
    { question: "Que propose Rastignac pour trouver de l'argent ?", options: ["Écrire un livre", "Aller au jeu", "Se marier"], answer: 1, proof: "*Aller au jeu.* Je frissonnai.", page: 338 },
    { question: "Sur quoi porte le grand ouvrage de Raphaël ?", options: ["La mode", "La politique", "La volonté"], answer: 2, proof: "est la copie de *mon grand ouvrage sur la Volonté*", page: 340 },
    { question: "De qui Raphaël hérite-t-il ?", options: ["Du major O'Flaharty", "Du marchand", "De Rastignac"], answer: 0, proof: "vous êtes *seul et unique héritier du major O’Flaharty*", page: 376 },
    { question: "Devenu riche, que veut Raphaël ?", options: ["Un château", "Plus rien", "Une revanche"], answer: 1, proof: "*ne voulait plus rien.*", page: 378 },
    { question: "Que demande Raphaël à son serviteur Jonathas ?", options: ["De garder la porte du jardin", "De lui lire le journal", "De s'occuper de lui comme d'un bébé"], answer: 2, proof: "Jonathas, tu auras soin de moi *comme d’un enfant au maillot*", page: 393 },
    { question: "Pourquoi la visite du vieux professeur lui coûte-t-elle cher ?", options: ["Raphaël prononce un souhait par politesse", "Il doit lui prêter de l'argent", "Il se met à pleurer"], answer: 0, proof: "*Je souhaite bien vivement* que vous", page: 403 },
    { question: "Qu'est devenue Mme Gaudin, la mère de Pauline ?", options: ["Servante", "Baronne", "Religieuse"], answer: 1, proof: "*Maintenant madame Gaudin est baronne.*", page: 424 },
    { question: "Où Raphaël jette-t-il le talisman ?", options: ["Dans la Seine", "Dans le feu", "Dans un puits"], answer: 2, proof: "jeta le talisman *au fond d’un puits*", page: 438 },
    { question: "Qui rapporte la peau à Raphaël ?", options: ["Le jardinier", "Le marchand", "Un enfant"], answer: 0, proof: "Et *le jardinier montrait à Raphaël l’inexorable Peau de chagrin*", page: 446 },
    { question: "Que se passe-t-il quand on presse la peau ?", options: ["Elle se déchire", "La presse se casse", "Elle s'agrandit"], answer: 1, proof: "*nous venons de briser une presse hydraulique.*", page: 480 },
    { question: "Comment finit le duel d'Aix ?", options: ["Les deux hommes s'excusent", "Raphaël est blessé", "Raphaël tue son adversaire"], answer: 2, proof: "*Raphaël atteignit son adversaire au cœur*", page: 542 },
    { question: "Que dit Raphaël à Pauline en lui montrant la peau ?", options: ["Qu'elle représente sa vie", "Qu'elle est sans valeur", "Qu'il faut la vendre"], answer: 0, proof: "Ceci est un talisman qui accomplit mes désirs, *et représente ma vie*.", page: 581 },
    { question: "De quoi Pauline s'accuse-t-elle à la fin ?", options: ["D'avoir menti", "D'avoir tué Raphaël", "D'avoir volé la peau"], answer: 1, proof: "Il est à moi, *je l’ai tué*, ne l’avais-je pas prédit ?", page: 584 },
  ],
  quotes: [
    { start: "Combien d’événements se pressent dans l’espace d’une seconde,", end: "et que de choses dans un coup de dé !", theme: "Hasard", use: "Pour l'ouverture du roman : une vie jouée en un instant.", page: 19 },
    { start: "SI TU ME POSSÈDES, TU POSSÉDERAS TOUT.", end: "MAIS TA VIE M’APPARTIENDRA.", theme: "Pacte", use: "Pour la règle du talisman.", page: 70 },
    { start: "enfin j’ai tout obtenu", end: "parce que j’ai tout su dédaigner", theme: "Sagesse", use: "Pour la leçon du marchand : ne rien désirer.", page: 74 },
    { start: "Vous avez signé le pacte :", end: "tout est dit.", theme: "Pacte", use: "Pour rapprocher le marchand du diable de Faust.", page: 79 },
    { start: "La dissipation, mon cher,", end: "est un système politique.", theme: "Société", use: "Pour le cynisme de Rastignac.", page: 219 },
    { start: "Le bonheur engloutit nos forces,", end: "comme le malheur éteint nos vertus.", theme: "Énergie", use: "Pour l'idée centrale : tout sentiment use la vie.", page: 339 },
    { start: "Une vie d’homme vaut plus", end: "que tous les emplois du monde.", theme: "Égoïsme", use: "Pour la dureté de Raphaël quand il a peur de mourir.", page: 403 },
    { start: "Toutes les jouissances de la vie se jouent autour de mon lit de mort", end: "et dansent comme de belles femmes devant moi", theme: "Désir", use: "Pour le supplice d'un homme riche qui ne peut rien vouloir.", page: 406 },
    { start: "La science est vaste,", end: "la vie humaine est bien courte.", theme: "Science", use: "Pour les limites du savoir devant la peau.", page: 459 },
    { start: "Elle était hier aux Bouffons, elle ira ce soir à l’Opéra,", end: "elle est partout.", theme: "Société", use: "Pour la dernière phrase sur Fœdora, image de la société.", page: 588 },
  ],
  oral: [
    {
      question: "La peau a-t-elle vraiment un pouvoir ?",
      hints: [
        { label: "Le surnaturel.", text: "Un texte gravé annonce la règle du pacte.", page: 70 },
        { label: "Le hasard.", text: "Les amis cherchaient déjà Raphaël avant son souhait.", page: 82 },
        { label: "Le doute.", text: "Aucun savant n'arrive à expliquer cette matière.", page: 481 },
      ],
    },
    {
      question: "Pauline et Fœdora : que représente chacune ?",
      hints: [
        { label: "Fœdora.", text: "Elle brille, elle reçoit, elle n'aime personne.", page: 221 },
        { label: "Pauline pauvre.", text: "Elle offre une bourse brodée à celui qui part.", page: 340 },
        { label: "L'épilogue.", text: "L'une est une vision, l'autre est partout.", page: 588 },
      ],
    },
    {
      question: "Pourquoi peut-on dire que Raphaël meurt avant de mourir ?",
      hints: [
        { label: "La vie réglée.", text: "Jonathas doit le soigner comme un enfant.", page: 393 },
        { label: "La barrière.", text: "Il veut être séparé du monde.", page: 406 },
        { label: "Le sommeil.", text: "À la fin, il vit dans le noir, presque sans pensée.", page: 575 },
      ],
    },
    {
      question: "Quelle image le roman donne-t-il de la science ?",
      hints: [
        { label: "Nommer.", text: "Raphaël se moque de savants qui inventent des noms.", page: 480 },
        { label: "Essayer.", text: "Le chimiste goûte la peau, puis l'attaque à l'acide.", page: 481 },
        { label: "Discuter.", text: "Trois médecins célèbres défendent trois systèmes.", page: 495 },
      ],
    },
  ],
  sheet: {
    story:
      "Ruiné, Raphaël de Valentin accepte une peau magique qui exauce ses vœux et rétrécit avec sa vie. Devenu riche, il cesse de désirer pour ne pas mourir. Il retrouve Pauline, qu'il aime. Ni la science ni la médecine ne le sauvent : un dernier désir le tue.",
    people: [
      { name: "Raphaël de Valentin", text: "jeune marquis pauvre, auteur d'un traité sur la volonté" },
      { name: "Le marchand", text: "vieil antiquaire qui lui donne la peau" },
      { name: "Pauline", text: "fille de sa logeuse, pauvre puis riche, qui l'aime" },
      { name: "Fœdora", text: "comtesse admirée, sans cœur" },
      { name: "Rastignac", text: "ami cynique qui le pousse à la dépense" },
      { name: "Jonathas", text: "vieux serviteur fidèle" },
    ],
    themes: [
      { name: "Le désir", text: "vouloir, c'est s'user" },
      { name: "L'argent", text: "il ouvre tout et ne guérit rien" },
      { name: "La science", text: "elle mesure, sans expliquer" },
      { name: "Le fantastique", text: "un objet impossible dans le Paris de 1830" },
    ],
    quotes: [1, 2, 5, 7, 9],
    passages: [
      { name: "La maison de jeu", page: 18 },
      { name: "Le pacte avec le marchand", page: 70 },
      { name: "L'héritage et la peau rétrécie", page: 376 },
      { name: "La mort de Raphaël", page: 583 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "Le roman paraît en 1831, un an après la révolution de Juillet. C'est l'un des premiers grands succès de Balzac. Plus tard, il le range dans les « Études philosophiques » de La Comédie humaine.",
          "L'action se passe au même moment. Les jeunes gens du banquet se moquent de tout, de la politique comme de la religion : ils ne croient plus aux grandes promesses.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Trois parties : un pacte, un retour en arrière, une fin. La deuxième partie, racontée par Raphaël, explique comment il en est venu à vouloir mourir au début.",
          "La taille de la peau sert d'horloge. Chaque fois qu'elle revient dans le récit, elle est plus petite, et le lecteur mesure le temps qui reste.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "Balzac mélange deux manières : des descriptions très précises (le magasin, la pension, les comptes de Raphaël) et un objet de conte oriental. Le fantastique paraît plus fort parce que le décor est vrai.",
          "Le mot « chagrin » a deux sens : un cuir grenu, et la peine. Le titre annonce donc à la fois l'objet et la souffrance.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "Le pacte rappelle celui de Faust, mais aucun diable n'apparaît : Raphaël se détruit par ses propres désirs.",
          "On peut lire ensuite « Le Père Goriot » : Rastignac y fait ses débuts à Paris. Ici, il est déjà sûr de lui et conseille les autres.",
        ],
      },
    ],
    passages: [
      { title: "Un adieu dans la rue", quote: "C’était, de sa part, un adieu à l’amour, à la femme !", comment: "Une simple rencontre devient une cérémonie : pour celui qui va mourir, tout est une dernière fois.", page: 28 },
      { title: "La règle du marchand", quote: "L’homme s’épuise par deux actes", comment: "Le vieil homme parle comme un savant qui énonce une loi. Le reste du roman en sera la preuve.", page: 73 },
      { title: "Vivre de peu", quote: "Trois sous de pain, deux sous de lait, trois sous de charcuterie", comment: "Balzac compte tout. L'énumération montre la pauvreté mieux qu'une plainte.", page: 192 },
      { title: "La vérité sur la peau", quote: "Il voyait la MORT.", comment: "Phrase courte et majuscules : au moment où il devient riche, Raphaël comprend ce qu'il a signé.", page: 378 },
      { title: "Le regard de Raphaël", quote: "Véritable regard de conquérant et de damné !", comment: "Deux mots opposés dans la même phrase : il peut tout, et il est perdu.", page: 397 },
      { title: "Avant le duel", quote: "pour vous tuer même, il me suffit de le désirer.", comment: "Raphaël prévient son adversaire. Son pouvoir est devenu une arme, et un fardeau.", page: 540 },
    ],
    questions: [
      { question: "Raphaël est-il victime de la peau ou de lui-même ?", plan: ["Un pacte clair, accepté en connaissance de cause.", "Des désirs qui l'avaient déjà détruit avant la peau.", "Un objet qui rend visible ce que fait toute passion."] },
      { question: "La Peau de chagrin est-il un roman réaliste ou fantastique ?", plan: ["Le Paris de 1830, l'argent, les métiers.", "Un talisman que rien n'explique.", "Le fantastique au service d'une critique de la société."] },
      { question: "Faut-il donner raison au marchand ?", plan: ["Sa sagesse : savoir plutôt que vouloir.", "Une vie sans désir est aussi une vie vide.", "Lui-même change d'avis et tombe amoureux."] },
    ],
  },
  checked: "2027-01-01",
};
