/**
 * Lectures en cours, mémorisées dans le navigateur, et synchronisées avec le compte
 * quand le visiteur est connecté (API /api/lecture).
 * - « reading:v1 » : liste des livres ouverts dans le lecteur (le plus récent d'abord),
 *   affichée sur l'accueil (« Reprendre la lecture »), la fiche du livre et /compte.
 * - « read:<slug> » : dernière page lue, lue par le lecteur (format historique, conservé).
 * - « reading:lastSync » : date de la dernière synchro réussie (sert à reconnaître un livre
 *   retiré depuis un autre appareil : absent du serveur et pas relu depuis → retiré ici aussi).
 * - sessionStorage « reading:auth » : { auth, at } — connecté ou non, d'après la dernière synchro
 *   (le cookie de session est httpOnly, invisible côté client).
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
const LAST_SYNC = "reading:lastSync";
const AUTH = "reading:auth";
const MAX = 12;
const EVENT = "reading-progress";
const API = "/api/lecture";
const SYNC_TTL = 60_000; // pas de nouvelle synchro avant 60 s
const PUSH_DELAY = 1500;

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

/* ---------- Compte : état de connexion connu par la dernière synchro ---------- */

function readAuth(): { auth: boolean; at: number } | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(AUTH) || "null");
    return v && typeof v.at === "number" ? v : null;
  } catch {
    return null;
  }
}

function writeAuth(auth: boolean) {
  try {
    sessionStorage.setItem(AUTH, JSON.stringify({ auth, at: Date.now() }));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Connecté d'après la dernière synchro (null = pas encore su). */
export function isSignedIn(): boolean | null {
  const a = readAuth();
  return a ? a.auth : null;
}

type Wire = Pick<ReadingEntry, "slug" | "page" | "total" | "at">;
const toWire = (e: ReadingEntry): Wire => ({ slug: e.slug, page: e.page, total: e.total, at: e.at });

function send(method: "POST" | "DELETE", body: unknown) {
  return fetch(API, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
    credentials: "same-origin",
  }).then((res) => {
    if (res.status === 401) writeAuth(false); // déconnecté entre-temps
    return res;
  });
}

let pending = new Map<string, Wire>();
let pushTimer: ReturnType<typeof setTimeout> | null = null;

function flushPush() {
  pushTimer = null;
  if (pending.size === 0) return;
  const entries = [...pending.values()];
  pending = new Map();
  send("POST", { entries }).catch(() => {});
}

function queuePush(e: ReadingEntry) {
  pending.set(e.slug, toWire(e));
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(flushPush, PUSH_DELAY);
}

if (typeof window !== "undefined") {
  // Envoie la dernière position si l'onglet est fermé ou masqué avant le délai
  window.addEventListener("pagehide", () => {
    if (pushTimer) {
      clearTimeout(pushTimer);
      flushPush();
    }
  });
}

let syncing: Promise<void> | null = null;

/**
 * Fusionne les lectures du navigateur avec celles du compte (si connecté).
 * Une seule fois par chargement de page, et pas plus d'une fois par minute.
 */
export function syncReading(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (syncing) return syncing;
  const known = readAuth();
  if (known && Date.now() - known.at < SYNC_TTL) return (syncing = Promise.resolve());
  syncing = (async () => {
    const res = await fetch(API, { cache: "no-store", credentials: "same-origin" });
    if (!res.ok) {
      writeAuth(false);
      return;
    }
    const { entries: remote } = (await res.json()) as { entries: ReadingEntry[] };
    let lastSync = 0;
    try {
      lastSync = Number(localStorage.getItem(LAST_SYNC)) || 0;
    } catch {
      /* ignore */
    }
    const remoteBySlug = new Map(remote.map((e) => [e.slug, e]));
    const merged = new Map<string, ReadingEntry>();
    const toPush: Wire[] = [];
    for (const local of getReadingList()) {
      const r = remoteBySlug.get(local.slug);
      if (!r) {
        // Absent du compte : lu ici depuis la dernière synchro → à envoyer ; sinon retiré ailleurs
        if (local.at > lastSync) {
          merged.set(local.slug, local);
          toPush.push(toWire(local));
        }
      } else if (local.at > r.at) {
        merged.set(local.slug, { ...r, ...local });
        toPush.push(toWire(local));
      }
    }
    for (const r of remote) if (!merged.has(r.slug)) merged.set(r.slug, r);

    const list = [...merged.values()].sort((a, b) => b.at - a.at);
    try {
      for (const e of list) localStorage.setItem(`read:${e.slug}`, String(e.page));
      localStorage.setItem(LAST_SYNC, String(Date.now()));
    } catch {
      /* ignore */
    }
    save(list);
    writeAuth(true);
    if (toPush.length) await send("POST", { entries: toPush.slice(0, 50) });
  })().catch(() => {});
  return syncing;
}

/** Enregistre la page courante d'un livre et le place en tête de liste. */
export function saveReading(entry: Omit<ReadingEntry, "at">) {
  try {
    localStorage.setItem(`read:${entry.slug}`, String(entry.page));
  } catch {
    /* ignore */
  }
  const full = { ...entry, at: Date.now() };
  const list = getReadingList().filter((e) => e.slug !== entry.slug);
  save([full, ...list]);
  if (isSignedIn()) queuePush(full);
}

/** Retire un livre de la liste « Reprendre la lecture » (la page reste mémorisée ici). */
export function removeReading(slug: string) {
  save(getReadingList().filter((e) => e.slug !== slug));
  pending.delete(slug);
  if (isSignedIn()) send("DELETE", { slug }).catch(() => {});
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

/** Après connexion / inscription : refaire la synchro (fusion avec le compte), tout de suite si `now`. */
export function resetReadingSync(now = false) {
  try {
    sessionStorage.removeItem(AUTH);
  } catch {
    /* ignore */
  }
  syncing = null;
  if (now) syncReading();
}

/** Déconnexion : les lectures restent dans le compte, on les retire de ce navigateur (appareil partagé). */
export function clearReadingOnLogout() {
  if (pushTimer) {
    clearTimeout(pushTimer);
    flushPush();
  }
  try {
    for (const e of getReadingList()) localStorage.removeItem(`read:${e.slug}`);
    localStorage.removeItem(LAST_SYNC);
  } catch {
    /* ignore */
  }
  save([]);
  resetReadingSync();
}
