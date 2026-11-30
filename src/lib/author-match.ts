// Un article Wikipédia parle-t-il bien de CET auteur ?
//
// La recherche plein texte renvoie toujours « quelque chose » : sans contrôle, un
// auteur sans article héritait de la biographie et du portrait d'un autre sujet
// (Ralph Henry Barbour → Pocahontas, Oliver Optic → Edward Snowden).
// Règle : au moindre doute, on ne garde rien.
//
// Module sans dépendance : utilisé par l'application et par les scripts.

export interface WikiCandidate {
  title: string;
  extract?: string;
  disambiguation?: boolean;
}

// Particules et titres ignorés pour comparer des noms
const IGNORED = new Set([
  "de", "des", "du", "la", "le", "les", "van", "von", "der", "den", "da", "di", "do", "dos", "das", "el",
  "of", "the", "mrs", "mr", "miss", "sir", "madame", "mme", "dr", "rev",
]);
const SUFFIX = /^(jr|sr|junior|senior|ii|iii|iv|i)$/;

/** Sans accents ni ponctuation ; « y » = « i » (Tolstoy / Tolstoï, Dostoyevsky / Dostoïevski). */
function fold(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/y/g, "i")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function tokens(s: string): string[] {
  const out = fold(s)
    .split(" ")
    .filter((w) => w && !IGNORED.has(w));
  while (out.length > 1 && SUFFIX.test(out[out.length - 1])) out.pop();
  return out;
}

/**
 * Formes à essayer pour un nom de catalogue : « W. C. (Wilbur C.) Tuttle » donne
 * « Wilbur C. Tuttle » puis « W. C. Tuttle » ; les dates antiques sont retirées.
 */
export function authorNameVariants(raw: string): string[] {
  const base = raw
    .replace(/\[.*?\]/g, "")
    .replace(/\d{1,4}\??\s*(BCE|BC|CE|AD)?\s*-\s*(\d{1,4}\??)?\s*(BCE|BC|CE|AD)?/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const paren = base.match(/^(.*?)\(([^)]*)\)(.*)$/);
  if (!paren) return base ? [base] : [];
  const [, before, inner, after] = paren;
  const variants: string[] = [];
  // « Nom (Spain) », « Nicholas (House name) Carter » : la parenthèse n'est pas un prénom
  if (after.trim() && !/name/i.test(inner)) variants.push(`${inner} ${after}`);
  variants.push(`${before} ${after}`);
  return [...new Set(variants.map((v) => v.replace(/\s+/g, " ").trim()).filter(Boolean))];
}

const sameName = (a: string, b: string) =>
  a === b || (a.length === 1 && b.startsWith(a)) || (b.length === 1 && a.startsWith(b));

/**
 * Le titre de l'article désigne-t-il cette personne ? (nom de famille ET prénoms compatibles)
 * `full` : forme développée du nom (« Paul Adriaan Daum » pour « P. A. Daum »).
 */
function titleMatches(name: string[], title: string[], full?: string[]): boolean {
  if (name.length === 1) return title.length === 1 && title[0] === name[0];
  const surname = name[name.length - 1];
  const at = title.lastIndexOf(surname);
  if (at === -1) return false;
  const given = name.slice(0, -1);
  const titleGiven = title.filter((_, i) => i !== at);
  // Deux initiales ou plus ne se contentent pas d'un seul prénom (« P. A. Daum » ≠ « Pierre Daum »)
  if (given.length > 1 && given.every((g) => g.length === 1) && titleGiven.length < 2) return false;
  // Prénom écrit en entier : il doit figurer dans la forme développée, quand on la connaît
  if (full && titleGiven.some((t) => t.length > 1 && !full.slice(0, -1).some((g) => sameName(g, t)))) return false;
  const first = titleGiven.findIndex((t) => sameName(given[0], t));
  if (first === -1) return false;
  // Deuxièmes prénoms contradictoires (« George O. Smith » ≠ « George Albert Smith »)
  const second = titleGiven[first + 1];
  return !(given[1] && second && !given.slice(1).some((g) => sameName(g, second)));
}

// Pages sur un patronyme, un prénom ou une famille : elles portent le nom sans être l'auteur
const NAME_PAGE_TITLE = /\((sur|family |given |last )?name\)|\((nom|patronyme|pr[ée]nom|famille|family)[^)]*\)/i;
const NAME_PAGE_LEAD =
  /\b(is|est) (an? |une? )?([\p{L}-]+ )?(surname|family name|given name|nom de famille|patronyme|pr[ée]nom)|may refer to|peut (désigner|faire référence)|(people|persons?) with the (sur)?name/iu;

const PEN_NAME = /pseudonym|pen[- ]name|nom de plume|alias|connue? sous le nom/i;
const NOT_ONE_PERSON = /pseudonyme collectif|collective pseudonym|house name|\bs[ée]rie\b|\bseries\b/i;

/** Article au nom civil qui annonce le nom de plume (« William Taylor Adams… pseudonym Oliver Optic »). */
function declaresPenName(name: string[], extract: string): boolean {
  if (name.length < 2) return false;
  const lead = extract.slice(0, 300);
  if (!PEN_NAME.test(lead) || NOT_ONE_PERSON.test(lead)) return false;
  return ` ${tokens(lead).join(" ")} `.includes(` ${name.join(" ")} `);
}

const WRITER =
  /[ée]crivain|\baut(eur|rice|eure)\b|romanci|po[èe]te|po[ée]tesse|journaliste|historien|philosophe|dramaturge|essayiste|conteu|critique|savant|de lettres|moraliste|chroniqueu|m[ée]morialiste|writer|\bauthor|novelist|\bpoet|journalist|historian|philosopher|playwright|dramatist|essayist|critic\b|scholar|storyteller/i;

/**
 * Accepte un article pour un auteur : le titre porte son nom (ou l'introduction
 * annonce son nom de plume), et l'introduction confirme la personne — année de
 * naissance si on la connaît, sinon un métier de l'écrit.
 */
export function matchesAuthor(rawName: string, birthYear: number | null | undefined, page: WikiCandidate): boolean {
  const extract = (page.extract ?? "").trim();
  if (page.disambiguation || !extract) return false;
  if (NAME_PAGE_TITLE.test(page.title) || NAME_PAGE_LEAD.test(extract.slice(0, 200))) return false;
  const title = tokens(page.title.replace(/\s*\([^)]*\)\s*$/, ""));
  const variants = authorNameVariants(rawName);
  const full = variants.length > 1 ? tokens(variants[0]) : undefined;
  const named = variants.some((v) => {
    const name = tokens(v);
    if (!name.length) return false;
    // Un seul mot, même composé (« Montesquiou-Fézensac ») : pas de prénom à comparer, titre identique
    if (!v.includes(" ")) return name.join(" ") === title.join(" ");
    return titleMatches(name, title, full) || declaresPenName(name, extract);
  });
  if (!named) return false;
  const lead = extract.slice(0, 600);
  if (birthYear) return (lead.match(/\b\d{3,4}\b/g) ?? []).some((y) => Math.abs(Number(y) - birthYear) <= 1);
  return WRITER.test(lead);
}

/**
 * Contrôle hors ligne d'une bio déjà enregistrée : le début du texte cite-t-il le
 * nom de famille ? Détecte les sujets sans rapport, pas les homonymes.
 */
export function bioMentionsAuthor(rawName: string, bio: string): boolean {
  const lead = ` ${fold(bio.slice(0, 300))} `;
  return authorNameVariants(rawName).some((v) => {
    const surname = tokens(v).pop();
    return !!surname && lead.includes(` ${surname} `);
  });
}
