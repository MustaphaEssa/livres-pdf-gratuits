// Langue d'une courte présentation (description de livre).
//
// Les textes venus d'Internet Archive n'indiquent pas leur langue, et celle du livre
// ne la donne pas (notices anglaises sur des livres français). On compte les mots
// grammaticaux de chaque langue ; sans vainqueur net, la réponse est « inconnue ».
//
// Module sans dépendance.

// Mots fréquents et distinctifs : ceux partagés par trois langues ou plus (« de »,
// « la », « a », « in »…) sont volontairement absents.
const WORDS: Record<string, string> = {
  fr: "le les des une est dans qui pour sur avec ce cette ses aux du au pas plus par il elle sont ont été roman livre publié écrit",
  en: "the of and is was to his her with by from this that which an are were as it its novel book published written first",
  es: "el los las una es por con su sus del al como más pero fue son libro novela publicada escrita obra primera",
  de: "der die das und ist ein eine von mit den dem des zu im auf für sich nicht als auch wurde roman buch erschien",
  it: "il gli che è un una per con del della dei delle nel nella sono stato suo sua romanzo libro pubblicato opera",
  pt: "os uma é um com por do da dos das não ao mais foi são seu sua pelo pela livro romance publicado obra primeira",
  nl: "het een van en is dat op te zijn met voor niet aan er ook door werd boek roman verscheen geschreven",
};

const LISTS = Object.entries(WORDS).map(([lang, words]) => [lang, new Set(words.split(" "))] as const);

/** Écritures non latines : l'alphabet suffit. */
function scriptLanguage(text: string): string | null {
  const letters = text.match(/\p{L}/gu)?.length ?? 0;
  const share = (re: RegExp) => (text.match(re)?.length ?? 0) / Math.max(1, letters);
  if (share(/[぀-ヿ]/g) > 0.1) return "ja";
  if (share(/\p{Script=Han}/gu) > 0.3) return "zh";
  if (share(/\p{Script=Cyrillic}/gu) > 0.5) return "ru";
  if (share(/\p{Script=Arabic}/gu) > 0.5) return "ar";
  return null;
}

/** Code de langue (« fr », « en »…) ou null si le texte ne permet pas de trancher. */
export function detectLanguage(text: string): string | null {
  const script = scriptLanguage(text);
  if (script) return script;
  const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  const scores = LISTS.map(([lang, set]) => [lang, words.filter((w) => set.has(w)).length] as const).sort(
    (a, b) => b[1] - a[1]
  );
  const [best, second] = scores;
  // Au moins 3 mots reconnus et une avance nette sur la deuxième langue
  return best[1] >= 3 && best[1] >= second[1] * 1.5 ? best[0] : null;
}
