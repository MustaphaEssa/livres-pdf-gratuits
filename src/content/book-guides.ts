// Aides à la lecture affichées sur les fiches des livres français les mieux traités :
// citations expliquées, personnages (sans dévoiler la fin), durée de lecture.
// Chaque citation a été retrouvée dans le PDF du site ; `page` est la page du PDF (#page=N).
// À revérifier si un PDF est remplacé : la pagination changerait.

export interface GuideQuote {
  text: string;
  /** Qui parle ; absent quand c'est le narrateur */
  who?: string;
  /** Chapitre, acte ou partie : reste valable dans une autre édition */
  where: string;
  page: number;
  meaning: string;
  /** Passage de la fin du livre */
  ending?: boolean;
}

export interface BookGuide {
  /** Nombre de mots du texte, compté dans le PDF */
  words: number;
  /** À qui convient le livre, en une phrase */
  level: string;
  characters: { name: string; role: string }[];
  quotes: GuideQuote[];
  /** Article détaillé du blog */
  article?: { slug: string; label: string };
}

const READING_WORDS_PER_MINUTE = 230;

/** Durée de lecture en heures, arrondie à la demi-heure. */
export function readingHours(words: number): number {
  return Math.max(0.5, Math.round((words / READING_WORDS_PER_MINUTE / 60) * 2) / 2);
}

