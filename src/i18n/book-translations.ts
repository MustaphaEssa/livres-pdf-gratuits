import type { Locale } from "./config";

/**
 * Présentations écrites à la main dans une AUTRE langue que celle du livre (la
 * présentation dans la langue du livre est en base, cf. scripts/book-descriptions).
 * À réserver aux fiches que Google montre déjà dans cette langue.
 */
export const BOOK_TRANSLATIONS: Record<string, Partial<Record<Locale, string>>> = {
  "l-ecuyere": {
    en: `L'Écuyère ("The Horsewoman") is a French novel by Paul Bourget, set in the Paris of 1902. Hilda Campbell, not yet twenty-two, trains and shows horses for her father Bob, an English dealer whose stables on the rue de Pomereu are a small corner of England near the Bois de Boulogne.

One April morning in the Bois, a prowler attacks her and a young aristocrat, Jules de Maligny, is hurt coming to her aid. Weeks of rides together follow, then a proposal. But Jules is charming, changeable and short of money, and a wealthy widow, Madame Tournade, has noticed him. Hilda's cousin Jack Corbin, who loves her in silence, sees the danger before she does.

Bourget, a member of the Académie française known for his psychological novels, sets the codes of two worlds against each other: English plain dealing and Parisian high society, stables and drawing rooms, hunting parties and marriages of convenience. The text offered here is the original French, free to read online or download.`,
  },
  // Livres en arabe (24 déc. 2026) : présentation arabe en base (lot 9), FR et EN ici,
  // pour que les pages FR et EN aient un vrai texte et soient indexées.
  "kalila-wa-dimna": {
    fr: `Kalila et Dimna est un recueil de fables animalières traduit en arabe au VIIIe siècle par Ibn al-Muqaffa, à partir d'une ancienne version persane dont l'origine lointaine est un recueil indien. Le livre repose sur un dialogue entre le roi de l'Inde Dabchalim et le philosophe Baydaba : le roi pose une question de politique ou de morale, et le sage répond par une histoire d'où naissent d'autres histoires.

Le titre vient des deux chacals Kalila et Dimna, héros du premier chapitre, où Dimna brise par la calomnie l'amitié entre le lion et le taureau Chatraba. Suivent la colombe au collier, les hiboux et les corbeaux, le singe et la tortue, et bien d'autres récits sur l'amitié, la ruse, la prudence et le bon gouvernement.

Chef-d'œuvre de la prose arabe ancienne, le livre a été lu pendant des siècles pour le plaisir comme pour apprendre à bien écrire, et La Fontaine s'en est inspiré pour certaines de ses fables. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `Kalila and Dimna is a collection of animal fables translated into Arabic in the 8th century by Ibn al-Muqaffa, from an older Persian version whose distant source is an Indian collection. The book is built as a dialogue between Dabshalim, king of India, and the philosopher Baydaba: the king asks about politics or morals, and the sage answers with a story that opens onto further stories.

It takes its name from two jackals, Kalila and Dimna, heroes of the first chapter, in which Dimna uses slander to destroy the friendship between the lion and the bull Shatraba. Later chapters bring the ring-necked dove, the owls and the crows, the monkey and the tortoise, and many more tales about friendship, cunning, caution and wise rule.

A masterpiece of early Arabic prose, it was read for centuries both for pleasure and as a model of good style, and it travelled into many languages. The text offered here is the original Arabic, free to read online or download.`,
  },
  "hayy-ibn-yaqdhan": {
    fr: `Hayy ibn Yaqdhan est un conte philosophique écrit au XIIe siècle par Ibn Tufayl, médecin et philosophe andalou qui vécut à la cour almohade de Marrakech. Son héros est un enfant qui grandit seul sur une île déserte, allaité et élevé par une gazelle, sans langage ni maître.

Le récit suit les étapes de sa découverte du monde : il apprend en observant les animaux, découvre le feu, dissèque le corps de la gazelle après sa mort pour comprendre le secret de la vie, puis contemple le ciel jusqu'à atteindre, par sa seule raison, la connaissance de Dieu. À la fin, il rencontre Absal, venu d'une île habitée, et le livre confronte la vérité trouvée par la raison à celle que les hommes reçoivent par la religion.

Court et prenant, ce texte traduit en latin au XVIIe siècle a marqué la pensée européenne ; on y voit souvent un ancêtre de Robinson Crusoé. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `Hayy ibn Yaqdhan is a philosophical tale written in the 12th century by Ibn Tufayl, an Andalusian physician and philosopher at the Almohad court in Marrakesh. Its hero is a child who grows up alone on an uninhabited island, nursed and raised by a gazelle, with no language and no teacher.

The story follows each stage of his discovery of the world: he learns by watching animals, discovers fire, dissects the gazelle's body after her death to understand the secret of life, then studies the sky until he reaches, by reason alone, the knowledge of God. At the end he meets Absal, a man from an inhabited island, and the book sets the truth found by reason beside the truth people receive through religion.

Short and absorbing, it was translated into Latin in the 17th century and influenced European thought; it is often seen as a forerunner of Robinson Crusoe. The text offered here is the original Arabic, free to read online or download.`,
  },
  "risalat-al-tawabi-wal-zawabi": {
    fr: `L'Épître des génies (Risalat al-Tawabi wa al-Zawabi) est un texte en prose plein d'esprit, écrit au XIe siècle par l'écrivain andalou Ibn Shuhayd de Cordoue. Dans la croyance arabe ancienne, chaque poète avait son « tabi », un génie compagnon qui l'inspirait.

Ibn Shuhayd raconte comment son propre génie, Zuhayr ibn Numayr, l'emmène au pays des djinns rencontrer les génies des grands poètes et prosateurs : Imru al-Qays, Abu Tammam, al-Buhturi, al-Mutanabbi, al-Jahiz ou Badi al-Zaman al-Hamadhani. Il discute avec eux, leur récite ses vers et sa prose, et tous reconnaissent son talent. Le voyage devient une critique littéraire pleine d'humour et une réponse à ses rivaux de Cordoue.

L'épître ne nous est parvenue qu'en fragments, conservés par Ibn Bassam dans sa Dhakhira. C'est l'un des textes les plus originaux de la littérature andalouse, souvent comparé à l'Épître du pardon d'al-Maarri. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `The Treatise of Familiar Spirits and Demons (Risalat al-Tawabi wa al-Zawabi) is a witty prose work written in the 11th century by the Andalusian author Ibn Shuhayd of Cordoba. In old Arab belief, every poet had a "tabi", a companion jinn who inspired him.

Ibn Shuhayd tells how his own jinn, Zuhayr ibn Numayr, carries him to the land of the jinn to meet the spirits of the great poets and prose writers: Imru al-Qays, Abu Tammam, al-Buhturi, al-Mutanabbi, al-Jahiz and Badi al-Zaman al-Hamadhani. He talks with them, recites his verse and prose, and each one praises his skill. The journey becomes playful literary criticism and a reply to his rivals in Cordoba.

The work survives only in fragments preserved by Ibn Bassam in his Dhakhira. It is one of the most original texts of Andalusian literature, often compared with al-Ma'arri's Epistle of Forgiveness. The text offered here is the original Arabic, free to read online or download.`,
  },
  "mafatih-al-ulum": {
    fr: `Les Clés des sciences (Mafatih al-Ulum) est une petite encyclopédie composée vers 976 par Abu Abd Allah Muhammad ibn Ahmad al-Khwarizmi, secrétaire à la cour des Samanides, et dédiée au vizir Abu al-Hasan al-Utbi. L'auteur n'est pas le mathématicien al-Khwarizmi, père de l'algèbre, malgré le même nom.

Le livre explique, science après science, les termes techniques qu'un lettré de son temps devait connaître. Il compte deux parties : les sciences arabes et religieuses (droit, théologie, grammaire, art du secrétaire, poésie, histoire), puis les sciences venues des autres peuples (philosophie, logique, médecine, arithmétique, géométrie, astronomie, musique, mécanique et alchimie). Chaque terme reçoit une définition courte et claire.

C'est une source précieuse pour connaître la langue des sciences au Xe siècle, utile au chercheur en histoire des sciences comme à l'étudiant qui cherche le sens d'un mot ancien. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `The Keys of the Sciences (Mafatih al-Ulum) is a short encyclopedia written around 976 by Abu Abd Allah Muhammad ibn Ahmad al-Khwarizmi, a secretary at the Samanid court, and dedicated to the vizier Abu al-Hasan al-Utbi. Despite the shared name, he is not al-Khwarizmi the mathematician behind algebra.

The book explains, one discipline at a time, the technical terms an educated man of the period needed. It has two parts: the Arabic and religious sciences (law, theology, grammar, the secretary's craft, poetry, history), then the sciences that came from other peoples (philosophy, logic, medicine, arithmetic, geometry, astronomy, music, mechanics and alchemy). Each term gets a short, clear definition.

It is a valuable source on the language of science in the 10th century, useful to historians of science and to students looking up an old term. The text offered here is the original Arabic, free to read online or download.`,
  },
  "al-nazarat-al-manfaluti": {
    fr: `Les Regards (al-Nazarat) réunit des articles et de courts récits de l'écrivain égyptien Mustafa Lutfi al-Manfaluti. Beaucoup ont d'abord paru dans le journal al-Muayyad, au Caire, au début du XXe siècle, avant d'être rassemblés en un livre qui a connu un grand succès.

Manfaluti y aborde les questions de son époque avec un style ému et touchant : la pauvreté et l'injustice, la place des femmes, l'éducation, l'imitation aveugle de l'Occident, la vertu et le vice. Certains textes sont des réflexions, d'autres des histoires tristes qui se terminent par une leçon morale.

Célèbre pour sa prose simple et soignée, le livre a été pour des générations de lecteurs arabes une école d'écriture et une porte d'entrée vers la lecture. Il reste une bonne introduction à la littérature de la Nahda. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `Al-Nazarat ("Views" or "Glances") gathers articles and short stories by the Egyptian writer Mustafa Lutfi al-Manfaluti. Many first appeared in the Cairo newspaper al-Muayyad in the early 20th century before being collected in a book that became very popular.

Manfaluti takes on the questions of his day in a warm, emotional style: poverty and injustice, the place of women, education, blind imitation of the West, virtue and vice. Some pieces are reflective essays, others sad tales that end with a moral lesson.

Known for its clear, polished prose, the book taught generations of Arab readers how to write and gave many of them a love of reading. It remains a good way into the literature of the Arab Nahda. The text offered here is the original Arabic, free to read online or download.`,
  },
  "rihla-ila-urubba-zaydan": {
    fr: `Voyage en Europe (Rihla ila Urubba) est le récit du voyage que fit Jurji Zaydan, fondateur de la revue al-Hilal et auteur de célèbres romans historiques, en Europe en 1912. Le livre a été publié en 1923, quelques années après la mort de l'auteur.

Zaydan décrit les villes européennes qu'il visite et la vie de leurs habitants, en s'arrêtant sur les écoles, les bibliothèques, les musées et les mœurs. Il ne se contente pas de décrire : il compare ce qu'il voit à la situation de l'Orient et se demande ce que les sociétés arabes peuvent emprunter à l'Occident et ce qu'elles doivent garder de leurs traditions.

Court et facile à lire, ce livre mêle récit de voyage et réflexion sur la société, et donne une image vivante de l'Europe à la veille de la Première Guerre mondiale vue par un intellectuel arabe de la Nahda. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `A Journey to Europe (Rihla ila Urubba) is Jurji Zaydan's account of his trip to Europe in 1912. Zaydan founded the magazine al-Hilal and wrote well-known historical novels; the book came out in 1923, some years after his death.

He describes the European cities he visited and the life of their people, pausing on schools, libraries, museums and customs. He does more than describe: he compares what he sees with conditions in the East and asks what Arab societies could take from the West and what they should keep of their own traditions.

Short and easy to read, it combines travel writing with social reflection and gives a lively picture of Europe on the eve of the First World War, seen by an Arab intellectual of the Nahda. The text offered here is the original Arabic, free to read online or download.`,
  },
  "dama-wa-ibtisama": {
    fr: `Une larme et un sourire (Dam'a wa Ibtisama) rassemble des textes en prose poétique écrits en arabe par Khalil Gibran dans sa jeunesse. La plupart ont paru dans le journal al-Muhajir à New York, avant d'être réunis en livre en 1914.

Comme l'annonce le titre, les textes passent de la tristesse à l'espoir : l'amour, la nature et la beauté, la vie et la mort, la compassion pour les pauvres et les opprimés, la nostalgie du Liban. On y trouve de courtes méditations, des contes symboliques et des prières, unis par la musique de la langue de Gibran.

C'est une belle porte d'entrée dans l'œuvre arabe de Gibran, avant ses livres en anglais comme Le Prophète. Les textes se lisent un par un, d'une traite ou au fil des jours. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `A Tear and a Smile (Dam'a wa Ibtisama) collects prose poems and short pieces that Kahlil Gibran wrote in Arabic as a young man. Most first appeared in the New York newspaper al-Muhajir before being gathered into a book in 1914.

As the title suggests, the pieces move between sorrow and hope: love, nature and beauty, life and death, compassion for the poor and the wronged, longing for Lebanon. They range from short meditations to symbolic tales and prayers, held together by the music of Gibran's language.

It is a fine introduction to Gibran's Arabic writing, before his English books such as The Prophet, and the pieces can be read one at a time or all at once. The text offered here is the original Arabic, free to read online or download.`,
  },
  "al-arwah-al-mutamarrida": {
    fr: `Les Esprits rebelles (al-Arwah al-Mutamarrida) est un recueil de nouvelles de Khalil Gibran paru en 1908. Il réunit quatre récits qui se déroulent au Liban : Warda al-Hani, Le Cri des tombes, Le Lit de la mariée et Khalil l'hérétique.

Les personnages se dressent contre les contraintes de la société de leur temps : une femme qui quitte un mariage sans amour, un jeune homme qui défie le pouvoir de l'émir et des religieux qui exploitent les paysans, une fiancée mariée à un autre que celui qu'elle aime. À travers eux, Gibran défend la liberté du cœur et la dignité humaine, et dénonce l'injustice et l'hypocrisie.

Le livre fit scandale à sa parution ; on raconte que des exemplaires furent brûlés à Beyrouth. C'est aujourd'hui l'un des livres arabes les plus connus de Gibran, et chaque nouvelle peut se lire séparément. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `Spirits Rebellious (al-Arwah al-Mutamarrida) is a collection of stories by Kahlil Gibran published in 1908. It contains four tales set in Lebanon: Warda al-Hani, The Cry of the Graves, The Bridal Bed and Khalil the Heretic.

Its characters stand up to the constraints of their society: a woman who leaves a loveless marriage, a young man who defies the power of the emir and of clergy who exploit the peasants, a bride married to someone other than the man she loves. Through them Gibran defends freedom of the heart and human dignity, and condemns injustice and hypocrisy.

The book caused a scandal when it appeared; copies are said to have been burned in Beirut. Today it is one of Gibran's best-known Arabic works, and each story can be read on its own. The text offered here is the original Arabic, free to read online or download.`,
  },
  "al-ajniha-al-mutakassira": {
    fr: `Les Ailes brisées (al-Ajniha al-Mutakassira) est un court roman de Khalil Gibran publié en 1912. Le narrateur se souvient de son premier amour, à dix-huit ans, à Beyrouth.

Il rencontre Salma Karama, la fille d'un vieil ami de son père, et un amour sincère naît entre eux. Mais l'évêque de la ville demande la main de Salma pour son neveu, Mansour Bey Ghalib, attiré par la fortune du père, qui n'ose pas refuser. Salma fait un mariage malheureux, et les deux amants ne se voient plus qu'en secret, pour de brefs moments, jusqu'à une fin tragique.

Dans une langue poétique et mélancolique, Gibran critique le mariage imposé et l'abus de pouvoir, et défend le droit des femmes à choisir leur vie. C'est l'une des œuvres arabes les plus célèbres du début du XXe siècle. Le texte proposé ici est l'original arabe, à lire en ligne ou à télécharger gratuitement.`,
    en: `The Broken Wings (al-Ajniha al-Mutakassira) is a short novel by Kahlil Gibran published in 1912. Its narrator looks back on his first love, at eighteen, in Beirut.

He meets Selma Karamy, the daughter of an old friend of his father's, and a sincere love grows between them. But the city's bishop asks for Selma's hand for his nephew, Mansour Bey Galib, with an eye on her father's wealth, and the father does not dare refuse. Selma's marriage is unhappy, and the two lovers can only meet in secret, briefly, until a tragic ending.

In poetic, melancholy prose, Gibran criticizes forced marriage and the abuse of power, and defends a woman's right to choose her own life. It is one of the best-known Arabic works of the early 20th century. The text offered here is the original Arabic, free to read online or download.`,
  },
};
