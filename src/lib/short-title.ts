// Titre court proposé à partir du titre complet d'une notice de bibliothèque
// (scripts/short-titles.ts). Le titre complet n'est jamais modifié.
import { formatAuthorName, slugify } from "./utils";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Mentions d'édition : le titre est coupé à la première rencontrée
const MARKERS = [
  "texte (établi|revu|présenté|intégral|publié)", "établie?s? (et|par)", "(revue?s? (et )?)?annotée?s?",
  "publiée?s? (et |par|avec|d'après|d’après|sur|pour)", "avec (une?|des|les|la|de)\\s+(nouvelle )?(introd|préf|notice|étude|notes|commentaire|biograph|portrait|illustr|figure|gravure|dessin|vignette|planche)",
  "avec (une )?(nouv\\.? )?(préf|introd)", "introduction (de|par|et)", "préface", "préf\\.", "précédée?s? d(e|es|u|['’])", "suivie?s? d(e|es|u|['’])",
  "ornée?s? d(e|es|u|['’])", "enrichie?s? d(e|es|u|['’])", "revue?s? sur", "illustrée?s?\\b", "illustrations? (de|par)", "dessins? (de|par)", "compositions? de", "gravures? (de|par)", "vignettes? (de|par)",
  "traduite?s?( librement)? (de|du|par|en)", "traduction", "trad\\.", "notes? (de|par)", "(nouvelle|nouv\\.) (édition|éd\\.)", "édition", "éd\\.", "\\d+e (édition|éd\\.)",
  "edited (by|with)", "with (an? )?(introduction|preface|notes|illustrations)", "(with )?an introduction", "translated (by|from)", "illustrated", "a new edition",
];

const VOLUME = /\b(tome|tom\.|volume|vol\.|livre)\s*(premier|second|deuxième|troisième|\d+|[ivxlc]+)\b(\s*(of|de|\/)\s*\d+)?|\b\d+\s*(of|sur|\/)\s*\d+\b/iu;

const clean = (s: string) =>
  s
    .replace(/\s+/g, " ")
    .replace(/\s*[[(][^\])]*$/, "") // parenthèse jamais refermée
    .replace(/[\s,;:.\-–—/&]+$/, "")
    .replace(/(\s+(et|ou|de|du|des|la|le|les|avec|par|en|à|and|or|by|with|the|of|a|an))+$/iu, "")
    .replace(/[\s,;:.\-–—/&]+$/, "")
    .trim();

/** Titre court, ou null s'il n'y a rien à proposer. */
export function shortTitle(title: string, author: string): string | null {
  // « [par] Stendhal », « [suivi de:] » : les crochets cachent les mentions
  const full = title.replace(/\[(par|by|suivi de:?)\]/giu, "$1").replace(/\s+/g, " ").trim();
  const name = formatAuthorName(author);
  const last = name.split(" ").pop() ?? "";
  const byAuthor = last.length > 2 ? [`(par|by) (\\p{L}+\\.? ){0,4}?${escape(last)}`] : [];
  const marker = new RegExp(`[\\s,;:.([\\-–—/]+(?:${[...MARKERS, ...byAuthor].join("|")})(?![\\p{L}])`, "iu");

  const hit = marker.exec(full);
  const hasMarker = !!hit && hit.index >= 3;
  if (full.length < 60 && !hasMarker) return null;

  let s = hasMarker ? full.slice(0, hit!.index) : full;
  s = clean(s.split(/\s*;\s*|\s+\/\s+/)[0]);
  // Sous-titre après « : » ou « . » : gardé seulement si la tête est très courte.
  // Le point d'une initiale ou d'une abréviation ne coupe pas.
  const parts = s.split(/\s*:\s+|\s+:\s*|(?<!(?:^|[\s.('’])(?:\p{L}|Mr|Mrs|Dr|St|Mme|Mlle|MM|Hon))\.\s+(?=[\p{Lu}(«"])/u);
  let head = parts[0];
  if (clean(head).length < 15 && parts[1]) head = s.slice(0, s.indexOf(parts[1]) + parts[1].length);
  head = clean(head.replace(/\s*[[(][^\])]*[\])]/g, (p) => (VOLUME.test(p) ? p : "")));
  // Toujours trop long : couper à « , ou … »
  if (head.length > 70) {
    const first = head.split(/,\s+(?=ou\s|or\s)/iu)[0];
    if (first.length >= 15) head = clean(first);
  }

  // Un tome ne doit jamais disparaître : deux volumes auraient le même titre
  const volume = VOLUME.exec(full)?.[0];
  if (volume && !VOLUME.test(head)) head = `${head}, ${volume[0].toUpperCase()}${volume.slice(1)}`;

  return head.length >= 4 && head.length < full.length - 3 ? head : null;
}

/** « titre-court-auteur » (nom de famille), 80 caractères au plus hors numéro de doublon. */
export function shortSlug(short: string, author: string): string {
  const name = formatAuthorName(author).replace(/\([^)]*\)/g, "").trim();
  const family = name.match(/(?:\b(?:de la|de|du|van|von|la|le)\s+)?\S+$/i)?.[0].replace(/^(de|du|van|von)\s+/i, "") ?? "";
  const base = slugify(short).slice(0, 70).replace(/-[^-]*$/, (m) => (slugify(short).length > 70 ? "" : m));
  const who = slugify(family);
  return who && !/^(inconnu|anonyme|anonymous|unknown|various|divers|collectif|auteur-inconnu)$/.test(who) && !`-${base}-`.includes(`-${who}-`) ? `${base}-${who}` : base;
}
