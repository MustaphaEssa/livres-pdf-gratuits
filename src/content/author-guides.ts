// « Par où commencer » : présentation écrite pour le site, affichée en haut des pages d'auteurs.
// Une langue absente n'affiche rien (la biographie seule reste). `start` : fiches publiées du site,
// dans la langue de la page. Tout lien est contrôlé avant publication.
import type { Locale } from "@/i18n/config";

export interface AuthorGuide {
  text: string[];
  start: { slug: string; title: string; why: string }[];
}

export const AUTHOR_GUIDE_TITLES: Partial<Record<Locale, { heading: string; books: string }>> = {
  fr: { heading: "Par où commencer ?", books: "Nos conseils de lecture" },
  en: { heading: "Where to start", books: "What to read first" },
  pt: { heading: "Por onde começar?", books: "As nossas sugestões de leitura" },
};

export const AUTHOR_GUIDES: Record<string, Partial<Record<Locale, AuthorGuide>>> = {
  "victor-hugo": {
    fr: {
      text: [
        "Hugo a écrit pendant plus de soixante ans : des poèmes, des pièces, des romans, des discours. On peut s'y perdre. Le plus simple est de choisir selon son temps, car ses livres courts valent ses grands livres.",
        "Une idée revient partout : la société fabrique une partie du mal qu'elle punit. Un forçat, une mère sans argent, un condamné à mort ont droit à la parole. Hugo aime aussi les contrastes, le rire à côté de l'horreur, le laid à côté du sublime. Ses longues descriptions peuvent ralentir la lecture ; à la première, vous avez le droit d'en sauter.",
      ],
      start: [
        { slug: "le-dernier-jour-d-un-condamne", title: "Le Dernier Jour d'un condamné", why: "court et direct : un homme compte les heures qui le séparent de la guillotine." },
        { slug: "les-miserables-tome-i-fantine", title: "Les Misérables, tome I", why: "Jean Valjean, Fantine, Javert : essayez ce premier tome, il donne vite envie des quatre autres." },
        { slug: "les-contemplations-hugo", title: "Les Contemplations", why: "ses poèmes les plus intimes, avant et après la mort de sa fille." },
      ],
    },
  },
  "honore-de-balzac": {
    fr: {
      text: [
        "La Comédie humaine compte près de quatre-vingt-dix romans et nouvelles, et personne ne vous oblige à les lire dans l'ordre. Chaque livre se comprend seul. Le plaisir vient ensuite, quand un personnage croisé dans une histoire réapparaît ailleurs, plus vieux, plus riche ou ruiné.",
        "Balzac regarde la France d'après Napoléon, où l'argent décide des mariages et des carrières. Ses débuts sont souvent lents : une maison, une rue, un mobilier. Tenez bon pendant vingt pages. Ces détails expliquent les personnages, et l'intrigue part ensuite très vite.",
      ],
      start: [
        { slug: "le-pere-goriot", title: "Le Père Goriot", why: "la meilleure porte d'entrée : un père ruiné par ses filles et un étudiant qui découvre Paris." },
        { slug: "la-maison-du-chat-qui-pelote-balzac-2", title: "La Maison du chat-qui-pelote", why: "une nouvelle à lire en une soirée, pour goûter le style." },
        { slug: "illusions-perdues", title: "Illusions perdues", why: "pour aller plus loin : la presse, l'édition et l'ambition d'un jeune poète." },
      ],
    },
  },
  "emile-zola": {
    fr: {
      text: [
        "Zola préparait ses romans comme un journaliste. Il descendait dans une mine, visitait un grand magasin, prenait des notes sur un marché. Les vingt volumes des Rougon-Macquart suivent une même famille, mais chacun raconte un milieu et se lit séparément.",
        "Il voulait montrer comment l'hérédité et le milieu pèsent sur une vie. Aujourd'hui, on retient surtout la force des foules, des machines et des lieux, qui semblent respirer. Certaines scènes sont dures. Si vous êtes sensible, évitez de commencer par les plus sombres.",
      ],
      start: [
        { slug: "germinal", title: "Germinal", why: "la grève des mineurs, son roman le plus étudié et l'un des plus forts." },
        { slug: "au-bonheur-des-dames", title: "Au Bonheur des Dames", why: "le plus lumineux : la naissance des grands magasins et une vendeuse qui ne cède pas." },
        { slug: "therese-raquin", title: "Thérèse Raquin", why: "bref et étouffant, écrit avant la grande série : un crime, puis la peur." },
      ],
    },
  },
  "guy-de-maupassant": {
    fr: {
      text: [
        "Une nouvelle de Maupassant se lit en vingt minutes et se retient longtemps. Il va droit au but : quelques personnages, une situation simple, une fin qui change tout. C'est l'auteur idéal pour reprendre la lecture ou préparer un texte en classe.",
        "Ses sujets sont la Normandie des paysans, les employés de Paris, la guerre de 1870 et la peur. Il ne fait presque jamais la morale ; il montre, et le lecteur juge. Ses romans gardent cette netteté. On les a longtemps placés derrière ses contes, à tort.",
      ],
      start: [
        { slug: "boule-de-suif", title: "Boule de suif", why: "la nouvelle qui l'a rendu célèbre : la lâcheté des gens bien, dans une diligence." },
        { slug: "le-horla", title: "Le Horla", why: "pour le fantastique : un homme se croit habité par un être invisible." },
        { slug: "bel-ami-illus-de-ferdinand-bac-maupassant", title: "Bel-Ami", why: "un arriviste sans talent réussit grâce aux femmes et aux journaux." },
      ],
    },
  },
  moliere: {
    fr: {
      text: [
        "Molière jouait lui-même dans ses pièces, et cela se sent : tout est fait pour la scène. Lisez à voix haute, même seul. Les répétitions, les quiproquos et les coups de bâton reprennent alors leur rythme.",
        "Ses comédies partent souvent d'une idée fixe. Un père ne pense qu'à son argent, un bourgeois veut devenir noble, un malade adore ses médecins. Toute la maison doit composer avec cette folie. On rit, mais la question reste sérieuse : comment vivre avec quelqu'un qui n'écoute plus personne ?",
      ],
      start: [
        { slug: "le-medecin-malgre-lui", title: "Le Médecin malgré lui", why: "une farce en trois actes courts, parfaite pour débuter." },
        { slug: "l-avare", title: "L'Avare", why: "en prose, rapide, avec le monologue de la cassette volée." },
        { slug: "le-tartuffe-ou-l-imposteur", title: "Le Tartuffe", why: "plus grave : un faux dévot s'empare d'une famille. La pièce fut interdite." },
      ],
    },
  },
  voltaire: {
    fr: {
      text: [
        "On garde de Voltaire l'image d'un philosophe ; il faut d'abord lire le conteur. Ses contes sont brefs, drôles et cruels. Un héros naïf traverse le monde, subit des malheurs absurdes, et le lecteur comprend ce que l'auteur ne dit jamais tout à fait.",
        "Ses cibles sont le fanatisme, la guerre, l'esclavage et les grands systèmes qui expliquent tout. Son arme est l'ironie. Le piège, pour un élève, est de prendre ses phrases au pied de la lettre : demandez-vous toujours si celui qui parle pense ce qu'il dit.",
      ],
      start: [
        { slug: "candide-ou-l-optimisme-voltaire", title: "Candide", why: "son chef-d'œuvre, court et rapide, très étudié au lycée." },
        { slug: "micromegas", title: "Micromégas", why: "un géant venu de Sirius observe les hommes : quatorze pages." },
        { slug: "traite-sur-la-tolerance", title: "Traité sur la tolérance", why: "l'affaire Calas, pour connaître le Voltaire qui se bat." },
      ],
    },
  },
  stendhal: {
    fr: {
      text: [
        "Stendhal écrit vite et sans décor inutile. Il préfère une idée juste à une belle phrase. Ses héros sont jeunes, orgueilleux, maladroits ; ils se regardent agir et se trompent souvent sur eux-mêmes. Le narrateur s'en amuse, mais il les aime.",
        "Derrière les histoires d'amour, il y a toujours la politique : comment avancer, quand on a du mérite mais pas de naissance ? L'Italie lui sert d'autre monde, plus libre et plus passionné. Peu lu de son vivant, il pariait sur les lecteurs du siècle suivant. Il a gagné.",
      ],
      start: [
        { slug: "le-rouge-et-le-noir-stendhal", title: "Le Rouge et le Noir", why: "l'ascension et la chute de Julien Sorel, fils de charpentier." },
        { slug: "la-chartreuse-de-parme-par-stendhal", title: "La Chartreuse de Parme", why: "une cour italienne, une évasion, et Waterloo vu par un garçon qui n'y comprend rien." },
        { slug: "vie-de-henri-brulard-stendhal", title: "Vie de Henri Brulard", why: "son autobiographie, pour ceux que l'homme intéresse." },
      ],
    },
  },
  "gustave-flaubert": {
    fr: {
      text: [
        "Flaubert pouvait passer des jours sur une page. Il lisait ses phrases à voix haute pour en éprouver le son. Le résultat paraît simple, et c'est le but : l'auteur s'efface, il ne dit pas ce qu'il faut penser.",
        "Ce silence a choqué. En 1857, on l'a jugé pour Madame Bovary, parce que le livre ne condamnait pas son héroïne. Ses personnages vivent d'idées toutes faites, prises dans les romans, les journaux ou les conversations. Flaubert détestait la bêtise et l'observait avec une patience de collectionneur.",
      ],
      start: [
        { slug: "trois-contes", title: "Trois contes", why: "« Un cœur simple » suffit pour comprendre son art ; les deux autres sont une légende et un récit antique." },
        { slug: "madame-bovary", title: "Madame Bovary", why: "l'ennui, les rêves et les dettes d'une femme de province." },
        { slug: "dictionnaire-des-idees-recues", title: "Dictionnaire des idées reçues", why: "à picorer : les lieux communs de son temps, et un peu du nôtre." },
      ],
    },
  },
  "alfred-de-musset": {
    fr: {
      text: [
        "Après l'échec de sa première pièce, Musset décide d'écrire du théâtre à lire, sans se soucier de la scène. Cette liberté explique les changements de lieu, les chœurs, le mélange du rire et du drame. On joue aujourd'hui ces pièces plus souvent que celles qui réussissaient alors.",
        "L'amour y est un jeu dangereux. Par orgueil ou par peur, les personnages se mentent, et quelqu'un d'autre paie. Musset avait vingt-trois ans quand il a écrit les plus belles. Ses poèmes et son roman reviennent sur la même blessure, avec moins de légèreté.",
      ],
      start: [
        { slug: "les-caprices-de-marianne-musset", title: "Les Caprices de Marianne", why: "deux amis, une femme mariée, une fin brutale : une bonne première pièce." },
        { slug: "uvres-completes-de-alfred-de-musset-tome-3", title: "Œuvres complètes, tome 3", why: "ce volume contient On ne badine pas avec l'amour, souvent étudié au lycée." },
        { slug: "la-confession-d-un-enfant-du-siecle", title: "La Confession d'un enfant du siècle", why: "le roman d'une génération née trop tard, et d'un amour abîmé." },
      ],
    },
  },
  "arthur-rimbaud": {
    fr: {
      text: [
        "Presque toute l'œuvre de Rimbaud tient en cinq ans. Il commence avant ses seize ans et s'arrête vers vingt ou vingt et un ans. Après, il voyage et fait du commerce en Arabie et en Éthiopie. Il ne publiera plus de poèmes.",
        "Les premiers textes sont les plus faciles d'accès : la route, la faim, la colère contre la guerre et la bourgeoisie. Ensuite, la langue se défait et les images se heurtent. Ne cherchez pas à tout traduire. Lisez lentement, repérez une image qui vous frappe, et repartez de là.",
      ],
      start: [
        { slug: "poesies-completes", title: "Poésies complètes", why: "on y trouve les poèmes de 1870, ceux du Cahier de Douai au programme du bac." },
        { slug: "une-saison-en-enfer", title: "Une saison en enfer", why: "seize pages en prose, le seul livre qu'il ait fait imprimer lui-même." },
        { slug: "lettres-de-jean-arthur-rimbaud", title: "Lettres de Jean-Arthur Rimbaud", why: "l'autre vie : le voyageur, loin de la littérature." },
      ],
    },
  },
  "jean-de-la-fontaine": {
    fr: {
      text: [
        "Tout le monde a appris une fable enfant ; peu de gens les ont relues adultes. Elles changent alors de goût. Le loup, le lion et l'âne parlent de justice, de pouvoir et d'argent, et la morale n'est pas toujours rassurante.",
        "La Fontaine emprunte ses histoires à Ésope et à d'autres. Son invention est dans la manière : des vers de longueurs différentes, un dialogue qui part sans prévenir, un détail qui fait voir la scène. Lisez-en deux ou trois à la fois, à voix haute, puis demandez-vous qui gagne et pourquoi.",
      ],
      start: [
        { slug: "fables-de-la-fontaine-2", title: "Fables", why: "le recueil, pour retrouver les célèbres et découvrir les autres." },
        { slug: "les-plus-belles-fables-de-la-fontaine", title: "Les Plus Belles Fables", why: "un choix court, pratique avec des enfants." },
        { slug: "lettres-de-la-fontaine-a-sa-femme", title: "Lettres à sa femme", why: "un voyage vers le Limousin, raconté avec humour : un La Fontaine qu'on connaît peu." },
      ],
    },
  },
  "pierre-corneille": {
    fr: {
      text: [
        "Chez Corneille, les personnages discutent au bord du gouffre. Ils doivent choisir entre deux devoirs, souvent l'amour et l'honneur, et chaque choix coûte cher. La beauté vient de là : ils pèsent leurs raisons à voix haute, en vers nets, faciles à retenir.",
        "On le réduit parfois à la tragédie héroïque. Il a pourtant commencé par des comédies, et Le Menteur est l'une des plus vives de son siècle. Nos volumes viennent d'une grande édition savante : les notes sont nombreuses, et vous pouvez les laisser de côté pour lire seulement la pièce.",
      ],
      start: [
        { slug: "uvres-de-p-corneille-tome-03", title: "Œuvres, tome 3", why: "le volume à choisir pour Le Cid." },
        { slug: "uvres-de-p-corneille-tome-04", title: "Œuvres, tome 4", why: "il contient Le Menteur, comédie d'un étudiant qui invente sa vie." },
      ],
    },
  },
  "prosper-merimee": {
    fr: {
      text: [
        "Mérimée raconte des histoires violentes sur un ton parfaitement calme. Un fusil, un poignard, une statue qui bouge : il rapporte les faits comme un voyageur poli, et ce sang-froid inquiète plus que des cris.",
        "Inspecteur des monuments historiques, il a parcouru la France et la Corse. Ses nouvelles en gardent le goût des coutumes et des ruines. Dans ses récits fantastiques, il laisse toujours deux explications possibles, une raisonnable et une autre. Le lecteur ne sait jamais laquelle croire.",
      ],
      start: [
        { slug: "la-venus-d-ille", title: "La Vénus d'Ille", why: "vingt pages, une statue antique et une nuit de noces : le fantastique en modèle réduit." },
        { slug: "colomba", title: "Colomba", why: "en Corse, une sœur veut que son frère venge leur père." },
        { slug: "oeuvres-completes-te10mr", title: "Colomba, suivi de La Mosaïque", why: "un recueil plus large, pour continuer avec ses contes et nouvelles." },
      ],
    },
  },
  "theophile-gautier": {
    fr: {
      text: [
        "Gautier voulait d'abord être peintre, et il écrit avec les yeux. Un costume, une façade, la lumière sur une place : ses descriptions sont précises et gourmandes. Il défendait l'idée que l'art n'a pas besoin d'être utile pour exister.",
        "Selon votre humeur, trois Gautier vous attendent. Le romancier aime les duels et les comédiens. Le poète cisèle de petites pièces froides et brillantes. Le voyageur regarde l'Espagne ou la Russie sans se prendre au sérieux. Ce dernier est souvent une bonne surprise.",
      ],
      start: [
        { slug: "le-capitaine-fracasse", title: "Le Capitaine Fracasse", why: "un baron pauvre suit une troupe d'acteurs : du roman de cape et d'épée, avec de l'humour." },
        { slug: "emaux-et-camees", title: "Émaux et Camées", why: "ses poèmes les plus connus, courts et très travaillés." },
        { slug: "voyage-en-espagne", title: "Voyage en Espagne", why: "un récit de route vivant, à lire par étapes." },
      ],
    },
  },
  "louis-hemon": {
    fr: {
      text: [
        "Louis Hémon, né à Brest, a vécu à Londres avant de partir pour le Canada en 1911. Il travaille dans une ferme près du lac Saint-Jean, observe, écrit un roman et l'envoie en France. En 1913, un train le tue en Ontario. Il n'a pas vu son livre en librairie.",
        "Ce roman, Maria Chapdelaine, a ensuite fait le tour du monde. Il parle de gens qui défrichent la forêt, prient et se taisent. L'écriture est dépouillée, attentive au froid, au travail et aux saisons. Ses autres textes sont moins connus et plus urbains.",
      ],
      start: [
        { slug: "maria-chapdelaine", title: "Maria Chapdelaine", why: "trois hommes, trois vies possibles, et un long hiver : commencez par celui-ci." },
        { slug: "la-belle-que-voila", title: "La Belle que voilà", why: "un recueil de nouvelles, pour découvrir un autre Hémon." },
        { slug: "itineraires", title: "Itinéraires", why: "quelques pages sur le voyage vers le Québec." },
      ],
    },
  },

  "jane-austen": {
    en: {
      text: [
        "Very little happens in a Jane Austen novel, and everything is at stake. A dance, a letter or a badly timed visit can decide a woman's whole future, because marriage is often the only way to a secure life.",
        "She is funnier than her reputation. Listen for the narrator, who often repeats a character's foolish opinion with a straight face. The heroines are clever but not always right, and the pleasure lies in watching them find out. If the manners feel distant, follow the money: who has it, who needs it, and who pretends not to care.",
      ],
      start: [
        { slug: "pride-and-prejudice-jane-austen", title: "Pride and Prejudice", why: "the best first choice, quick, witty and full of memorable dialogue." },
        { slug: "northanger-abbey-jane-austen", title: "Northanger Abbey", why: "short and playful, about a girl who has read too many Gothic novels." },
        { slug: "emma-jane-austen", title: "Emma", why: "for your second or third Austen: a matchmaker who misreads everyone." },
      ],
    },
  },
  "charles-dickens": {
    en: {
      text: [
        "Dickens published most of his novels in instalments, and readers waited for the next one as we wait for an episode. That explains the cliffhangers, the large casts and the characters you recognise by a single habit or phrase.",
        "As a boy he worked in a factory while his father was in a debtors' prison. He never forgot it. Lonely children, unpaid bills and heartless institutions fill his books, along with a great deal of comedy. Do not be put off by the length: read a few chapters at a time, as his first public did.",
      ],
      start: [
        { slug: "a-christmas-carol-in-prose-dickens", title: "A Christmas Carol", why: "one evening's reading, and a fair sample of his humour and anger." },
        { slug: "great-expectations-charles-dickens", title: "Great Expectations", why: "a blacksmith's boy is ashamed of the people who love him. Often studied at school." },
        { slug: "a-tale-of-two-cities-charles-dickens", title: "A Tale of Two Cities", why: "London and Paris during the Revolution, with a tighter plot than usual." },
      ],
    },
  },
  "william-shakespeare": {
    en: {
      text: [
        "Nobody understands every line of Shakespeare at first reading, and Elizabethan audiences probably missed some too. Read a short summary, then the play, aloud if you can. The verse guides you: a broken rhythm often means a troubled mind.",
        "His plots are borrowed; the people are his own. A murderer can be eloquent, a fool can be the wisest person on stage, and nobody explains who is right. That is why directors still disagree about these plays. Start with a short one, and watch a filmed performance alongside the text if it helps.",
      ],
      start: [
        { slug: "macbeth-william-shakespeare", title: "Macbeth", why: "one of the shortest tragedies: ambition, guilt and very little sleep." },
        { slug: "a-midsummer-night-s-dream-william-shakespeare", title: "A Midsummer Night's Dream", why: "lovers, fairies and terrible amateur actors, all lost in one wood." },
        { slug: "hamlet-william-shakespeare", title: "Hamlet", why: "longer and stranger, best once you are used to the language." },
      ],
    },
  },
  "mark-twain": {
    en: {
      text: [
        "Samuel Clemens took his pen name from a call used on Mississippi riverboats. He had been a printer, a river pilot and a reporter before he became famous, and his prose keeps the sound of people talking.",
        "He makes you laugh first and think afterwards. Behind the pranks stand slavery, greed and the lies respectable people tell themselves. Huckleberry Finn uses racist language that was common in the world it describes, and readers still argue about it. It is worth reading with that debate in mind, not around it.",
      ],
      start: [
        { slug: "the-adventures-of-tom-sawyer-complete-mark-twain", title: "The Adventures of Tom Sawyer", why: "a summer of mischief with a real murder in the middle." },
        { slug: "adventures-of-huckleberry-finn-mark-twain", title: "Adventures of Huckleberry Finn", why: "the great one: a boy and an enslaved man travel down the river." },
        { slug: "the-gilded-age-a-tale-of-today", title: "The Gilded Age", why: "political satire, written with Charles Dudley Warner, for curious readers." },
      ],
    },
  },
  "robert-louis-stevenson": {
    en: {
      text: [
        "Stevenson was ill for most of his life and travelled constantly in search of a better climate, ending his days in Samoa. His stories move the same way: something happens on nearly every page.",
        "He liked characters who are hard to judge. Long John Silver is a liar, a killer and the best company on the ship. Dr Jekyll is a respected man who wants to misbehave without paying for it. Children can enjoy the adventure; adults notice how uncertain the line between good and evil has become.",
      ],
      start: [
        { slug: "treasure-island-robert-louis-stevenson", title: "Treasure Island", why: "the map, the parrot, the one-legged sailor: most of our pirates come from here." },
        { slug: "the-strange-case-of-dr-jekyll-and-mr-hyde-robert-louis-stevenson", title: "The Strange Case of Dr Jekyll and Mr Hyde", why: "forty pages of mystery, even if you think you know the secret." },
      ],
    },
  },
  "joseph-conrad": {
    en: {
      text: [
        "English was Conrad's third language, after Polish and French. He learned it as a sailor and went on to write some of its most demanding prose. He had spent nearly twenty years at sea before publishing his first novel.",
        "In his stories a man is tested far from home and learns something he would rather not know. The facts arrive slowly, often through a narrator who doubts his own words. His view of Africa has been sharply criticised, notably by Chinua Achebe. Read him slowly, and keep that criticism beside you.",
      ],
      start: [
        { slug: "heart-of-darkness-joseph-conrad", title: "Heart of Darkness", why: "a voyage up an African river towards a man called Kurtz. Short but dense: take notes on who is speaking." },
      ],
    },
  },
  "edith-wharton": {
    en: {
      text: [
        "Edith Wharton grew up in the wealthy New York she later took apart. She knew which fork to use, which cousin could not be invited and how a family could ruin someone without raising its voice.",
        "Her novels are about people who want to leave and cannot. The cage is made of dinners, good taste and kindness. In 1921 she became the first woman to win the Pulitzer Prize for the Novel. She also lived in France for many years and organised relief work there during the First World War.",
      ],
      start: [
        { slug: "the-age-of-innocence-edith-wharton", title: "The Age of Innocence", why: "Newland Archer is engaged to the right woman when the wrong one comes home. Pay attention to what nobody says." },
      ],
    },
  },
  "charlotte-bronte": {
    en: {
      text: [
        "Charlotte Brontë first published as Currer Bell, a name that hid the fact that she was a woman. She had worked as a teacher and a governess, and she knew how it felt to be clever, poor and ignored in someone else's house.",
        "That experience gives her best-known novel its voice. Jane Eyre speaks directly to the reader, and she insists that she is worth as much as the people who pay her. The book mixes this frankness with Gothic effects: a dark mansion, strange laughter at night, a locked door.",
      ],
      start: [
        { slug: "jane-eyre-an-autobiography-charlotte-bronte", title: "Jane Eyre", why: "long, but easy to enter. If the school chapters feel slow, go on: Thornfield is worth the wait." },
      ],
    },
  },
  "emily-bronte": {
    en: {
      text: [
        "Emily Brontë wrote one novel and a small body of poems, then died at thirty. She rarely left the Yorkshire moors, and the wind seems to blow through every chapter of her book.",
        "Wuthering Heights surprised its first reviewers, who found it brutal. They were not wrong. It is less a love story than a study of obsession and revenge over two generations. The names repeat, and two narrators tell the story out of order, so draw a small family tree as you read. It helps a great deal.",
      ],
      start: [
        { slug: "wuthering-heights-emily-bronte", title: "Wuthering Heights", why: "give it three chapters: once Nelly Dean starts talking, the story becomes clear." },
      ],
    },
  },
  "mary-shelley": {
    en: {
      text: [
        "In the cold summer of 1816, a group of friends near Lake Geneva challenged one another to write a ghost story. Mary Shelley was eighteen. What she began there became one of the most imitated novels in the world.",
        "Films have given us a silent monster with bolts in his neck. The book is quite different. The creature reads, argues and suffers, and Frankenstein is the name of the young man who made him and ran away. The real question is not whether science is dangerous, but what we owe to those we bring into the world.",
      ],
      start: [
        { slug: "frankenstein-or-the-modern-prometheus-mary-shelley", title: "Frankenstein", why: "start with the letters, and do not skip the chapters told by the creature. They are the heart of the book." },
      ],
    },
  },
  "bram-stoker": {
    en: {
      text: [
        "Bram Stoker spent most of his working life running the Lyceum Theatre in London for the actor Henry Irving. He wrote in his spare time. His vampire was only a modest success at first; the stage and the cinema made him immortal.",
        "The novel has no single narrator. It is a file of diaries, letters, newspaper cuttings and telegrams, put together by people who are frightened and want proof. You often understand the danger before they do. It is also a very modern book for 1897, with its typewriters, phonographs and train timetables.",
      ],
      start: [
        { slug: "dracula-bram-stoker", title: "Dracula", why: "the first four chapters, in the castle, can be read almost as a complete story." },
      ],
    },
  },
  "f-scott-fitzgerald": {
    en: {
      text: [
        "Fitzgerald gave the Jazz Age its name and lived it at full speed. He earned a great deal, spent more, and died at forty-four believing himself forgotten. His fame came back after his death.",
        "He writes about money as other novelists write about love: as something people long for and misunderstand. His sentences are musical, and an object can carry a whole life, a green light or a pile of shirts. Read him once for the story, then return to the images. They do a large part of the work.",
      ],
      start: [
        { slug: "the-great-gatsby-f-scott-fitzgerald", title: "The Great Gatsby", why: "under a hundred pages in our PDF. Ask yourself, chapter by chapter, how far Nick can be trusted." },
      ],
    },
  },
  "nathaniel-hawthorne": {
    en: {
      text: [
        "One of Hawthorne's ancestors was a judge in the Salem witch trials. The writer was haunted by this, and his fiction keeps returning to the Puritans of New England: their courage, their rules and their taste for public shame.",
        "He is interested in secrets. Who hides a fault, who confesses it, and which of the two suffers more? His style is formal and full of symbols, so a scarlet letter or a patch of sunlight always means something. Read slowly, and notice how often he offers two explanations without choosing.",
      ],
      start: [
        { slug: "the-scarlet-letter-nathaniel-hawthorne", title: "The Scarlet Letter", why: "you may skip the long introduction on the Custom-House at first; the story opens at the prison door." },
      ],
    },
  },
  "fyodor-dostoyevsky": {
    en: {
      text: [
        "In 1849 Dostoyevsky stood before a firing squad. The sentence was changed at the last moment, and he spent four years in a Siberian prison camp instead. He came back with a knowledge of guilt and suffering that fills all his later work.",
        "His characters talk too much, contradict themselves and do harm for reasons they cannot explain. The plots are close to crime fiction, but the question is rarely who did it. Russian names are the main obstacle: each person has several. Keep a short list on a bookmark and the difficulty soon disappears.",
      ],
      start: [
        { slug: "crime-and-punishment-fyodor-dostoyevsky", title: "Crime and Punishment", why: "a student kills an old woman early in the book; everything after that is the punishment." },
      ],
    },
  },
  "m-e-mary-elizabeth-braddon": {
    en: {
      text: [
        "Mary Elizabeth Braddon was an actress before she became one of the best-selling novelists of Victorian England. Critics complained about her, libraries stocked her, and everybody read her. She wrote more than eighty novels.",
        "She helped to invent the sensation novel, an ancestor of today's psychological thriller. The crime does not happen in a dark alley but in a comfortable country house, and the suspect may be the charming hostess. Under the suspense lies a serious subject: what a woman without money could do to survive.",
      ],
      start: [
        { slug: "lady-audley-s-secret", title: "Lady Audley's Secret", why: "her most famous book: a perfect wife, a missing friend and an idle young lawyer who starts asking questions." },
        { slug: "the-doctor-s-wife-a-novel", title: "The Doctor's Wife", why: "a young wife lives through the novels she reads. Braddon had Madame Bovary in mind." },
        { slug: "henry-dunbar-a-novel", title: "Henry Dunbar", why: "another tale of crime, for readers who enjoyed the first." },
      ],
    },
  },

  "machado-de-assis": {
    pt: {
      text: [
        "Neto de escravos libertos, Machado de Assis quase não frequentou a escola e tornou-se o primeiro presidente da Academia Brasileira de Letras. Quase nunca saiu do Rio de Janeiro. Foi dali que observou, sem ilusões, a vaidade das pessoas bem-educadas.",
        "Os seus narradores conversam com o leitor, interrompem-se e mentem com elegância. Nada é dito com raiva; a crueldade chega num sorriso. Por isso convém ler duas vezes: primeiro pela história, depois para descobrir o que o narrador tentou esconder. Os capítulos são muito curtos, o que ajuda quem tem pouco tempo.",
      ],
      start: [
        { slug: "dom-casmurro", title: "Dom Casmurro", why: "Capitu traiu ou não traiu? Há mais de um século que os leitores discutem." },
        { slug: "memorias-posthumas-de-braz-cubas", title: "Memórias Póstumas de Brás Cubas", why: "um morto conta a sua vida, sem pressa e sem vergonha." },
        { slug: "papeis-avulsos", title: "Papéis Avulsos", why: "contos, entre eles «O Alienista»: o melhor começo se preferir textos breves." },
      ],
    },
  },
  "almeida-garrett": {
    pt: {
      text: [
        "Almeida Garrett viveu as guerras liberais, conheceu o exílio e voltou com uma missão: dar a Portugal um teatro e uma literatura modernos. Escreveu peças, poemas, romances e recolheu romances populares que o povo ainda cantava.",
        "O que mais surpreende hoje é o tom. Em vez da frase solene, encontramos alguém que conversa, brinca, perde o fio e volta atrás. O drama Frei Luís de Sousa é o contrário: seco, concentrado, sem uma cena a mais. Os nossos PDF conservam a ortografia antiga, a que o leitor se habitua em poucas páginas.",
      ],
      start: [
        { slug: "frei-luiz-de-sousa", title: "Frei Luís de Sousa", why: "três atos tensos, à volta de um homem que todos julgavam morto." },
        { slug: "viagens-na-minha-terra-completo", title: "Viagens na Minha Terra", why: "um passeio a Santarém, uma história de amor e muitas opiniões pelo caminho." },
        { slug: "fabulas-folhas-cahidas", title: "Fábulas. Folhas Caídas", why: "para conhecer o poeta do amor, já maduro." },
      ],
    },
  },
  "antero-de-quental": {
    pt: {
      text: [
        "Antero nasceu em Ponta Delgada e estudou em Coimbra, onde se tornou a voz de uma geração que queria mudar tudo: a literatura, a política, a religião. Foi também um homem doente e inquieto, que pôs fim à vida em 1891.",
        "Nos sonetos, um pensamento avança como numa demonstração e acaba muitas vezes numa pergunta. Deus, a morte, o sonho e a razão são personagens. Não tente ler o livro de seguida. Escolha um soneto, releia os dois tercetos finais e veja se respondem ao começo ou se o contradizem.",
      ],
      start: [
        { slug: "os-sonetos-completos-de-anthero-de-quental", title: "Os Sonetos Completos", why: "a obra essencial, e a mais estudada na escola." },
        { slug: "sonetos-de-anthero", title: "Sonetos de Antero", why: "treze páginas, para um primeiro contacto com o jovem poeta." },
        { slug: "manifesto-dos-estudantes-da-universidade-de-coimbra-a-opiniao-illustrada-do-paiz", title: "Manifesto dos Estudantes da Universidade de Coimbra", why: "o lado combativo, em seis páginas." },
      ],
    },
  },
};
