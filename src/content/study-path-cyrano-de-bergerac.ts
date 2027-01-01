// Rostand, « Cyrano de Bergerac » (1897) : PDF du site, texte du projet Gutenberg (points de suspension écartés).
import type { StudyPath } from "./study-paths";

export const CYRANO_DE_BERGERAC: StudyPath = {
  bookSlug: "cyrano-de-bergerac",
  title: "Cyrano de Bergerac",
  author: "Edmond Rostand",
  year: 1897,
  exam: "Suisse, maturité professionnelle fédérale",
  theme: "Le héros et son masque",
  source: {
    label: "liste officielle des ouvrages littéraires de l'EFMP (SEFRI)",
    url: "https://www.sbfi.admin.ch/dam/fr/sd-web/ELIzrG7GrlSM/EBMP_Liste%20literarischer%20Werke_f.pdf",
  },
  metaTitle: "Cyrano de Bergerac : résumé par acte, quiz et citations",
  metaDescription:
    "Cyrano de Bergerac acte par acte : résumé, quiz de 20 questions avec la page, citations, analyse, questions d'oral et fiche à imprimer.",
  lead: "Un poète au grand nez prête ses mots à un beau garçon pour séduire la femme qu'ils aiment tous les deux. Suivez la pièce acte par acte, avec la page de chaque réponse.",
  unit: { one: "Acte", many: "Actes" },
  chapterPages: [2, 25, 46, 65, 86],
  lastPage: 98,
  parts: [
    {
      title: "Une représentation à l'hôtel de Bourgogne",
      from: 1,
      to: 1,
      summary:
        "Paris, 1640. Dans un théâtre, le jeune Christian cherche à savoir qui est la femme qu'il aime : c'est Roxane. Cyrano chasse de la scène l'acteur Montfleury, se moque de son propre nez mieux que son adversaire, puis se bat en duel en composant une ballade. Il avoue à son ami Le Bret qu'il aime sa cousine Roxane. Elle lui fait demander un rendez-vous.",
      points: [
        "On parle de Cyrano longtemps avant de le voir : son entrée est préparée.",
        "La tirade du nez transforme une insulte en victoire.",
        "L'aveu à Le Bret montre la blessure cachée derrière le panache.",
      ],
    },
    {
      title: "La rôtisserie des poètes",
      from: 2,
      to: 2,
      summary:
        "Chez le pâtissier Ragueneau, Cyrano écrit une lettre d'amour. Roxane arrive, mais c'est pour lui dire qu'elle aime Christian, un nouveau cadet de sa compagnie. Cyrano promet de le protéger. Il refuse l'aide du puissant De Guiche, puis rencontre Christian, beau mais maladroit avec les femmes. Il lui propose un pacte : il écrira, Christian plaira.",
      points: [
        "Les « Ah ! » de Cyrano disent toute sa déception.",
        "La tirade « Non, merci » est une leçon de liberté.",
        "La lettre écrite pour lui devient la lettre d'un autre.",
      ],
    },
    {
      title: "Le baiser de Roxane",
      from: 3,
      to: 3,
      summary:
        "Christian veut parler seul à Roxane et échoue. Sous le balcon, dans la nuit, Cyrano lui souffle ses phrases, puis parle à sa place. Roxane est bouleversée ; c'est Christian qui reçoit le baiser. Un capucin marie les deux jeunes gens pendant que Cyrano retient De Guiche. Furieux, celui-ci envoie les cadets à la guerre.",
      points: [
        "La nuit permet à Cyrano d'être enfin sincère.",
        "La scène rappelle le balcon de Roméo et Juliette, avec un amoureux de trop.",
        "Comique et émotion alternent sans cesse.",
      ],
    },
    {
      title: "Les cadets de Gascogne",
      from: 4,
      to: 4,
      summary:
        "Au siège d'Arras, les soldats ont faim. Chaque jour, Cyrano traverse les lignes pour poster une lettre à Roxane. Elle arrive en carrosse, avec des vivres, et dit à Christian qu'elle l'aime maintenant pour son âme. Christian comprend qu'elle aime Cyrano sans le savoir. Il veut qu'elle choisisse, mais il est tué au premier coup de feu. Cyrano se tait.",
      points: [
        "Christian n'est pas un sot : il fait preuve de noblesse.",
        "Cyrano allait parler ; la mort de Christian le condamne au silence.",
        "La scène de guerre est aussi une scène de repas et de théâtre.",
      ],
    },
    {
      title: "La gazette de Cyrano",
      from: 5,
      to: 5,
      summary:
        "Quinze ans plus tard, Roxane vit en deuil dans un couvent. Cyrano, pauvre et entouré d'ennemis, vient la voir chaque samedi. Ce jour-là, il est blessé à mort et le cache. Il lit tout haut la dernière lettre alors que la nuit est tombée : Roxane comprend enfin. Il meurt debout, l'épée à la main.",
      points: [
        "L'automne et la tombée du jour accompagnent la mort du héros.",
        "La vérité éclate par la voix, comme au balcon.",
        "Le dernier mot de la pièce est « panache ».",
      ],
    },
  ],
  quiz: [
    { question: "Que fait Ragueneau dans la vie ?", options: ["Il est pâtissier", "Il est acteur", "Il est soldat"], answer: 0, proof: "*Le pâtissier* des comédiens et des poètes !", page: 7 },
    { question: "Qui Cyrano a-t-il interdit de scène pour un mois ?", options: ["Bellerose", "Montfleury", "Molière"], answer: 1, proof: "*Il fit à Montfleury*, messieurs, qu'il prit en haine, Défense, pour un mois, de reparaître en scène.", page: 7 },
    { question: "Comment Cyrano répond-il au vicomte qui critique son nez ?", options: ["Il s'en va", "Il pleure", "Il trouve cela un peu court"], answer: 2, proof: "Ah ! non ! *c'est un peu court, jeune homme !*", page: 17 },
    { question: "Que promet Cyrano pendant le duel ?", options: ["De composer une ballade", "De fermer les yeux", "De rendre son épée"], answer: 0, proof: "Je vais tout ensemble *en faire une et me battre*", page: 18 },
    { question: "Qui est Roxane pour Cyrano ?", options: ["Sa sœur", "Sa cousine", "Sa femme"], answer: 1, proof: "Magdeleine Robin, *ta cousine ?*", page: 22 },
    { question: "Pourquoi Cyrano n'ose-t-il pas lui parler d'amour ?", options: ["Il est trop pauvre", "Il est déjà marié", "Il se trouve trop laid"], answer: 2, proof: "De me *sentir si laid*, parfois, tout seul", page: 22 },
    { question: "Qui Roxane aime-t-elle ?", options: ["Christian de Neuvillette", "De Guiche", "Le Bret"], answer: 0, proof: "*Baron Christian de Neuvillette.*", page: 33 },
    { question: "Que promet Cyrano à Roxane ?", options: ["De se battre avec Christian", "D'être l'ami de Christian", "D'éloigner Christian"], answer: 1, proof: "Vous serez son ami ? CYRANO: *Je le serai.*", page: 34 },
    { question: "Que refuse Cyrano dans la tirade « Non, merci » ?", options: ["De partir à la guerre", "D'écrire des vers", "D'avoir un protecteur puissant"], answer: 2, proof: "*Chercher un protecteur puissant*, prendre un patron", page: 39 },
    { question: "Quel est le défaut de Christian, selon lui-même ?", options: ["Il ne sait pas parler d'amour", "Il a peur de se battre", "Il est jaloux"], answer: 0, proof: "*Qui ne savent parler d'amour.*", page: 44 },
    { question: "Quel marché Cyrano propose-t-il à Christian ?", options: ["Se battre pour Roxane", "Séduire Roxane à deux", "Quitter Paris"], answer: 1, proof: "Dis, veux-tu *qu'à nous deux nous la séduisions ?*", page: 44 },
    { question: "Que dit Christian quand il parle seul à Roxane ?", options: ["Un poème", "Une insulte", "Seulement « Je vous aime »"], answer: 2, proof: "*Je vous aime.* ROXANE (fermant les yeux): Oui, parlez-moi d'amour.", page: 52 },
    { question: "Pourquoi la nuit plaît-elle à Cyrano sous le balcon ?", options: ["On se parle sans se voir", "Il fait plus frais", "De Guiche dort"], answer: 0, proof: "Se parler doucement, *sans se voir*.", page: 55 },
    { question: "Que fait Cyrano pendant le mariage ?", options: ["Il signe l'acte", "Il retient De Guiche un quart d'heure", "Il chante"], answer: 1, proof: "*Le quart d'heure est passé*, Monsieur, je vous délivre", page: 64 },
    { question: "Pourquoi Cyrano risque-t-il sa vie chaque matin à Arras ?", options: ["Pour chercher du pain", "Pour espionner", "Pour porter une lettre"], answer: 2, proof: "*Pour porter une lettre*, à chaque jour levant", page: 66 },
    { question: "Pourquoi Roxane aime-t-elle maintenant Christian ?", options: ["Pour son âme", "Pour son courage", "Pour sa fortune"], answer: 0, proof: "Et ce n'est plus que *pour ton âme* que je t'aime !", page: 81 },
    { question: "Que veut Christian quand il comprend la vérité ?", options: ["Tuer Cyrano", "Que Roxane choisisse", "Rentrer à Paris"], answer: 1, proof: "parle, et *qu'elle préfère L'un de nous deux !*", page: 83 },
    { question: "Que dit Cyrano à Christian mourant ?", options: ["Qu'il ne dira rien", "Qu'il part", "Que Roxane l'aime encore"], answer: 2, proof: "J'ai tout dit. *Ce toi qu'elle aime encor !*", page: 85 },
    { question: "Comment Roxane comprend-elle qui écrivait les lettres ?", options: ["Cyrano lit la lettre alors qu'il fait nuit", "Le Bret le lui dit", "Elle reconnaît l'écriture"], answer: 0, proof: "Comment pouvez-vous lire à présent ? *Il fait nuit.*", page: 94 },
    { question: "De quoi Cyrano meurt-il ?", options: ["D'un duel", "D'un coup de bûche donné par un laquais", "De la blessure d'Arras"], answer: 1, proof: "Par derrière, *par un laquais, d'un coup de bûche !*", page: 96 },
  ],
  quotes: [
    { start: "Ah, c'est le plus exquis", end: "des êtres sublunaires !", theme: "Amitié", use: "Pour le portrait de Cyrano fait par Le Bret avant son entrée.", page: 8 },
    { start: "Si le long de ce nez", end: "une larme coulait !", theme: "Laideur", use: "Pour la souffrance cachée derrière la moquerie.", page: 22 },
    { start: "Grimper par ruse", end: "au lieu de s'élever par force ?", theme: "Liberté", use: "Pour le refus de la flatterie.", page: 39 },
    { start: "N'écrire jamais rien", end: "qui de soi ne sortît", theme: "Liberté", use: "Pour l'idéal de l'écrivain indépendant.", page: 40 },
    { start: "Je serai ton esprit,", end: "tu seras ma beauté.", theme: "Masque", use: "Pour le pacte entre Cyrano et Christian.", page: 45 },
    { start: "Moi je ne suis qu'une ombre,", end: "et vous qu'une clarté !", theme: "Amour", use: "Pour la scène du balcon et le jeu de l'ombre.", page: 55 },
    { start: "Oui, je veux être aimé moi-même,", end: "ou pas du tout !", theme: "Amour", use: "Pour la noblesse de Christian.", page: 83 },
    { start: "Et pendant quatorze ans, il a joué ce rôle", end: "D'être le vieil ami qui vient pour être drôle !", theme: "Masque", use: "Pour la découverte du secret.", page: 94 },
    { start: "J'aurai tout manqué,", end: "même ma mort.", theme: "Échec", use: "Pour le bilan amer du héros.", page: 96 },
    { start: "Mais on ne se bat pas", end: "dans l'espoir du succès !", theme: "Héroïsme", use: "Pour définir le panache : se battre même sans espoir.", page: 97 },
  ],
  oral: [
    {
      question: "Qu'est-ce que le panache ?",
      hints: [
        { label: "Le duel.", text: "Cyrano se bat et compose une ballade en même temps.", page: 18 },
        { label: "L'indépendance.", text: "Il préfère être pauvre plutôt que flatteur.", page: 40 },
        { label: "Le dernier mot.", text: "Il emporte son panache sans une tache.", page: 98 },
      ],
    },
    {
      question: "Christian est-il seulement un bel idiot ?",
      hints: [
        { label: "Il se connaît.", text: "Il avoue qu'il ne sait pas parler aux femmes.", page: 44 },
        { label: "Il veut être vrai.", text: "Il refuse de continuer à jouer un rôle.", page: 52 },
        { label: "Il est juste.", text: "Il demande à Cyrano de tout dire à Roxane.", page: 83 },
      ],
    },
    {
      question: "Pourquoi Cyrano se tait-il pendant toutes ces années ?",
      hints: [
        { label: "La peur du ridicule.", text: "Il craint d'être moqué.", page: 56 },
        { label: "La fidélité au mort.", text: "Christian est mort en croyant être aimé.", page: 85 },
        { label: "Le rôle.", text: "Il a été « celui qui souffle et qu'on oublie ».", page: 96 },
      ],
    },
    {
      question: "La pièce est-elle une comédie ou une tragédie ?",
      hints: [
        { label: "Le rire.", text: "La tirade du nez joue sur tous les tons.", page: 17 },
        { label: "Le sentiment.", text: "La scène du balcon mélange jeu et émotion.", page: 57 },
        { label: "La mort.", text: "Cyrano meurt sur scène, mais en plaisantant encore.", page: 97 },
      ],
    },
  ],
  sheet: {
    story:
      "Cyrano, poète et soldat au nez immense, aime sa cousine Roxane, qui aime le beau Christian. Il prête ses mots à Christian, qui épouse Roxane puis meurt à la guerre. Cyrano garde le secret. Roxane ne comprend qu'à la fin, quand il est mourant, que l'âme qu'elle aimait était la sienne.",
    people: [
      { name: "Cyrano", text: "cadet de Gascogne, poète, bretteur, au nez immense" },
      { name: "Roxane", text: "sa cousine, précieuse, aime le beau langage" },
      { name: "Christian", text: "beau, courageux, sans éloquence" },
      { name: "De Guiche", text: "noble puissant, amoureux de Roxane" },
      { name: "Le Bret", text: "l'ami fidèle qui gronde Cyrano" },
      { name: "Ragueneau", text: "le pâtissier poète" },
    ],
    themes: [
      { name: "L'être et le paraître", text: "l'esprit de l'un, la beauté de l'autre" },
      { name: "L'amour caché", text: "aimer sans pouvoir le dire" },
      { name: "La liberté", text: "ne dépendre de personne" },
      { name: "Le panache", text: "le courage avec élégance" },
    ],
    quotes: [3, 4, 5, 8, 9],
    passages: [
      { name: "La tirade du nez", page: 17 },
      { name: "« Non, merci »", page: 39 },
      { name: "Le balcon", page: 55 },
      { name: "La lecture de la lettre", page: 94 },
      { name: "La mort de Cyrano", page: 97 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexte",
        paragraphs: [
          "La pièce est créée à Paris en décembre 1897. C'est un triomphe immédiat, alors que le drame en vers semblait passé de mode.",
          "Un vrai Cyrano de Bergerac a existé au XVIIe siècle : il était écrivain et soldat, et il a imaginé un voyage dans la lune. Rostand s'inspire de lui très librement.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Cinq actes, cinq lieux : un théâtre, une boutique, une place, un camp, un couvent. Les quatre premiers se passent en 1640, le dernier quinze ans plus tard.",
          "Chaque acte a son grand moment : le duel, le pacte, le balcon, la mort de Christian, la lettre. Le dernier répond au troisième : deux fois la nuit, deux fois la voix de Cyrano.",
        ],
      },
      {
        title: "Écriture",
        paragraphs: [
          "La pièce est écrite en alexandrins, mais les vers sont souvent coupés entre plusieurs personnages : le dialogue reste vif.",
          "Rostand mélange les tons, comme le voulait le drame romantique de Victor Hugo : jeux de mots, cuisine, guerre, grands sentiments.",
        ],
      },
      {
        title: "Pour aller plus loin",
        paragraphs: [
          "On peut comparer la pièce à « Hernani » : un héros hors la loi, un amour contrarié, une fin sur la mort. Mais Cyrano rit de lui-même, ce qu'Hernani ne fait pas.",
          "Le thème du double se retrouve partout : Cyrano et Christian ne forment un héros complet qu'à deux.",
        ],
      },
    ],
    passages: [
      { title: "La tirade du nez", quote: "Que dis-je, c'est un cap ?", comment: "La phrase se corrige elle-même et va toujours plus loin. Cyrano prouve que l'esprit est du côté de celui qu'on insulte.", page: 17 },
      { title: "L'ombre sur le mur", quote: "L'ombre de mon profil sur le mur du jardin !", comment: "Le rêve d'amour est coupé net par une image : Cyrano voit son nez et se réveille.", page: 22 },
      { title: "« C'est le thème »", quote: "C'est le thème. Brodez, brodez.", comment: "Roxane parle d'amour comme d'une broderie. La réplique fait rire et montre ce qui manque à Christian.", page: 52 },
      { title: "Le style contre le cœur", quote: "Je le hais dans l'amour ! C'est un crime", comment: "Cyrano, maître des beaux mots, les rejette : pour la première fois il parle sans jouer.", page: 56 },
      { title: "Les feuilles d'automne", quote: "Veulent que cette chute ait la grâce d'un vol !", comment: "Cyrano parle des feuilles et de lui-même. Le spectateur sait qu'il va mourir, Roxane non.", page: 93 },
      { title: "L'épitaphe", quote: "Qui fut tout, et qui ne fut rien", comment: "Cyrano écrit lui-même les vers de sa tombe. L'opposition résume sa vie : tous les talents, aucun succès.", page: 97 },
    ],
    questions: [
      { question: "Cyrano est-il un héros ou un vaincu ?", plan: ["Il échoue en amour, en gloire, et même dans sa mort.", "Il gagne tous ses combats d'honneur et d'esprit.", "Sa grandeur vient de ce qu'il se bat sans espoir."] },
      { question: "Le mensonge des lettres est-il une trahison ?", plan: ["Roxane est trompée par les deux hommes.", "Les sentiments, eux, sont vrais.", "Une « généreuse imposture » qui coûte leur bonheur à tous les trois."] },
      { question: "Pourquoi cette pièce plaît-elle encore ?", plan: ["Un spectacle varié, drôle et rapide.", "Un héros complexé auquel on s'attache.", "Une langue qui fait de la parole une action."] },
    ],
  },
  checked: "2027-01-01",
};
