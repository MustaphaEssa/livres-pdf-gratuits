/**
 * Lectures en cours, mémorisées dans le navigateur (pas de compte nécessaire).
 * - « reading:v1 » : liste des livres ouverts dans le lecteur (le plus récent d'abord),
 *   affichée sur l'accueil (« Reprendre la lecture ») et sur la fiche du livre.
 * - « read:<slug> » : dernière page lue, lue par le lecteur (format historique, conservé).
 * Uniquement côté client.
 */

export interface ReadingEntry {
  slug: string;
  title: string;
  author: string;
  coverImage?: string | null;
  language?: string | null;
  page: number;
  total: number; // 0 si inconnu
  at: number; // horodatage de la dernière lecture
}

const KEY = "reading:v1";
const MAX = 12;
const EVENT = "reading-progress";

export function getReadingList(): ReadingEntry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (e): e is ReadingEntry => e && typeof e.slug === "string" && typeof e.page === "number" && e.page > 0
    );
  } catch {
    return [];
  }
}

function save(list: ReadingEntry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* stockage plein ou désactivé */
  }
}

export function getReading(slug: string): ReadingEntry | null {
  const found = getReadingList().find((e) => e.slug === slug);
  if (found) return found;
  // Lectures commencées avant la liste : seule la page est connue
  try {
    const page = parseInt(localStorage.getItem(`read:${slug}`) || "", 10);
    if (Number.isFinite(page) && page > 1) return { slug, title: "", author: "", page, total: 0, at: 0 };
  } catch {
    /* ignore */
  }
  return null;
}

/** Enregistre la page courante d'un livre et le place en tête de liste. */
export function saveReading(entry: Omit<ReadingEntry, "at">) {
  try {
    localStorage.setItem(`read:${entry.slug}`, String(entry.page));
  } catch {
    /* ignore */
  }
  const list = getReadingList().filter((e) => e.slug !== entry.slug);
  save([{ ...entry, at: Date.now() }, ...list]);
}

/** Retire un livre de la liste « Reprendre la lecture » (la page reste mémorisée). */
export function removeReading(slug: string) {
  save(getReadingList().filter((e) => e.slug !== slug));
}

/** Livre considéré comme terminé : dernière page atteinte. */
export function isFinished(e: ReadingEntry) {
  return e.total > 0 && e.page >= e.total;
}

export function onReadingChange(cb: () => void) {
  const handler = (ev: Event) => {
    if (ev instanceof StorageEvent && ev.key !== KEY) return;
    cb();
  };
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
