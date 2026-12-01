/**
 * Mode texte du lecteur : reconstitue des paragraphes à partir des mots placés dans
 * une page PDF, pour les réafficher à la largeur et à la taille voulues.
 *
 * Deux familles de fichiers :
 * - « clean » : PDF générés par le site (pdfkit, textes Project Gutenberg) ;
 * - les autres, surtout des scans dont le texte vient d'une reconnaissance
 *   automatique (lignes de travers, titres courants, mots coupés).
 */

export interface PdfTextItem {
  str: string;
  transform: number[];
  width: number;
  height: number;
}

export interface TextBlock {
  kind: "p" | "h";
  text: string;
}

interface Line {
  text: string;
  x0: number;
  x1: number;
  y: number;
  size: number;
}

const CLEAN_BODY = 12; // corps du texte des PDF générés (cf. lib/gutenberg)
const CJK = /[぀-ヿ㐀-鿿豈-﫿]/;

const percentile = (values: number[], p: number) => {
  const s = [...values].sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : 0;
};

/** Regroupe les fragments en lignes, dans l'ordre du fichier (colonnes préservées). */
function toLines(items: PdfTextItem[], rtl: boolean): Line[] {
  type Part = { str: string; x: number; w: number };
  const groups: { y: number; size: number; parts: Part[] }[] = [];
  for (const it of items) {
    if (!it.str) continue;
    const [, , c, d, x, y] = it.transform;
    const size = Math.hypot(c, d) || it.height || 1;
    const last = groups[groups.length - 1];
    const blank = !it.str.trim();
    // Un espace seul n'ouvre jamais de ligne : il reste avec la précédente
    if (last && Math.abs(y - last.y) <= Math.max(last.size, blank ? 0 : size) * 0.55) {
      last.parts.push({ str: it.str, x, w: it.width });
      if (!blank) last.size = Math.max(last.size, size);
    } else if (!blank) {
      groups.push({ y, size, parts: [{ str: it.str, x, w: it.width }] });
    }
  }
  return groups.map(({ y, size, parts }) => {
    parts.sort((a, b) => (rtl ? b.x - a.x : a.x - b.x));
    let text = "";
    let prev: Part | null = null;
    for (const p of parts) {
      if (prev && p.str.trim() && !/\s$/.test(text) && !/^\s/.test(p.str)) {
        const gap = rtl ? prev.x - (p.x + p.w) : p.x - (prev.x + prev.w);
        if (gap > size * 0.15) text += " ";
      }
      text += p.str;
      if (p.str.trim()) prev = p;
    }
    const words = parts.filter((p) => p.str.trim());
    return {
      text: text.replace(/\s+/g, " ").trim(),
      x0: Math.min(...words.map((p) => p.x)),
      x1: Math.max(...words.map((p) => p.x + p.w)),
      y,
      size,
    };
  });
}

/** Numéros de page et titres courants : sans objet quand le texte est remis en page. */
function dropPageFurniture(lines: Line[], height: number, clean: boolean): Line[] {
  const fromTop = (l: Line) => (height - l.y) / height;
  const number = /^[[(\-–—\s]*(\d{1,4}|[ivxlcIVXLC]{1,6})[\])\-–—.\s]*$/;
  // PDF générés : seul le numéro en pied de page est à retirer
  if (clean) return lines.filter((l) => !(fromTop(l) > 0.92 && /^\d{1,4}$/.test(l.text)));

  const top = lines.reduce<Line | null>((best, l) => (!best || l.y > best.y ? l : best), null);
  return lines.filter((l) => {
    const at = fromTop(l);
    if ((at < 0.12 || at > 0.88) && number.test(l.text)) return false;
    // « 12 PRÉFACE. » : ligne du haut, en capitales, flanquée d'un numéro de page
    if (l === top && at < 0.09 && l.text.length <= 60) {
      const words = l.text.split(" ");
      const edge = /^(\d{1,4}|[IVXLCY]{1,5})[.,]?$/;
      const numbered = words.length > 1 && (edge.test(words[0]) || edge.test(words[words.length - 1]));
      if (numbered && l.text === l.text.toUpperCase() && !/^(CHAP|LIVRE|PARTIE|TOME|BOOK|PART)/.test(l.text)) return false;
    }
    return true;
  });
}

/** Colle deux lignes d'un même paragraphe, en réparant les mots coupés. */
function join(a: string, b: string, clean: boolean): string {
  if (/[¬­]$/.test(a)) return a.slice(0, -1) + b;
  if (/\S-$/.test(a)) {
    // PDF générés : la coupure tombe sur un vrai trait d'union (« short-circuited »)
    if (!clean && /\p{L}-$/u.test(a) && /^\p{Ll}/u.test(b)) return a.slice(0, -1) + b;
    return a + b;
  }
  if (CJK.test(a.slice(-1)) && CJK.test(b.charAt(0))) return a + b;
  return `${a} ${b}`;
}

export function reflowPage(
  items: PdfTextItem[],
  pageHeight: number,
  { clean, rtl }: { clean: boolean; rtl: boolean }
): TextBlock[] {
  const lines = dropPageFurniture(
    toLines(items, rtl).filter((l) => l.text),
    pageHeight,
    clean
  );
  if (!lines.length) return [];

  const body = clean ? CLEAN_BODY : percentile(lines.map((l) => l.size), 0.5);
  const left = percentile(lines.map((l) => l.x0), 0.15);
  const right = percentile(lines.map((l) => l.x1), 0.85);
  const steps = lines.slice(1).map((l, i) => lines[i].y - l.y).filter((d) => d > 0 && d < body * 3);
  const pitch = percentile(steps, 0.5) || body * 1.3;

  const isHeading = (l: Line) => {
    if (clean) return l.size > body * 1.07;
    const letters = l.text.replace(/[^\p{L}]/gu, "");
    return l.text.length <= 60 && letters.length >= 3 && letters === letters.toUpperCase() && letters !== letters.toLowerCase();
  };

  const blocks: TextBlock[] = [];
  let prev: Line | null = null;
  for (const [i, line] of lines.entries()) {
    const next = lines[i + 1];
    const kind = isHeading(line) ? "h" : "p";
    const last = blocks[blocks.length - 1];
    let fresh = !prev || !last || last.kind !== kind;
    if (prev && !fresh) {
      const dy = prev.y - line.y;
      // Scan de travers : la marge dérive peu à peu, un vrai retrait dépasse aussi
      // la ligne qui suit
      const indented =
        !rtl && line.x0 - left > line.size * 1.15 && (clean || !next || line.x0 - next.x0 > line.size * 0.8);
      const endedShort = !rtl && right - prev.x1 > body * 4 && /[.!?…:»”"']$/.test(prev.text);
      fresh =
        dy < 0 || // nouvelle colonne
        dy > pitch * (clean ? 1.25 : 1.6) || // l'interligne d'un scan est irrégulier
        (kind === "p" && (indented || (!clean && endedShort)));
    }
    if (fresh) blocks.push({ kind, text: line.text });
    else last.text = join(last.text, line.text, clean);
    prev = line;
  }
  // Deux tirets des textes Gutenberg → tiret long
  if (clean) for (const b of blocks) b.text = b.text.replace(/--/g, "—");
  return blocks;
}
