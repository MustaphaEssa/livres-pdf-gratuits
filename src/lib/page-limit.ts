// Limite de pages par IP : freine les aspirateurs de catalogue déguisés en navigateur.
// Seules les pages demandées directement comptent (pas la navigation interne ni les
// préchargements de Next), si bien qu'un lecteur reste très loin du seuil.
import { reverse, resolve4, resolve6 } from "node:dns/promises";
import { isIPv6 } from "node:net";
import { ipFromHeaders, rateLimit } from "@/lib/rate-limit";

export const MAX_PAGES = 100;
const WINDOW_MS = 10 * 60 * 1000;

// Moteurs jamais limités, à condition que le DNS confirme leur identité.
// Pas « googleusercontent.com » : n'importe quel serveur loué chez Google y a un nom.
const ENGINES: { ua: RegExp; hosts: string[] }[] = [
  {
    ua: /googlebot|google-inspectiontool|googleother|mediapartners-google|adsbot-google|storebot-google/i,
    hosts: [".googlebot.com", ".google.com"],
  },
  { ua: /bingbot|adidxbot|bingpreview/i, hosts: [".search.msn.com"] },
  { ua: /applebot/i, hosts: [".applebot.apple.com"] },
];

const verified = new Map<string, { ok: boolean; until: number }>();

/** Nom inverse de l'IP chez le moteur, puis ce nom doit ramener à la même IP. */
async function dnsConfirms(ip: string, hosts: string[]): Promise<boolean> {
  const names = await reverse(ip);
  const name = names.find((n) => hosts.some((h) => n.toLowerCase().endsWith(h)));
  if (!name) return false;
  if (!isIPv6(ip)) return (await resolve4(name)).includes(ip);
  const canonical = (a: string) => new URL(`http://[${a}]`).hostname;
  return (await resolve6(name)).some((a) => canonical(a) === canonical(ip));
}

async function isVerifiedEngine(ip: string, userAgent: string): Promise<boolean> {
  const engine = ENGINES.find((e) => e.ua.test(userAgent));
  if (!engine) return false;
  const cached = verified.get(ip);
  if (cached && cached.until > Date.now()) return cached.ok;

  let ok: boolean;
  let minutes = 24 * 60;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error("timeout")), 2000);
    });
    ok = await Promise.race([dnsConfirms(ip, engine.hosts), timeout]);
  } catch (e) {
    // IP sans nom : ce n'est pas le moteur annoncé. DNS en panne : on laisse passer,
    // bloquer Google par erreur coûterait plus cher qu'un robot de plus.
    const code = (e as { code?: string }).code;
    ok = code !== "ENOTFOUND" && code !== "ENODATA";
    if (ok) minutes = 5;
  } finally {
    clearTimeout(timer);
  }
  if (verified.size > 5000) verified.clear();
  verified.set(ip, { ok, until: Date.now() + minutes * 60 * 1000 });
  return ok;
}

/** Un abonné IPv6 dispose de tout un /64 : on compte par bloc, pas par adresse. */
function ipKey(ip: string): string {
  if (!isIPv6(ip)) return ip;
  const [head, tail = ""] = ip.toLowerCase().split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const groups = ip.includes("::")
    ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill("0"), ...right]
    : left;
  return groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":");
}

/** Requête faite par une page déjà ouverte (navigation interne, préchargement, morceaux de PDF). */
function isBackground(headers: Headers): boolean {
  if (headers.has("range")) return true;
  const dest = headers.get("sec-fetch-dest");
  if (dest) return dest === "empty";
  // Navigateurs anciens, sans en-têtes Sec-Fetch
  const host = headers.get("host");
  const referer = headers.get("referer") ?? "";
  return !!host && referer.includes(`//${host}/`) && !(headers.get("accept") ?? "").includes("text/html");
}

/** Secondes à attendre si cette IP a demandé trop de pages, sinon null. */
export async function pageLimit(headers: Headers): Promise<number | null> {
  const ip = ipFromHeaders(headers);
  // Appels internes du serveur (scripts, tâches planifiées)
  if (ip === "unknown" || ip === "::1" || ip.replace("::ffff:", "").startsWith("127.")) return null;
  if (isBackground(headers)) return null;

  const key = ipKey(ip);
  const { ok, retryAfter } = rateLimit(`page:${key}`, MAX_PAGES, WINDOW_MS);
  if (ok) return null;
  const userAgent = headers.get("user-agent") ?? "";
  if (await isVerifiedEngine(ip, userAgent)) return null;
  if (rateLimit(`page-log:${key}`, 1, WINDOW_MS).ok) {
    console.warn(`[limite-pages] ${ip} freinée ${retryAfter} s : ${userAgent.slice(0, 150)}`);
  }
  return retryAfter;
}
