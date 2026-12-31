# Parcours de révision par pays : œuvres à ajouter

La page /preparer (src/app/preparer/page.tsx) liste les programmes de src/content/study-programmes.ts.
Une œuvre sans parcours affiche « Parcours bientôt » (avec « Lire le livre » si `bookSlug` est renseigné).
Pour mettre un parcours en ligne : créer `src/content/study-path-<slug>.ts` sur le modèle de
study-path-pot-bouille.ts, l'ajouter à PATHS dans study-paths.ts, puis mettre `path: "<clé>"` sur l'œuvre
dans study-programmes.ts. Lancer ensuite `npx tsx scripts/check-study-paths.mjs` : chaque preuve du quiz et
chaque citation doit être trouvée mot pour mot dans le PDF du site, à la bonne page.

## Ordre conseillé (public le plus large d'abord)

| Programme | Œuvre | Livre sur le site | Remarque |
|---|---|---|---|
| Maroc 1re bac | Le Dernier Jour d'un condamné (Hugo) | le-dernier-jour-d-un-condamne | **écrit** (study-path-dernier-jour.ts), pages à relever : voir plus bas |
| Maroc 2e bac | Candide (Voltaire) | **pas de PDF** : candide-ou-l-optimisme-brivox n'a que l'audio | ajouter un PDF texte (pas un scan) avant d'écrire le parcours |
| Maroc 2e bac | Le Père Goriot (Balzac) | le-pere-goriot | **PDF = scan Charpentier 1839 avec erreurs d'OCR** : remplacer par une édition texte propre |
| Maroc TC | La Vénus d'Ille (Mérimée) | la-venus-d-ille | **écrit** (study-path-venus-d-ille.ts, 6 parties via unitStarts), pages à relever |
| Maroc TC | Aux champs, La Ficelle (Maupassant) | à trouver dans un recueil de contes | parcours sur une œuvre d'un recueil : voir Badine (tome 3) |
| Maroc TC | Le Chevalier double (Gautier) | à trouver dans un recueil | |
| Maroc TC | Le Bourgeois gentilhomme (Molière) | à vérifier | |
| France 2027 | Lettres d'une Péruvienne (Graffigny) | à vérifier | |
| France 2027 | Discours de la servitude volontaire (La Boétie) | à vérifier | texte en moyen français : prendre une édition modernisée libre de droits |
| France 2027 | Entretiens sur la pluralité des mondes (Fontenelle) | à vérifier | |
| GCSE (AQA) | Jekyll and Hyde, Great Expectations, Jane Eyre, Frankenstein, Pride and Prejudice, The Sign of Four | slugs anglais présents | parcours en anglais (`lang: "en"`), modèle : study-path-christmas-carol.ts |

Œuvres protégées (affichées sans lien) : Sefrioui, Anouilh, Khaïr-Eddine, Ponge, Dorion, Schwarz-Bart, Sarraute.
Les listes marocaines viennent de sites d'enseignants (9rayti, profziani) : à confirmer avec la liste de l'académie.

## Relever les pages d'un parcours écrit sans le PDF

Un parcours dont `lastPage` vaut 0 n'est pas publié (STUDY_PATHS l'écarte). Sur une machine qui a le PDF :

```bash
npx tsx scripts/fill-study-pages.mjs le-dernier-jour-d-un-condamne --dry   # essai, n'écrit rien
npx tsx scripts/fill-study-pages.mjs le-dernier-jour-d-un-condamne         # écrit les pages
npx tsx scripts/fill-study-pages.mjs la-venus-d-ille
npx tsx scripts/check-study-paths.mjs                                      # contrôle final
```

Le script affiche les textes introuvables : corriger la citation (elle doit être mot pour mot dans le PDF)
ou la remplacer, puis relancer. Les chapitres XIX à XLIX ont été résumés sans le PDF sous les yeux : relire
les bornes des parties (from/to) et les résumés avec le texte.

## Mise à jour du 31/12/2026 (en local, non publié)

- Pays ajoutés : Italie, Espagne (Catalogne), Malte, Australie (Victoria), Afrique de l'Ouest (WAEC : Nigeria, Ghana, Sierra Leone, Gambie, Liberia) ; programme Écosse au Royaume-Uni. Sources officielles dans `src/content/study-programmes.ts`.
- Parcours ajouté : `aux-champs` (contrôle des citations : « Tout est exact »).
- Parcours en anglais ajoutés : `jekyll-and-hyde` (AQA et Écosse), `twelfth-night` (VCE), `antony-and-cleopatra` (WASSCE) ; contrôle des citations : « Tout est exact ».
- La Ficelle : le PDF du site est un scan fautif, à remplacer avant d'écrire le parcours.
- Au déploiement : `./node_modules/.bin/tsx scripts/import-classics.ts --apply --no-audio --only 45334,1012,55236,54436,1526,1523,1532,1534,550,31,1883,541,8954,1097`
- Parcours ajoutés (en local) : `le-medecin-malgre-lui`, `boule-de-suif`, `le-horla`, `l-avare`, `le-chevalier-double` ; contrôle des citations : « Tout est exact ». PDF scannés à remplacer par un texte propre avant parcours : Claude Gueux, Le Père Goriot, La Ficelle.
- Parcours ajoutés ensuite (en local) : `macbeth`, `othello` (Irlande), `king-lear`, `as-you-like-it`, `mrs-warren`, `oedipus-the-king`, `gooseberries` (VCE) ; contrôle des citations : « Tout est exact ». Schémas pas encore faits.
- Ensuite (en local, pas publiés) : `the-great-gatsby`, `wuthering-heights`, `dracula` (Irlande), `silas-marner`, `the-age-of-innocence`, `lady-audleys-secret` (VCE English), `jane-eyre` (VCE Literature) ; contrôle des citations : « Tout est exact ».

- 2026-12-31 : 4 parcours : Fables, Germinal, Le Rouge et le Noir, Madame Bovary (contrôle des citations : « Tout est exact »). Le Bourgeois gentilhomme : PDF scanné avec erreurs de lecture, à remplacer avant de faire le parcours.
