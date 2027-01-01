/**
 * Mises à jour d'articles déjà en ligne (scripts/update-blog-articles.mjs).
 * - `content` : nouveau texte complet. {{image:N}} = N-ième image de l'article actuel, {{credit}} = sa
 *   dernière ligne (crédit de la couverture) : repris tels quels de la base.
 * - `replace` : remplacements exacts dans le texte actuel.
 */
export const updates = [
  {
    slug: "top-10-romans-classiques-a-lire",
    title: "10 romans classiques à lire, et par lequel commencer",
    excerpt: "Dix romans du domaine public, du plus court au plus long, avec le nombre de pages et une raison honnête de les choisir ou de les laisser pour plus tard.",
    metaTitle: "10 romans classiques à lire (PDF gratuits), par longueur",
    metaDescription: "Candide, Germinal, Le Père Goriot, Les Misérables… Dix romans classiques classés du plus court au plus long, avec nos conseils et les PDF gratuits.",
    tags: "romans classiques, littérature française, conseils de lecture, domaine public",
    content: `Une liste de classiques ressemble vite à une liste de devoirs. Celle-ci est rangée autrement : du plus court au plus long. Le nombre de pages est celui de nos PDF, et chaque roman est gratuit sur le site. Si vous reprenez la lecture après une longue pause, commencez en haut.

{{image:1}}

## Moins de cent pages

### 1. Candide, de Voltaire (55 pages)

Candide croit que tout va bien dans le meilleur des mondes. Guerre, naufrage, tremblement de terre : le monde se charge de lui répondre. C'est rapide, drôle et féroce. [Lire Candide](/livre/candide-ou-l-optimisme-voltaire).

### 2. Manon Lescaut, de l'abbé Prévost (82 pages)

Un jeune homme de bonne famille quitte tout pour une femme qu'il ne comprend pas. Il raconte lui-même sa chute, et il se cherche des excuses. À vous de voir si vous le croyez. [Lire Manon Lescaut](/livre/manon-lescaut).

### 3. La Princesse de Clèves, de Madame de La Fayette (88 pages)

Une femme mariée aime un autre homme, et décide de le dire à son mari. Les premières pages sont difficiles, à cause des nombreux noms de la cour. Passez-les vite : l'histoire commence après. [Lire La Princesse de Clèves](/livre/la-princesse-de-cleves).

## De cent à trois cents pages

### 4. Le Père Goriot, de Balzac (162 pages)

Un père s'est ruiné pour ses filles, qui ont honte de lui. Dans la même pension, un étudiant apprend comment on réussit à Paris. C'est le meilleur point de départ pour lire Balzac. [Lire Le Père Goriot](/livre/le-pere-goriot).

### 5. Madame Bovary, de Flaubert (216 pages)

Emma s'ennuie avec un mari gentil et médiocre. Elle voudrait vivre comme dans les romans. Il ne se passe pas grand-chose pendant longtemps, et c'est voulu : Flaubert fait sentir l'ennui avant la catastrophe. [Lire Madame Bovary](/livre/madame-bovary).

### 6. Vingt mille lieues sous les mers, de Jules Verne (274 pages)

Trois hommes se retrouvent prisonniers d'un sous-marin et de son capitaine mystérieux. Les listes de poissons se sautent sans remords. Le capitaine Nemo, lui, ne s'oublie pas. [Lire Vingt mille lieues sous les mers](/livre/vingt-mille-lieues-sous-les-mers-complete).

### 7. Germinal, de Zola (289 pages)

Des mineurs du Nord, affamés, se mettent en grève. Zola fait monter la colère page après page. Le livre est dur, parfois violent, mais on le lit vite. [Lire Germinal](/livre/germinal).

## Les longues lectures

### 8. Les Trois Mousquetaires, d'Alexandre Dumas (475 pages)

Ne craignez pas l'épaisseur : le roman a paru en feuilleton, et chaque chapitre donne envie du suivant. Duels, lettres volées, une espionne redoutable. C'est le plus facile de cette liste, malgré sa taille. [Lire Les Trois Mousquetaires](/livre/les-trois-mousquetaires).

### 9. Le Rouge et le Noir, de Stendhal (558 pages)

Julien Sorel est pauvre, intelligent et trop fier. Il veut monter dans une société qui ne veut pas de lui. Notre PDF est une édition ancienne avec des notes, ce qui augmente le nombre de pages. [Lire Le Rouge et le Noir](/livre/le-rouge-et-le-noir-stendhal).

### 10. Les Misérables, de Victor Hugo (cinq tomes, 987 pages)

Gardez-le pour un hiver ou pour de longues vacances. Hugo s'arrête souvent pour parler de Waterloo ou des égouts de Paris. On peut sauter ces chapitres à la première lecture et retrouver Jean Valjean un peu plus loin. [Commencer par le tome I, Fantine](/livre/les-miserables-tome-i-fantine).

## Comment choisir ?

- **Vous avez une soirée** : Candide.
- **Vous aimez l'aventure** : Dumas ou Jules Verne.
- **Vous préparez le lycée** : nos [parcours de révision](/preparer) proposent un plan de lecture et un quiz pour plusieurs de ces livres.
- **Vous avez abandonné un classique à l'école** : reprenez-le. On ne lit pas Flaubert à quarante ans comme à seize.

## Ce que cette liste ne dit pas

Dix titres, c'est un choix, pas un classement des meilleurs livres du monde. Nous avons pris des romans écrits en français, pour que vous lisiez le texte de l'auteur et non une traduction. Il y manque donc Cervantès, Tolstoï ou Jane Austen, et beaucoup de femmes que l'histoire littéraire a longtemps laissées de côté. Pour des textes plus brefs, voyez [nos classiques à lire en une soirée](/blog/classiques-courts-a-lire-en-une-soiree).

{{credit}}`,
  },
  {
    slug: "comment-telecharger-lire-livre-pdf",
    title: "Comment télécharger et lire un livre PDF",
    excerpt: "Lire en ligne ou télécharger, PDF ou EPUB, téléphone ou liseuse : le mode d'emploi du site, avec les solutions aux problèmes les plus courants.",
    metaTitle: "Télécharger et lire un livre PDF : le guide simple",
    metaDescription: "Télécharger un livre PDF gratuit, le lire sur téléphone, ordinateur ou liseuse, retrouver sa page, grossir le texte : le guide étape par étape.",
    tags: "pdf, epub, télécharger, liseuse, tutoriel",
    content: `Sur ce site, vous n'avez pas besoin de compte pour lire ou télécharger un livre. Voici comment faire, puis comment régler les petits problèmes que l'on rencontre le plus souvent.

## Télécharger un livre en trois étapes

1. **Cherchez le livre** par son titre ou son auteur, dans la barre de recherche ou dans le [catalogue](/catalogue).
2. **Ouvrez sa fiche.** Vérifiez la langue, le nombre de pages et le tome : certains romans anciens sont publiés en plusieurs volumes.
3. **Cliquez sur « Télécharger le PDF ».** Quand le livre existe aussi en EPUB, un second bouton s'affiche.

{{image:1}}

## Lire sans rien télécharger

Le bouton « Lire en ligne » ouvre le livre dans votre navigateur. Le lecteur permet de :

- retrouver la page où vous vous êtes arrêté, sur le même appareil, ou sur tous vos appareils si vous avez un compte ;
- poser des marque-pages ;
- chercher un mot dans le livre ;
- choisir un fond clair, sépia ou sombre ;
- passer en mode texte, avec une taille de caractères réglable. C'est la bonne solution sur un petit écran.

## PDF ou EPUB ?

Le PDF garde la page telle qu'elle est. Il convient à l'ordinateur, à la tablette et à l'impression. C'est aussi le format à choisir pour citer une page dans un devoir.

Dans un EPUB, le texte s'adapte à l'écran. Vous pouvez grossir les lettres sans faire glisser la page de gauche à droite. Préférez-le sur un téléphone ou une liseuse. Nous comparons les formats plus en détail dans [PDF, EPUB ou MOBI](/blog/pdf-epub-mobi-quel-format-choisir-ebook).

## Où va le fichier ?

- **Sur ordinateur** : dans le dossier « Téléchargements ».
- **Sur Android** : dans l'application « Fichiers » (ou « Files »), rubrique « Téléchargements ».
- **Sur iPhone et iPad** : dans l'application « Fichiers ». Avec le bouton de partage, vous pouvez ensuite l'ouvrir dans « Livres ».

Une fois enregistré, le livre se lit sans connexion.

## Lire sur une liseuse

Branchez la liseuse à l'ordinateur avec son câble et copiez l'EPUB dans son dossier de livres. Pour un Kindle, la fiche du livre propose « Envoyer vers Kindle » : vous passez alors par le service d'Amazon, avec votre propre compte.

## Les problèmes les plus courants

**Les lettres sont trop petites.** Tournez le téléphone à l'horizontale, essayez le mode texte du lecteur ou prenez l'EPUB.

**Je ne peux pas chercher un mot.** Le livre est sans doute un fac-similé, c'est-à-dire une photographie des pages anciennes. La recherche y est parfois imparfaite ou impossible.

**Le fichier est lourd.** C'est aussi le cas des fac-similés, car chaque page est une image. Téléchargez-les de préférence en Wi-Fi.

**Une page manque ou reste floue.** Signalez-le depuis la fiche ou depuis le lecteur. Nous vérifions, et nous remplaçons le fichier quand une meilleure édition existe.

## Est-ce légal ?

Les livres proposés sont dans le domaine public. Vous pouvez donc les garder et les partager. La règle dépend du pays et de la date de mort de l'auteur : nous l'expliquons dans [notre article sur le domaine public](/blog/domaine-public-telecharger-livres-gratuitement-legalement).

{{credit}}`,
  },
  {
    slug: "histoire-du-livre-numerique",
    title: "Histoire du livre numérique, de 1971 à aujourd'hui",
    excerpt: "Un étudiant qui recopie un texte sur un ordinateur en 1971, des bibliothèques qui photographient leurs rayons, puis les liseuses : l'histoire du livre numérique en dates.",
    metaTitle: "Histoire du livre numérique : les grandes dates depuis 1971",
    metaDescription: "Projet Gutenberg, Gallica, encre électronique, Kindle, EPUB : les grandes étapes du livre numérique depuis 1971, expliquées simplement.",
    tags: "livre numérique, projet gutenberg, gallica, liseuse, epub, histoire",
    content: `Le livre numérique est plus vieux que le web, plus vieux que l'ordinateur personnel. Son histoire commence par un texte tapé à la main, un soir de fête nationale.

## 1971 : un étudiant et un clavier

Le 4 juillet 1971, Michael Hart est étudiant à l'université de l'Illinois. Il a accès à un gros ordinateur, et il se demande quoi faire de ce temps de calcul précieux. Il recopie la Déclaration d'indépendance des États-Unis et la met à la disposition des autres utilisateurs du réseau.

L'idée est simple : un texte saisi une fois peut être copié sans fin, pour presque rien. Hart continue, et son projet prend le nom de Gutenberg. Pendant près de vingt ans, il avance très lentement, car il faut tout taper.

{{image:1}}

## Les années 1990 : les bibliothèques s'y mettent

Le web change l'échelle. Des bénévoles du monde entier se partagent la saisie et la relecture. En 1997, la Bibliothèque nationale de France ouvre Gallica, sa bibliothèque en ligne.

Deux méthodes existent alors, et elles existent toujours :

- **le texte saisi et relu**, léger, facile à lire sur un petit écran, où l'on peut chercher un mot ;
- **le fac-similé**, la photographie de chaque page, plus lourd, mais fidèle à l'édition ancienne avec ses gravures et ses notes.

Un logiciel peut reconnaître les lettres sur l'image. Sur un papier jauni ou une vieille police, il se trompe encore souvent.

## Les années 2000 : lire sans se fatiguer

Longtemps, lire un roman sur un écran a été pénible. L'encre électronique règle une partie du problème. De minuscules capsules noires et blanches forment la page, sans lumière venue de derrière, comme sur du papier. Sony vend une première liseuse de ce type au Japon en 2004. Amazon lance le Kindle aux États-Unis en 2007.

{{image:2}}

La même année, le format EPUB devient une norme ouverte. Son texte se réorganise selon la taille de l'écran. En 2010, l'iPad ajoute la tablette à la liste des appareils de lecture.

## Ce que le numérique a changé

**L'accès.** Un livre épuisé depuis un siècle se retrouve en quelques secondes. Une élève sans librairie près de chez elle peut lire les mêmes classiques qu'une autre.

**La recherche.** Retrouver une phrase dans un roman de cinq cents pages prenait une soirée. C'est devenu immédiat, quand le texte est propre.

**La lecture elle-même.** On peut grossir les lettres, ce qui aide beaucoup les personnes qui voient mal.

## Ce qu'il n'a pas réglé

Le papier n'a pas disparu. Un livre imprimé ne demande ni batterie ni mise à jour, et il se prête facilement. Les livres numériques vendus avec des verrous, eux, ne se prêtent pas toujours, et l'on dépend parfois d'un seul magasin.

La qualité pose aussi problème. Internet est rempli de copies mal numérisées, sans titre exact ni nom de traducteur. Un fichier gratuit n'est utile que si l'on sait ce qu'il contient.

## Et nous ?

La plupart de nos livres viennent de ces grands projets, surtout du Projet Gutenberg et d'Internet Archive. Notre travail se trouve après : vérifier l'édition, indiquer quand un PDF ne contient qu'un tome, présenter le livre et aider à le lire. Nos règles sont décrites dans notre [politique éditoriale](/politique-editoriale).

Pour essayer, prenez un texte court dans [notre liste de classiques à lire en une soirée](/blog/classiques-courts-a-lire-en-une-soiree).

{{credit}}`,
  },
  {
    slug: "bac-francais-2027-oeuvres-au-programme-pdf",
    replace: [
      [
        "Nous n'avons pas encore ces trois œuvres. Elles sont du domaine public, et on les trouve gratuitement sur Wikisource.",
        "Deux de ces œuvres sont sur le site, avec un parcours de révision. Nous n'avons pas encore la troisième, celle de Fontenelle, mais elle est du domaine public et se lit gratuitement sur Wikisource.",
      ],
      [
        "[Lire l'édition de 1922](https://fr.wikisource.org/wiki/Discours_de_la_servitude_volontaire/%C3%89dition_1922).",
        "[Lire le Discours](/livre/discours-de-la-servitude-volontaire-etienne-de-la-boetie) ou [préparer l'œuvre](/preparer/discours-de-la-servitude-volontaire).",
      ],
      [
        "[Lire l'édition de 1747](https://fr.wikisource.org/wiki/Lettres_d%E2%80%99une_P%C3%A9ruvienne).",
        "[Lire les Lettres](/livre/lettres-d-une-peruvienne-francoise-de-graffigny) ou [préparer l'œuvre](/preparer/lettres-d-une-peruvienne).",
      ],
      [
        "La version de 1747, plus courte, n'a pas cette introduction. Elle convient pour découvrir le texte, mais prenez l'édition de votre professeur pour le travailler.",
        "Notre PDF contient ces ajouts. Pour l'oral, gardez tout de même l'édition de votre professeur, à cause des numéros de pages.",
      ],
    ],
  },
];
