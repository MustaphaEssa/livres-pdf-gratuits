// Anciennes pages d'auteur vidées par les corrections du 13 décembre 2026 (noms avec
// dates, doublons fusionnés) → nouvelle page. Appliqué seulement quand l'ancien slug
// n'a plus aucun livre : si un livre y revient, sa page s'affiche normalement.
export const AUTHOR_REDIRECTS: Record<string, string> = {
  "428-bce-348-bce-plato": "plato",
  "44-bce-18-ovid": "ovid",
  "71-bce-20-bce-virgil": "virgil",
  "751-bce-651-bce-homer": "homere",
  "baudelaire-charles-1821-1867": "charles-baudelaire",
  "h-g-herbert-george-wells": "h-g-wells",
  "mary-wollstonecraft-shelley": "mary-shelley",
  "miguel-de-cervantes-saavedra": "miguel-de-cervantes",
  tolstoy: "leo-tolstoy",
  segur: "philippe-paul-de-segur",
  "dow-louis-henry-1872-1943": "louis-henry-dow",
  "busnach-william-bertrand-1832-1907": "william-busnach",
  "madame-de-marie-madeleine-pioche-de-la-vergne-la-fayette": "madame-de-la-fayette",
  "x-b-xavier-boniface-saintine": "x-b-saintine",
  dino: "duchesse-de-dino",
};
