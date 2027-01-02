/**
 * Les polices intégrées aux PDF (Times) ne connaissent que le jeu WinAnsi. Un seul caractère
 * hors de ce jeu abîme toute la fin de la ligne (ex. l'apostrophe « ʼ » U+02BC des textes
 * italiens de Gutenberg) : on le remplace avant d'écrire.
 */
const SPECIALS = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
const writable = (c: string) => {
  const n = c.codePointAt(0)!;
  return n === 9 || n === 10 || (n >= 32 && n <= 126) || (n >= 160 && n <= 255) || SPECIALS.includes(c);
};

const EQUIVALENTS: Record<string, string> = {
  "ʼ": "’", "ʹ": "’", "′": "’", "ʻ": "‘",
  "‐": "-", "‑": "-", "‒": "–", "―": "—", "−": "-",
  "ł": "l", "Ł": "L", "đ": "d", "Đ": "D", "ı": "i",
};

export function toWinAnsi(text: string): string {
  return Array.from(text.normalize("NFC"), (c) => {
    if (writable(c)) return c;
    if (EQUIVALENTS[c]) return EQUIVALENTS[c];
    if (/[\u200B-\u200D\u2060\uFEFF]/u.test(c)) return ""; // caractères invisibles
    if (/\s/u.test(c)) return " "; // espaces fines et autres
    // Lettre accentuée inconnue (ő, č…) : la lettre sans accent ; sinon « ? »
    const plain = Array.from(c.normalize("NFKD").replace(/\p{M}/gu, ""));
    return plain.length && plain.every(writable) ? plain.join("") : /\p{M}/u.test(c) ? "" : "?";
  }).join("");
}
