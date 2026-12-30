// Deux articles (FR) rédigés le 2026-12-30 : citations célèbres vérifiées dans nos PDF, et
// comparaison de trois traductions de Don Quichotte. Pages = pages des PDF du site (#page=N).

const lire = (slug, n, label = `p. ${n}`) => `[${label}](/livre/${slug}/lire#page=${n})`;

const HAMLET = "hamlet";
const VIARDOT = "l-ingenieux-hidalgo-don-quichotte-de-la-manche-tome-i";
const VIARDOT_2 = "l-ingenieux-hidalgo-don-quichotte-de-la-manche-tome-ii";
const FURNE = "l-ingenieux-chevalier-don-quichotte-de-la-manche";
const FLORIAN = "don-quichotte-de-la-manche-cervantes";

export const articles = [
  {
    language: "fr",
    slug: "citations-celebres-vraies-ou-fausses-livres",
    title: "Vraie ou fausse citation ? Dix phrases célèbres vérifiées dans les livres",
    categorySlug: "culture",
    cover: "File:Jan Lievens - Still Life with Books.jpg",
    excerpt:
      "« Élémentaire, mon cher Watson », « Qu'ils mangent de la brioche », « Un pour tous, tous pour un » : nous avons ouvert les livres pour voir ce qui est vraiment écrit.",
    metaTitle: "Vraie ou fausse citation ? 10 phrases vérifiées",
    metaDescription:
      "Voltaire, Molière, Dumas, Rousseau, Sherlock Holmes : dix citations célèbres vérifiées dans les livres, avec la page exacte quand la phrase existe.",
    tags: "citations, molière, voltaire, dumas, rousseau, sherlock holmes",
    content: `Beaucoup de citations célèbres n'ont jamais été écrites comme on les répète. Pour ces dix phrases, nous avons cherché le passage dans le livre. Quand il existe, un lien ouvre la bonne page de notre PDF.

Une précaution : ne pas trouver une phrase dans une édition ne prouve pas qu'elle est fausse. Pour les phrases sans source, nous nous appuyons donc sur des recherches publiées, indiquées à la fin.

## Les phrases déformées

### 1. « Cachez ce sein que je ne saurais voir »

**Presque.** Dans *Le Tartuffe* de Molière, acte III, scène 2, le faux dévot tend un mouchoir à Dorine et dit : « **Couvrez** ce sein que je ne saurais voir. » (${lire("le-tartuffe-ou-l-imposteur", 89)})

Le vers suivant explique son geste : « Par de pareils objets les âmes sont blessées ». Dorine répond qu'il est bien sensible à la tentation. La phrase se moque de Tartuffe, pas de Dorine.

### 2. « Un pour tous, tous pour un »

**À l'envers.** Dans *Les Trois Mousquetaires*, c'est d'Artagnan qui lance la formule, au chapitre IX : « **tous pour un, un pour tous**, c'est notre devise, n'est-ce pas ? » (${lire("les-trois-mousquetaires", 70)})

Le détail est amusant : à ce moment, d'Artagnan n'est pas encore mousquetaire. Porthos hésite, puis les quatre amis répètent la phrase ensemble (${lire("les-trois-mousquetaires", 71)}).

### 3. « Élémentaire, mon cher Watson »

**Jamais sous cette forme** dans les quatre romans et les cinquante-six nouvelles de Conan Doyle. Sherlock Holmes dit parfois « Élémentaire », et il dit souvent « mon cher Watson », mais pas à la suite. Le passage le plus proche se trouve dans la nouvelle *The Crooked Man* (1893).

La formule complète s'est imposée ensuite, grâce aux parodies, au théâtre et au cinéma. Pour juger sur pièces, vous pouvez lire [The Adventures of Sherlock Holmes](/livre/the-adventures-of-sherlock-holmes-arthur-conan-doyle) en anglais.

## Les phrases mal attribuées

### 4. « Qu'ils mangent de la brioche »

**La phrase existe, mais pas chez Marie-Antoinette.** On la lit dans les *Confessions* de Rousseau, au livre VI. Il a envie de pain et n'ose pas entrer dans une boulangerie. Il se souvient alors d'« une grande princesse », à qui l'on disait que les paysans n'avaient pas de pain, et qui répondit : « Qu'ils mangent de la brioche. » (${lire("les-confessions-de-j-j-rousseau-premiere-seconde-partie", 287)}, dans une édition ancienne à l'orthographe d'époque)

Rousseau ne donne aucun nom. L'épisode se passe vers 1740, et Marie-Antoinette est née en 1755.

### 5. « Je ne suis pas d'accord avec ce que vous dites, mais je me battrai jusqu'à la mort pour que vous ayez le droit de le dire »

**Ce n'est pas de Voltaire.** La phrase vient d'un livre anglais de 1906, *The Friends of Voltaire*, écrit par Evelyn Beatrice Hall sous le nom de S. G. Tallentyre. Elle voulait résumer l'attitude du philosophe. Les guillemets ont fait croire à une citation.

### 6. « Madame Bovary, c'est moi »

**Très douteuse.** La phrase ne figure ni dans le roman ni dans les lettres connues de Flaubert. Elle a été rapportée après sa mort, par des témoins indirects. Rien ne permet de l'affirmer.

Dans [Madame Bovary](/livre/madame-bovary), une autre phrase mériterait la même gloire : « la parole humaine est comme un chaudron fêlé où nous battons des mélodies à faire danser les ours, quand on voudrait attendrir les étoiles » (${lire("madame-bovary", 115)}).

## Les phrases vraies, mais souvent mal comprises

### 7. « Il y a quelque chose de pourri au royaume de Danemark »

**Vraie, mais Hamlet ne la dit pas.** C'est Marcellus, un simple officier de garde, au premier acte, quand le prince suit le fantôme. Les mots changent selon le traducteur. Dans la version de Guizot que nous proposons : « Il y a quelque chose de **vermoulu** dans l'état du Danemark. » (${lire(HAMLET, 20)})

### 8. « Être ou ne pas être, telle est la question »

**Vraie, avec des variantes.** Guizot traduit : « Être ou n'être pas, voilà la question » (${lire(HAMLET, 42)}). Et contrairement à l'image habituelle, Hamlet ne tient pas de crâne à ce moment-là : le crâne de Yorick n'apparaît qu'au cinquième acte, au cimetière.

### 9. « Rien ne sert de courir ; il faut partir à point »

**Vraie, mot pour mot.** C'est le premier vers du *Lièvre et la Tortue* de La Fontaine (${lire("fables-de-la-fontaine-2", 69)}). La morale est donnée dès le début : le suspense ne porte pas sur le vainqueur, mais sur la façon dont le lièvre va perdre.

### 10. « Le suprême bonheur de la vie, c'est la conviction qu'on est aimé »

**Vraie, mais coupée.** Dans *Les Misérables*, Hugo ajoute : « aimé pour soi-même, disons mieux, aimé **malgré** soi-même » (${lire("les-miserables-tome-i-fantine", 115)}). Il ne parle pas d'un couple. Il pense à un évêque devenu aveugle, que sa sœur entoure de soins.

## Comment vérifier une citation vous-même

1. **Demandez l'endroit exact.** Une vraie citation a un livre, un chapitre ou une scène. « Voltaire » tout court ne suffit pas.
2. **Cherchez deux ou trois mots rares**, pas la phrase entière : elle a peut-être été déformée.
3. **Lisez dix lignes avant et après.** On découvre souvent qui parle, et si l'auteur se moque.
4. **Pour un texte étranger, comparez les traductions.** Les mots changent, le sens doit rester.

## À lire aussi

- [Cyrano de Bergerac, et sept répliques expliquées](/livre/cyrano-de-bergerac)
- [Germinal, et la phrase sur le bonheur remise dans son contexte](/livre/germinal)

*Sources : pour Voltaire, [Quote Investigator](https://quoteinvestigator.com/2015/06/01/defend-say/) ; pour Sherlock Holmes, [Quote Investigator](https://quoteinvestigator.com/2016/07/14/watson/) et [Snopes](https://www.snopes.com/quotes/signature/elementary.asp) ; pour Flaubert, [un texte de l'Académie royale de langue et de littérature françaises de Belgique](https://www.arllfb.be/ebibliotheque/impromptus/impromptu025.pdf). Les autres passages ont été lus dans nos PDF. Une erreur ? [Écrivez-nous](/contact).*`,
  },
  {
    language: "fr",
    slug: "don-quichotte-quelle-traduction-lire",
    title: "Don Quichotte : quelle traduction française lire ? Trois versions gratuites comparées",
    categorySlug: "culture",
    cover: "File:Don Quixote and Sancho Panza by Gustave Dore (92687408).jpg",
    excerpt:
      "Viardot, Furne ou Florian ? Trois traductions gratuites de Don Quichotte, comparées sur la première phrase et sur les moulins à vent, pour choisir la vôtre.",
    metaTitle: "Don Quichotte : quelle traduction française lire ?",
    metaDescription:
      "Viardot, Furne, Florian : trois traductions gratuites de Don Quichotte comparées phrase par phrase, avec la longueur, les notes et notre conseil.",
    tags: "don quichotte, cervantes, traduction, viardot, florian",
    content: `Le même titre, trois livres différents. Selon le traducteur, *Don Quichotte* peut être complet ou très raccourci, savant ou léger. Nous proposons trois versions françaises du domaine public. Voici comment choisir, textes à l'appui.

## Notre conseil en bref

- **Pour lire l'œuvre entière, avec des explications** : Viardot, en deux tomes.
- **Pour l'œuvre entière dans un seul fichier, au style plus rapide** : Furne.
- **Par curiosité, pour voir le goût d'une autre époque** : Florian. Ce n'est pas la version à choisir pour une première lecture.

## Test n° 1 : la première phrase

C'est une des phrases les plus connues d'Espagne. Cervantes écrit : *« En un lugar de la Mancha, de cuyo nombre no quiero acordarme… »*. Le narrateur **ne veut pas** se rappeler le nom du village, sans dire pourquoi.

**Viardot** : « Dans une bourgade de la Manche, dont je ne veux pas me rappeler le nom, vivait, il n'y a pas longtemps, un hidalgo, de ceux qui ont lance au râtelier, rondache antique, bidet maigre et lévrier de chasse. » (${lire(VIARDOT, 6)})

**Furne** : « Dans un petit bourg de la Manche, dont je ne veux pas me rappeler le nom, vivait naguère un de ces hidalgos qui ont lance au râtelier, rondache antique, vieux cheval et lévrier de chasse. » (${lire(FURNE, 6)})

**Florian** : « Dans un village de la Manche, dont je ne me soucie guère de me rappeler le nom, vivait, il n'y a pas long-temps, un de ces gentilshommes… » (${lire(FLORIAN, 25)})

Viardot et Furne gardent le refus du narrateur et le mot *hidalgo*. Florian adoucit : son narrateur est simplement indifférent, et l'hidalgo devient un gentilhomme français. Détail parlant : le *rocín flaco* de Cervantes est un « bidet maigre » chez Viardot, mais un « vieux cheval » chez Furne, qui perd la maigreur.

## Test n° 2 : les moulins à vent

**Viardot** : « voilà devant nous au moins trente démesurés géants, auxquels je pense livrer bataille et ôter la vie à tous tant qu'ils sont. » (${lire(VIARDOT, 32)})

**Furne** : « Aperçois-tu, Sancho, cette troupe de formidables géants ? Eh bien, je prétends les combattre et leur ôter la vie. » (${lire(FURNE, 29)})

**Florian** condense encore : don Quichotte aperçoit les géants et annonce aussitôt qu'il va les attaquer (${lire(FLORIAN, 75)}).

On voit la différence de méthode. Viardot suit la longue phrase espagnole, avec son air solennel qui fait sourire. Furne la coupe en deux et gagne en vivacité.

## Les trois versions en détail

### Louis Viardot : la plus complète

Parue en 1836-1837, elle a longtemps servi de référence et a été illustrée par Gustave Doré. Elle contient de nombreuses notes sur l'Espagne de Cervantes.

- **Pour** : fidèle, expliquée, lisible en deux fois.
- **Contre** : phrases longues et quelques mots vieillis, comme *rondache* (un bouclier rond).
- **À lire ici** : [tome I](/livre/${VIARDOT}) et [tome II](/livre/${VIARDOT_2}).

### Charles Furne : tout en un seul fichier

Cette traduction du XIXe siècle réunit les deux parties du roman, soit environ 345 000 mots avec les notes.

- **Pour** : un seul fichier, des dialogues plus vifs.
- **Contre** : elle simplifie parfois l'image ou le rythme de l'original.
- **À lire ici** : [version Furne](/livre/${FURNE}).

### Florian : une adaptation plus qu'une traduction

Jean-Pierre Claris de Florian, connu pour ses fables, est mort en 1794 ; sa version a paru après lui. Dans son avant-propos, il annonce franchement qu'il supprime des répétitions, abrège des digressions et change des vers.

- **Pour** : un français élégant, et un témoignage sur le goût du XVIIIe siècle.
- **Contre** : texte raccourci. Notre fichier ne contient que le **premier tome**, et c'est un livre ancien scanné : le texte affiché en mode lecture comporte des erreurs de reconnaissance.
- **À lire ici** : [version Florian](/livre/${FLORIAN}).

## Et les traductions modernes ?

Il existe des traductions récentes, plus proches de la langue d'aujourd'hui, comme celles d'Aline Schulman ou de Jean Canavaggio. Elles sont protégées par le droit d'auteur : nous ne pouvons pas les proposer. Si le style du XIXe siècle vous arrête, cherchez-les en bibliothèque.

## Par quel passage commencer ?

Vous hésitez encore ? Ouvrez la même page dans les deux versions complètes, au début des moulins : [Viardot](/livre/${VIARDOT}/lire#page=32) puis [Furne](/livre/${FURNE}/lire#page=29). Lisez une page de chaque. Celle que vous avez envie de continuer est la bonne.

*Comparaison faite à partir de nos PDF, ouverts et contrôlés le 30 décembre 2026. Une erreur ? [Écrivez-nous](/contact).*`,
  },
];
