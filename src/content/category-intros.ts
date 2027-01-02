import type { Locale } from "@/i18n/config";

/**
 * Introductions des catégories (français et anglais), affichées sur la page 1.
 * Chaque livre conseillé doit être publié, rangé dans la catégorie et dans la langue du texte ;
 * la page retire d'elle-même un livre dépublié.
 */
export interface CategoryIntro {
  text: string[];
  picks: { slug: string; why: string }[];
}

export const CATEGORY_INTROS: Record<string, Partial<Record<Locale, CategoryIntro>>> = {
  romans: {
    fr: {
      text: [
        "Plus de la moitié des livres de ce rayon sont en anglais : pensez à filtrer par langue. En français, Balzac, Dumas et George Sand occupent le plus de place. Vous verrez aussi du théâtre, Molière et Shakespeare surtout, rangé ici.",
        "Le piège, ce sont les tomes. Le Comte de Monte-Cristo en a quatre, et rien ne sert de télécharger le troisième d'abord. Pour un livre entier et court, prenez Manon Lescaut : 82 pages dans notre fichier.",
      ],
      picks: [
        { slug: "le-comte-de-monte-cristo-tome-i", why: "Edmond Dantès est arrêté le jour de ses fiançailles. Sa vengeance occupe quatre tomes." },
        { slug: "madame-bovary", why: "Emma s'ennuie, s'endette et ment. Flaubert a été jugé pour ce livre en 1857." },
        { slug: "l-assommoir", why: "Gervaise, blanchisseuse, ouvre sa boutique puis la perd. C'est dur, autant le savoir." },
        { slug: "le-fantome-de-l-opera", why: "Leroux raconte cela comme une enquête, avec témoins et documents." },
        { slug: "manon-lescaut", why: "Des Grieux raconte lui-même comment il a tout gâché pour Manon." },
      ],
    },
    en: {
      text: [
        "This is the largest shelf in the library. English and American novels of the nineteenth and early twentieth centuries fill most of it, from Austen and Dickens to Wells and Fitzgerald. You will also find translations, and novels in French, Italian, German and Spanish.",
        "Many Victorian novels were first sold in several volumes, and some of our editions keep that division. Check the title for a volume number before you download. If you are not sure where to begin, start short: The Great Gatsby runs to fewer than a hundred pages here.",
      ],
      picks: [
        { slug: "pride-and-prejudice-jane-austen", why: "for the dialogue, and for two clever people who misjudge each other." },
        { slug: "frankenstein-or-the-modern-prometheus-mary-shelley", why: "for a creature far more eloquent than the films suggest." },
        { slug: "the-adventures-of-sherlock-holmes-arthur-conan-doyle", why: "twelve separate cases, so you can read one at a time." },
        { slug: "the-great-gatsby-f-scott-fitzgerald", why: "a short novel about money and a past that cannot be repeated." },
        { slug: "crime-and-punishment-fyodor-dostoyevsky", why: "for the duel between a guilty man and a patient investigator." },
      ],
    },
  },
  sciences: {
    fr: {
      text: [
        "Si vous cherchez un manuel récent de physique ou de médecine, vous ne le trouverez pas ici : il serait encore protégé. En français, ce rayon contient surtout des romans de Jules Verne, le dictionnaire d'architecture de Viollet-le-Duc, et Rousseau, qui a écrit aussi sur la botanique.",
        "Pour la nature, prenez Histoire d'un ruisseau, d'Élisée Reclus : 75 pages, écrites par un géographe. Pour la science-fiction avant la science-fiction, Les Xipéhuz de Rosny aîné tient en 29 pages.",
      ],
      picks: [
        { slug: "voyage-au-centre-de-la-terre", why: "un message codé, un volcan islandais et un professeur impatient : le Verne le plus facile à commencer." },
        { slug: "vingt-mille-lieues-sous-les-mers-complete", why: "pour le capitaine Nemo, savant génial et homme en colère." },
        { slug: "la-guerre-des-mondes", why: "l'invasion venue de Mars, vue par un homme ordinaire." },
        { slug: "le-cas-etrange-du-docteur-jekyll-un-logement-pour-la-nuit", why: "un médecin fait sur lui-même une expérience qu'il ne maîtrise plus." },
        { slug: "psychologie-des-foules", why: "un essai de 1895 très influent et très discuté, à lire avec recul." },
        { slug: "histoire-d-un-ruisseau", why: "un géographe suit l'eau, de la source au fleuve." },
      ],
    },
    en: {
      text: [
        "Most of the books on this shelf are science fiction and fantasy rather than textbooks. H. G. Wells has the largest place, next to Mary Shelley, Stevenson, George MacDonald and Algernon Blackwood.",
        "Wells trained as a science teacher, and it shows. He changes one thing, such as a machine, a drug or a visitor from Mars, and then asks what ordinary people would do. If you read several of his novels in the order they were published, you can watch his worries grow from biology to politics.",
      ],
      picks: [
        { slug: "the-time-machine", why: "his first novel, short enough for one evening, and a dark view of where class division may lead." },
        { slug: "the-island-of-doctor-moreau", why: "animals turned into people by surgery: the most disturbing of his early books." },
        { slug: "the-invisible-man-a-grotesque-romance", why: "it begins as a village comedy and ends as a manhunt." },
        { slug: "the-war-of-the-worlds", why: "the Martian landing, told from the roads around London." },
        { slug: "when-the-sleeper-wakes", why: "a man wakes after two centuries and finds that he owns most of the world." },
      ],
    },
  },
  histoire: {
    fr: {
      text: [
        "Attention, ce rayon mélange les historiens et les romanciers. En français, Dumas y a plus de volumes que n'importe quel historien, et il invente beaucoup. Pour un exposé, prenez plutôt Michelet, Thiers, Guizot ou les chroniques de Froissart.",
        "Même là, vérifiez. Michelet écrit au XIXe siècle, avec passion, et il a ses préférés. Son Histoire de France est publiée ici en volumes séparés : les années couvertes sont souvent dans le titre.",
      ],
      picks: [
        { slug: "les-femmes-de-la-revolution", why: "des portraits, 111 pages, le plus simple pour découvrir Michelet." },
        { slug: "memoires-d-outre-tombe-tome-1", why: "les souvenirs de Chateaubriand, avec son enfance en Bretagne." },
        { slug: "histoire-de-france-volume-1-19", why: "Michelet depuis le début : dix-huit autres volumes suivent." },
        { slug: "les-trois-mousquetaires-g13951", why: "un roman, à lire pour le plaisir et pas comme une preuve." },
      ],
    },
    en: {
      text: [
        "This shelf holds histories, diaries and memoirs, and also novels set in the past. The two belong together as long as you know which one you are reading. A diary tells you what one person saw. A historical novel tells you what its author imagined, often about a century later.",
        "The older histories were written with the opinions of their time, above all about empire and race. They are still worth reading, as evidence of how people once explained the world.",
      ],
      picks: [
        { slug: "the-diary-of-samuel-pepys-complete", why: "the plague and the Great Fire of London, written down day by day." },
        { slug: "narrative-of-the-life-of-frederick-douglass-an-american-slave", why: "slavery described by a man who escaped from it. Short and essential." },
        { slug: "a-short-history-of-the-world", why: "the whole story in brief chapters, as it was understood in 1922." },
        { slug: "a-tale-of-two-cities-charles-dickens", why: "the French Revolution as a novel, with fear on both sides." },
        { slug: "the-red-badge-of-courage-crane", why: "the American Civil War seen from inside one frightened soldier." },
      ],
    },
  },
  informatique: {
    fr: {
      text: [
        "Vous ne trouverez pas ici de manuel de programmation : les livres libres de droits sont presque tous plus anciens que l'ordinateur. Ce petit rayon réunit surtout des ouvrages sur les techniques, l'architecture et l'observation de la nature.",
        "Le plus proche de l'informatique est un livre sur les écritures secrètes. Coder un message, chercher la clé, essayer toutes les combinaisons : ces idées existaient bien avant les machines. Viollet-le-Duc, lui, explique les bâtiments du Moyen Âge pièce par pièce, comme un ingénieur.",
      ],
      picks: [
        { slug: "la-cryptographie-ou-l-art-d-ecrire-en-chiffres", why: "l'art des messages secrets avant l'ordinateur." },
        { slug: "dictionnaire-raisonne-de-l-architecture-francaise-du-xie-au-xvie-siecle-tome-1-a", why: "le premier tome d'un grand dictionnaire, consacré à la lettre A." },
        { slug: "la-cite-de-carcassonne", why: "une ville fortifiée, expliquée par l'architecte qui l'a restaurée." },
        { slug: "histoire-d-un-ruisseau", why: "un géographe suit l'eau depuis sa source, avec des mots simples." },
      ],
    },
    en: {
      text: [
        "There are no programming manuals here: almost every book in the public domain is older than the computer. This very small shelf gathers a few titles on engineering and on how things are made, including the craft of fiction.",
        "If you came looking for the early idea of a world run by machines, read Wells. In When the Sleeper Wakes he imagined moving streets, giant screens and machines that shout the news, decades before any of them existed.",
      ],
      picks: [
        { slug: "when-the-sleeper-wakes", why: "a future city controlled through its machines and its media." },
        { slug: "the-road-and-the-roadside", why: "country roads and the laws about them, in the Massachusetts of 1886." },
        { slug: "on-the-art-of-writing-fiction", why: "several authors explain how a story is put together." },
      ],
    },
  },
  religion: {
    fr: {
      text: [
        "Ce rayon parle surtout du christianisme, parce qu'il vient de vieux fonds européens et américains. Environ 190 livres sont en anglais et 140 en français. Certains auteurs sont croyants, d'autres très critiques ; nous ne prenons pas parti.",
        "En français, trois livres se répondent. En 1763, Voltaire publie le Traité sur la tolérance après l'exécution de Jean Calas, un protestant condamné à tort. En 1802, Chateaubriand défend le christianisme par la beauté de ses arts. En 1863, Renan raconte la vie de Jésus comme celle d'un homme, et le livre fait scandale.",
      ],
      picks: [
        { slug: "traite-sur-la-tolerance", why: "Voltaire prend la défense de Jean Calas, exécuté à tort. Court, et toujours actuel." },
        { slug: "le-genie-du-christianisme", why: "la défense d'une religion par ses arts, ses fêtes et ses cathédrales." },
        { slug: "vie-de-jesus", why: "le livre de Renan qui a fait scandale en 1863." },
        { slug: "l-imposture", why: "un roman de Bernanos sur un prêtre célèbre qui a perdu la foi." },
      ],
    },
    en: {
      text: [
        "This shelf does not argue for any belief. It brings together sermons, essays, novels about doubt and even detective stories, because G. K. Chesterton gave the job of solving crimes to a Catholic priest. Most of the authors write from a Christian background.",
        "Readers with no religious interest can still find a way in. Boethius wrote in prison, waiting for death, and turned to philosophy for comfort. Father Brown catches criminals because years of hearing confessions have taught him what people are capable of.",
      ],
      picks: [
        { slug: "the-innocence-of-father-brown", why: "the lightest way in: short mysteries with a real idea in each of them." },
        { slug: "the-consolation-of-philosophy", why: "a condemned man asks why good people suffer." },
        { slug: "orthodoxy", why: "how Chesterton came to believe, told with jokes and paradoxes." },
        { slug: "unspoken-sermons-series-i-ii-and-iii", why: "sermons by the author of The Princess and the Goblin, meant to be read, not heard." },
      ],
    },
  },
  philosophie: {
    fr: {
      text: [
        "Pour commencer, le plus court est le Supplément au Voyage de Bougainville, de Diderot : 29 pages dans notre fichier. Voltaire se lit par petits articles. Montaigne demande plus de patience à cause de sa langue ; notre édition donne le texte ancien, puis une version en français moderne.",
        "Vous allez aussi trouver une vingtaine de volumes de Balzac ici, et ce n'est pas une erreur : il a appelé « Études philosophiques » toute une partie de La Comédie humaine. La Peau de chagrin en fait partie.",
      ],
      picks: [
        { slug: "lettres-persanes-tome-i", why: "la société française vue par deux étrangers qui s'étonnent de tout." },
        { slug: "essais-de-montaigne-volume-i", why: "le texte ancien avec sa version en français moderne : ouvrez à « Des cannibales »." },
        { slug: "dictionnaire-philosophique", why: "des articles courts et mordants, à lire dans n'importe quel ordre." },
        { slug: "supplement-au-voyage-de-bougainville", why: "un dialogue bref sur nos lois et notre morale, face à celles de Tahiti." },
      ],
    },
    en: {
      text: [
        "You do not need any training to start here. Several of these books were written for friends, for a son, or for the author himself. Cicero gives his son advice on how to behave. Thoreau goes to live by a pond to find out how little he needs.",
        "The shelf also holds novels of ideas, mostly by H. G. Wells and G. K. Chesterton, who disagreed about almost everything. Reading one after the other is a good exercise: Wells trusts planning and science, Chesterton trusts tradition and common sense.",
      ],
      picks: [
        { slug: "walden-and-on-the-duty-of-civil-disobedience-henry-david-thoreau", why: "two years in a cabin, and a famous essay on refusing to obey." },
        { slug: "the-consolation-of-philosophy", why: "on luck, loss and happiness, written in prison." },
        { slug: "de-officiis", why: "what to do when the right choice and the useful one seem to differ." },
        { slug: "the-man-who-was-thursday-a-nightmare", why: "a spy story that turns into a question about the order of the world." },
        { slug: "the-anatomy-of-melancholy", why: "a huge and strange book on sadness, made for reading a page at a time." },
      ],
    },
  },
  poesie: {
    fr: {
      text: [
        "Un recueil de poèmes ne se lit pas comme un roman. Ouvrez-le au hasard, gardez ce qui vous touche, et lisez à voix haute : le rythme aide souvent à comprendre. Ce rayon va surtout de Hugo à Valéry, en passant par Baudelaire, Rimbaud et Apollinaire.",
        "Ces quatre livres forment un bon chemin, car on y voit le vers français changer. Hugo l'assouplit, Baudelaire y fait entrer la ville, Rimbaud passe à la prose, Apollinaire enlève toute la ponctuation.",
      ],
      picks: [
        { slug: "les-contemplations-aujourd-hui-1843-1856", why: "les poèmes du deuil, dont « Demain, dès l'aube »." },
        { slug: "l-oeuvre-poetique-de-charles-baudelaire-les-fleurs-du-mal", why: "une édition avec les variantes, pour voir Baudelaire corriger ses vers." },
        { slug: "une-saison-en-enfer", why: "la confession de Rimbaud, en quelques pages brûlantes." },
        { slug: "alcools", why: "« Zone », « Le Pont Mirabeau », et la ville moderne." },
      ],
    },
    en: {
      text: [
        "Long poems and short ones live side by side here. The great stories come first: Homer in English translation, and Chesterton's ballad of King Alfred. Shorter poems by Swinburne, Herrick, Goldsmith and Dunbar are there for a spare five minutes.",
        "There are several English versions of Homer on the site, in prose and in verse. Compare the first page of two of them before you choose, since the translator matters as much as the story. And read aloud when you can: most of these poems were made for the ear.",
      ],
      picks: [
        { slug: "the-odyssey-homer", why: "a man trying to get home, in Alexander Pope's rhymed verse." },
        { slug: "the-iliad-homer", why: "a few weeks of war and the anger of one man, in Samuel Butler's plain prose: the easiest place to start." },
        { slug: "the-ballad-of-the-white-horse", why: "King Alfred against the Danes, in verse that moves fast." },
        { slug: "the-deserted-village", why: "Goldsmith mourns a village emptied by wealth, in a poem you can finish in one sitting." },
        { slug: "the-complete-poems-of-paul-laurence-dunbar", why: "one of the first African American poets to become widely known." },
      ],
    },
  },
  biographies: {
    fr: {
      text: [
        "Mémoires, lettres, souvenirs d'enfance et portraits : ce rayon réunit des livres où quelqu'un raconte une vie, la sienne ou celle d'un autre. Quelques romans proches de la vie de leur auteur s'y trouvent aussi, comme ceux de Proust.",
        "Un auteur de mémoires choisit ce qu'il montre. Chateaubriand bâtit sa propre statue, Hugo note ce qu'il voit dans la rue, Colette se cache derrière sa mère. Demandez-vous toujours pour qui le livre a été écrit, et ce qu'il passe sous silence.",
      ],
      picks: [
        { slug: "choses-vues", why: "Victor Hugo en reporter : des scènes courtes, à lire dans le désordre." },
        { slug: "memoires-d-outre-tombe-d-apres-l-edition-ed-bire", why: "l'enfance à Combourg, puis la Révolution et l'exil." },
        { slug: "sido-colette", why: "le portrait d'une mère et d'un jardin, en peu de pages." },
        { slug: "memoires-de-garibaldi", why: "une vie de combats, traduite par Alexandre Dumas." },
        { slug: "roman-04hugo", why: "le jeune Hugo raconté à partir de ses lettres à son père." },
      ],
    },
    en: {
      text: [
        "Diaries, autobiographies and lives written by others share this shelf, along with a few novels told as if they were memoirs, such as Jane Eyre and David Copperfield. The difference matters: Jane Eyre calls itself an autobiography, but Jane never lived.",
        "Real lives can be just as surprising. Trollope lists what he was paid for each novel. Strachey takes four national heroes and removes the varnish. Douglass explains how learning to read became his way out of slavery.",
      ],
      picks: [
        { slug: "narrative-of-the-life-of-frederick-douglass-an-american-slave", why: "short, direct, and impossible to forget." },
        { slug: "the-diary-of-samuel-pepys-complete", why: "a man who never meant to be read so widely, in London in the 1660s." },
        { slug: "an-autobiography-of-anthony-trollope", why: "the working habits of a novelist, without any mystery." },
        { slug: "eminent-victorians", why: "four short lives that changed the way biography is written." },
      ],
    },
  },
};