export const BOOK_GUIDES: Record<string, BookGuide> = {
  "pot-bouille": {
    words: 135000,
    level: "Lecture facile, souvent drôle, mais beaucoup de personnages : gardez la liste ci-dessous près de vous.",
    characters: [
      { name: "Octave Mouret", role: "jeune provincial ambitieux, nouveau locataire du quatrième étage" },
      { name: "Mme Josserand", role: "mère décidée à marier ses filles à tout prix" },
      { name: "Berthe Josserand", role: "sa fille cadette, lancée dans la chasse au mari" },
      { name: "Campardon", role: "architecte, qui vante partout l'honnêteté de la maison" },
      { name: "Duveyrier", role: "magistrat sévère en public, beaucoup moins en privé" },
      { name: "Adèle", role: "bonne des Josserand, au dernier rang de l'immeuble" },
    ],
    quotes: [
      { text: "Et habitée rien que par des gens comme il faut !", who: "Campardon", where: "chapitre I", page: 3, meaning: "L'architecte présente l'immeuble à Octave. Tout le roman va démentir cette phrase." },
      { text: "Derrière les belles portes d'acajou luisant, il y avait comme des abîmes d'honnêteté.", where: "chapitre I", page: 4, meaning: "Zola ironise : un abîme est profond, mais c'est aussi un endroit où l'on tombe." },
      { text: "Dehors, ça ne regarde personne.", who: "Campardon", where: "chapitre I", page: 5, meaning: "La vraie règle de la maison : la faute ne compte que si on la voit." },
      { text: "La religion moralise le mariage.", who: "Duveyrier", where: "chapitre V", page: 62, meaning: "Le magistrat fait la leçon en public, alors qu'il entretient une maîtresse." },
      { text: "C'était l'égout de la maison, qui en charriait les hontes", where: "chapitre VI", page: 70, meaning: "La cour de service, où les bonnes se crient ce que les salons cachent." },
      { text: "Jamais on ne paie une dot.", who: "l'oncle Bachelard", where: "chapitre VII", page: 80, meaning: "Le mariage bourgeois apparaît comme une petite escroquerie que tout le monde accepte." },
      { text: "Ayez de l'argent et vous serez considéré, monsieur.", who: "Mme Josserand", where: "chapitre XVI", page: 216, meaning: "Toute sa philosophie, jetée à un mari épuisé de travail." },
      { text: "C'est cochon et compagnie.", who: "Julie, une cuisinière", where: "chapitre XVIII", page: 250, ending: true, meaning: "La dernière phrase du roman juge toutes les maisons bourgeoises de Paris, et c'est une domestique qui la prononce." },
    ],
    article: { slug: "pot-bouille-zola-resume-analyse-bac-francais", label: "Résumé par chapitre, analyse et plans de dissertation" },
  },

  "therese-raquin": {
    words: 66000,
    level: "Roman court et tendu, facile à suivre. Certaines scènes sont dures, notamment à la morgue.",
    characters: [
      { name: "Thérèse", role: "jeune femme silencieuse, mariée à son cousin sans l'avoir choisi" },
      { name: "Camille Raquin", role: "son mari, employé fragile, gâté par sa mère" },
      { name: "Mme Raquin", role: "mère de Camille, ancienne mercière de Vernon" },
      { name: "Laurent", role: "ami d'enfance de Camille, peintre raté, robuste et paresseux" },
      { name: "Michaud", role: "ancien commissaire de police, invité du jeudi" },
      { name: "Grivet", role: "vieil employé, sûr de tout comprendre" },
    ],
    quotes: [
      { text: "il lui semblait qu'elle descendait dans la terre grasse d'une fosse", where: "chapitre III", page: 8, meaning: "Thérèse découvre la boutique du passage du Pont-Neuf. Le décor annonce déjà la mort." },
      { text: "elle se croyait enfouie au fond d'un caveau, en compagnie de cadavres mécaniques", where: "chapitre IV", page: 11, meaning: "Les soirées du jeudi vues par Thérèse : ses invités ne lui paraissent plus vivants." },
      { text: "Ils ont fait de moi une hypocrite et une menteuse", who: "Thérèse", where: "chapitre VII", page: 19, meaning: "Thérèse accuse son éducation. Zola montre comment un milieu façonne un caractère." },
      { text: "Que de crimes restent inconnus ! que d'assassins échappent à la justice des hommes !", who: "Michaud", where: "chapitre X", page: 28, meaning: "L'ancien policier parle devant ceux qui préparent un crime, et ne voit rien." },
      { text: "Ses remords étaient purement physiques.", where: "chapitre XXII", page: 70, meaning: "La thèse du livre : chez Laurent, ce sont les nerfs qui souffrent, pas la conscience." },
    ],
    article: { slug: "therese-raquin-zola-resume-analyse-bac-francais", label: "Résumé des 32 chapitres et analyse pour le bac technologique" },
  },

  germinal: {
    words: 164000,
    level: "Gros roman, mais très prenant. Le vocabulaire de la mine s'apprend en quelques pages.",
    characters: [
      { name: "Étienne Lantier", role: "ouvrier sans travail, qui arrive de nuit au pays des mines" },
      { name: "Catherine Maheu", role: "jeune fille de quinze ans, déjà ouvrière au fond" },
      { name: "La Maheude", role: "sa mère, qui tient la famille debout" },
      { name: "Chaval", role: "mineur brutal, rival d'Étienne" },
      { name: "Souvarine", role: "machiniste russe, partisan de tout détruire" },
      { name: "M. Hennebeau", role: "directeur de la mine, lui-même salarié de la Compagnie" },
    ],
    quotes: [
      { text: "Dans la plaine rase, sous la nuit sans étoiles, d'une obscurité et d'une épaisseur d'encre, un homme suivait seul la grande route de Marchiennes à Montsou", where: "première partie, chapitre I", page: 2, meaning: "L'ouverture du roman : un homme seul, de nuit, sans nom encore. Le noir du charbon est déjà partout." },
      { text: "Et le Voreux, au fond de son trou, avec son tassement de bête méchante, s'écrasait davantage", where: "première partie, chapitre I", page: 8, meaning: "La mine devient un animal qui avale les hommes. L'image revient dans tout le livre." },
      { text: "Du pain ! du pain ! du pain !", who: "les grévistes", where: "cinquième partie, chapitre IV", page: 180, meaning: "Le cri de la foule qui marche de fosse en fosse. La faim remplace les discours." },
      { text: "Rien n'est jamais fini, il suffit d'un peu de bonheur pour que tout recommence.", who: "Étienne", where: "septième partie, chapitre V", page: 281, ending: true, meaning: "Souvent citée comme une maxime joyeuse, la phrase est dite au fond de la mine, dans un moment désespéré." },
      { text: "Des hommes poussaient, une armée noire, vengeresse, qui germait lentement dans les sillons", where: "septième partie, chapitre VI", page: 289, ending: true, meaning: "La dernière phrase explique le titre : la révolte pousse sous terre comme le blé." },
    ],
  },

  "au-bonheur-des-dames": {
    words: 149000,
    level: "Un des Zola les plus accessibles. Les longues descriptions du magasin peuvent se lire vite.",
    characters: [
      { name: "Denise Baudu", role: "jeune orpheline venue de Valognes avec ses deux frères" },
      { name: "Octave Mouret", role: "patron du grand magasin, séducteur et homme d'affaires" },
      { name: "L'oncle Baudu", role: "drapier à l'ancienne, installé en face du magasin" },
      { name: "Bourdoncle", role: "bras droit de Mouret, qui se méfie des femmes" },
      { name: "Mme Desforges", role: "maîtresse de Mouret, cliente et rivale" },
    ],
    quotes: [
      { text: "cette mécanique à manger les femmes", where: "chapitre III", page: 48, meaning: "Le baron Hartmann comprend le système de Mouret : le magasin est une machine, et les clientes la nourrissent." },
      { text: "Vous savez qu'elles se rattraperont.", who: "le baron Hartmann", where: "chapitre III", page: 48, meaning: "Un avertissement que Mouret écarte d'un haussement d'épaules." },
      { text: "C'était la cathédrale du commerce moderne, solide et légère, faite pour un peuple de clientes.", where: "chapitre IX", page: 144, meaning: "La formule la plus connue du roman : acheter prend la place de la religion." },
      { text: "cette mécanique à écraser le monde", where: "chapitre XIII", page: 238, meaning: "Le regard de Denise : elle voit les petits commerces ruinés autant que la grandeur de l'œuvre." },
    ],
  },

  "madame-bovary": {
    words: 112000,
    level: "Langue claire, rythme lent. L'ironie de Flaubert se goûte mieux sans se presser.",
    characters: [
      { name: "Emma Bovary", role: "fille de fermier, nourrie de romans, déçue par son mariage" },
      { name: "Charles Bovary", role: "son mari, officier de santé, bon et peu brillant" },
      { name: "Rodolphe Boulanger", role: "propriétaire de la Huchette, séducteur expérimenté" },
      { name: "Léon Dupuis", role: "clerc de notaire, rêveur et timide" },
      { name: "M. Homais", role: "pharmacien de Yonville, bavard et content de lui" },
      { name: "M. Lheureux", role: "marchand qui vend à crédit, avec le sourire" },
    ],
    quotes: [
      { text: "les mots de félicité, de passion et d'ivresse, qui lui avaient paru si beaux dans les livres", where: "première partie, chapitre V", page: 20, meaning: "Tout le drame d'Emma tient ici : elle attend de la vie ce que les romans lui ont promis." },
      { text: "La conversation de Charles était plate comme un trottoir de rue", where: "première partie, chapitre VII", page: 23, meaning: "Une comparaison banale pour un homme banal. On la lit à travers l'ennui d'Emma." },
      { text: "Elle souhaitait à la fois mourir et habiter Paris.", where: "première partie, chapitre IX", page: 35, meaning: "Deux désirs sans commune mesure, mis sur le même plan : c'est l'ironie de Flaubert." },
      { text: "J'ai un amant ! un amant !", who: "Emma", where: "deuxième partie, chapitre IX", page: 97, meaning: "Emma se réjouit du mot autant que de l'homme : elle entre enfin dans un roman." },
      { text: "la parole humaine est comme un chaudron fêlé où nous battons des mélodies à faire danser les ours, quand on voudrait attendrir les étoiles", where: "deuxième partie, chapitre XII", page: 115, meaning: "Rodolphe ne croit pas Emma parce qu'elle parle comme les autres. Le narrateur, lui, la défend." },
      { text: "Emma retrouvait dans l'adultère toutes les platitudes du mariage.", where: "troisième partie, chapitre VI", page: 178, meaning: "La passion s'use comme le reste. La phrase fut jugée scandaleuse au procès de 1857." },
      { text: "C'est la faute de la fatalité !", who: "Charles", where: "troisième partie, chapitre XI", page: 216, ending: true, meaning: "Le « grand mot » de Charles, sincère et déjà usé : Rodolphe l'avait employé avant lui." },
    ],
  },

  "les-miserables-tome-i-fantine": {
    words: 110000,
    level: "Premier des cinq tomes. Le début, consacré à l'évêque, est lent ; Jean Valjean arrive au livre deuxième.",
    characters: [
      { name: "Jean Valjean", role: "ancien forçat, condamné pour le vol d'un pain" },
      { name: "Mgr Myriel", role: "évêque de Digne, qui vit pauvrement et ouvre sa porte à tous" },
      { name: "Fantine", role: "jeune ouvrière, mère d'une petite fille" },
      { name: "Cosette", role: "sa fille, confiée à des aubergistes" },
      { name: "Les Thénardier", role: "couple d'aubergistes sans scrupules" },
      { name: "Javert", role: "policier pour qui la loi ne se discute pas" },
    ],
    quotes: [
      { text: "Le coupable n'est pas celui qui y fait le péché, mais celui qui y a fait l'ombre.", who: "Mgr Myriel", where: "livre premier, chapitre IV", page: 12, meaning: "L'ignorance vient de la société : c'est elle que Hugo accuse d'abord." },
      { text: "la fin de la prostitution pour la femme, la fin de l'esclavage pour l'homme, la fin de la nuit pour l'enfant", who: "le conventionnel G.", where: "livre premier, chapitre X", page: 29, meaning: "Un vieux révolutionnaire explique à l'évêque ce qu'il a voté. C'est aussi le programme du roman." },
      { text: "Jean Valjean, mon frère, vous n'appartenez plus au mal, mais au bien. C'est votre âme que je vous achète", who: "Mgr Myriel", where: "livre deuxième, chapitre XII", page: 76, meaning: "L'évêque donne son argenterie au voleur. Toute la vie de Jean Valjean change ce matin-là." },
      { text: "Le suprême bonheur de la vie, c'est la conviction qu'on est aimé ; aimé pour soi-même, disons mieux, aimé malgré soi-même", where: "livre cinquième, chapitre IV", page: 115, meaning: "On cite souvent la phrase seule. Hugo y parle d'un aveugle entouré par l'affection de sa sœur." },
      { text: "Il existe toujours, mais il ne pèse plus que sur la femme, et il s'appelle prostitution.", where: "livre cinquième, chapitre XI", page: 129, meaning: "« Il », c'est l'esclavage. Hugo quitte le récit pour accuser directement son époque." },
    ],
  },

  "les-trois-mousquetaires": {
    words: 225000,
    level: "Long, mais les chapitres sont courts et finissent presque tous sur un suspense.",
    characters: [
      { name: "D'Artagnan", role: "jeune Gascon venu à Paris pour devenir mousquetaire" },
      { name: "Athos", role: "le plus noble et le plus secret des trois amis" },
      { name: "Porthos", role: "grand, fort et fier de ses habits" },
      { name: "Aramis", role: "mousquetaire qui jure de se faire homme d'Église" },
      { name: "Milady", role: "belle espionne au passé caché" },
      { name: "Le cardinal de Richelieu", role: "ministre de Louis XIII, adversaire et non simple méchant" },
    ],
    quotes: [
      { text: "battez-vous à tout propos ; battez-vous d'autant plus que les duels sont défendus", who: "M. d'Artagnan père", where: "chapitre I", page: 5, meaning: "Les conseils d'un père gascon à son fils. Ils seront suivis dès la première auberge." },
      { text: "Remettez-le sur son cheval orange, et qu'il s'en aille !", who: "le gentilhomme de Meung", where: "chapitre I", page: 8, meaning: "On se moque du vieux cheval de d'Artagnan : l'aventure commence par une blessure d'orgueil." },
      { text: "tous pour un, un pour tous, c'est notre devise, n'est-ce pas ?", who: "d'Artagnan", where: "chapitre IX", page: 70, meaning: "La devise est lancée par d'Artagnan, qui n'est pas encore mousquetaire. On la cite presque toujours à l'envers." },
      { text: "La vie est un chapelet de petites misères que le philosophe égrène en riant.", who: "Athos", where: "chapitre XLVIII", page: 357, meaning: "Athos calme d'Artagnan, qui attend le retour de son valet. Il conseille ensuite de se mettre à table." },
    ],
  },

  "cyrano-de-bergerac": {
    words: 37000,
    level: "Pièce en vers, plus facile à l'oral : lisez les tirades à voix haute.",
    characters: [
      { name: "Cyrano de Bergerac", role: "poète et soldat, brave devant tous, timide en amour" },
      { name: "Roxane", role: "sa cousine, précieuse, qui aime les belles phrases" },
      { name: "Christian de Neuvillette", role: "jeune cadet, beau, mais sans facilité de parole" },
      { name: "Le comte de Guiche", role: "grand seigneur habitué à obtenir ce qu'il veut" },
      { name: "Ragueneau", role: "pâtissier ami des poètes" },
      { name: "Le Bret", role: "ami fidèle et raisonnable de Cyrano" },
    ],
    quotes: [
      { text: "Ah ! non ! c'est un peu court, jeune homme !", who: "Cyrano", where: "acte I, scène 4", page: 17, meaning: "Un vicomte vient de dire que son nez est « très grand ». Cyrano lui montre comment on insulte avec esprit." },
      { text: "C'est un roc !... c'est un pic !... c'est un cap ! Que dis-je, c'est un cap ?... C'est une péninsule !", who: "Cyrano", where: "acte I, scène 4", page: 17, meaning: "La tirade du nez change de ton à chaque vers. Celui-ci est le ton « descriptif »." },
      { text: "À la fin de l'envoi, je touche.", who: "Cyrano", where: "acte I, scène 4", page: 19, meaning: "Il compose une ballade pendant qu'il se bat, et annonce le vers où il frappera." },
      { text: "Ne pas monter bien haut, peut-être, mais tout seul !", who: "Cyrano", where: "acte II, scène 8", page: 40, meaning: "La fin de la tirade des « Non, merci ! » : il refuse de réussir en flattant les puissants." },
      { text: "Un point rose qu'on met sur l'i du verbe aimer", who: "Cyrano", where: "acte III, scène 10", page: 58, meaning: "Il définit le baiser, caché sous le balcon. Roxane croit entendre Christian." },
      { text: "c'est bien plus beau lorsque c'est inutile !", who: "Cyrano", where: "acte V, scène 6", page: 97, ending: true, meaning: "On ne se bat pas pour gagner : toute la morale du personnage." },
      { text: "Mon panache.", who: "Cyrano", where: "acte V, scène 6", page: 98, ending: true, meaning: "Le dernier mot de la pièce. Le panache, c'est la plume du chapeau et l'élégance dans la bravoure." },
    ],
  },
};
