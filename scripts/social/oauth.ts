/**
 * Jetons OAuth de Pinterest et TikTok. Ils expirent (quelques heures à 30 jours) et le
 * jeton de renouvellement change à chaque usage : on les garde dans un fichier du
 * serveur, « .social-tokens.json » (ignoré par git, lisible par le seul propriétaire).
 * Aucun jeton n'est jamais affiché.
 */
import { readFileSync, renameSync, writeFileSync } from "fs";
import path from "path";

export type OAuthNetwork = "pinterest" | "tiktok";

interface Tokens {
  access: string;
  accessExpires: number; // ms
  refresh: string;
  refreshExpires: number; // ms
}

const FILE = path.join(process.cwd(), ".social-tokens.json");
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com";
export const redirectUri = () => process.env.SOCIAL_REDIRECT_URI || `${SITE_URL}/api/social/callback`;

export const OAUTH_VARS: Record<OAuthNetwork, [string, string]> = {
  pinterest: ["PINTEREST_APP_ID", "PINTEREST_APP_SECRET"],
  tiktok: ["TIKTOK_CLIENT_KEY", "TIKTOK_CLIENT_SECRET"],
};

function readAll(): Partial<Record<OAuthNetwork, Tokens>> {
  try {
    return JSON.parse(readFileSync(FILE, "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw new Error(`${FILE} illisible : ${(e as Error).message}`);
  }
}

function save(network: OAuthNetwork, tokens: Tokens) {
  const tmp = `${FILE}.tmp`;
  writeFileSync(tmp, JSON.stringify({ ...readAll(), [network]: tokens }, null, 2), { mode: 0o600 });
  renameSync(tmp, FILE); // jamais de fichier à moitié écrit : le jeton précédent serait perdu
}

export const hasTokens = (network: OAuthNetwork) => !!readAll()[network];

export function authorizationUrl(network: OAuthNetwork, state: string): string {
  const [idVar] = OAUTH_VARS[network];
  const id = process.env[idVar];
  if (!id) throw new Error(`${idVar} absent du fichier .env`);
  const url = new URL(
    network === "pinterest" ? "https://www.pinterest.com/oauth/" : "https://www.tiktok.com/v2/auth/authorize/"
  );
  url.searchParams.set(network === "pinterest" ? "client_id" : "client_key", id);
  url.searchParams.set("redirect_uri", redirectUri());
  url.searchParams.set("response_type", "code");
  url.searchParams.set(
    "scope",
    network === "pinterest" ? "boards:read,boards:write,pins:read,pins:write" : "user.info.basic,video.upload"
  );
  url.searchParams.set("state", state);
  return url.toString();
}

async function requestTokens(network: OAuthNetwork, grant: Record<string, string>, previous?: Tokens) {
  const [idVar, secretVar] = OAUTH_VARS[network];
  const id = process.env[idVar];
  const secret = process.env[secretVar];
  if (!id || !secret) throw new Error(`${idVar} et ${secretVar} requis dans .env`);

  const headers: Record<string, string> = { "Content-Type": "application/x-www-form-urlencoded" };
  const body = new URLSearchParams(grant);
  if (network === "pinterest") {
    headers.Authorization = `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`;
  } else {
    body.set("client_key", id);
    body.set("client_secret", secret);
  }
  const res = await fetch(
    network === "pinterest"
      ? `${process.env.PINTEREST_API_URL || "https://api.pinterest.com/v5"}/oauth/token` // Sandbox : jetons distincts
      : "https://open.tiktokapis.com/v2/oauth/token/",
    { method: "POST", headers, body }
  );
  const data = (await res.json()) as Record<string, unknown>;
  if (!res.ok || typeof data.access_token !== "string") {
    // Seuls les champs d'erreur : la réponse ne doit jamais être journalisée en entier
    const why = data.error_description ?? data.message ?? data.error ?? "réponse sans jeton";
    throw new Error(`jeton ${network} refusé (${res.status}) : ${String(why)}`);
  }
  const now = Date.now();
  const refreshSeconds = Number(data.refresh_token_expires_in ?? data.refresh_expires_in);
  const tokens: Tokens = {
    access: data.access_token,
    accessExpires: now + Number(data.expires_in || 3600) * 1000,
    refresh: typeof data.refresh_token === "string" ? data.refresh_token : (previous?.refresh ?? ""),
    refreshExpires: refreshSeconds ? now + refreshSeconds * 1000 : (previous?.refreshExpires ?? 0),
  };
  save(network, tokens);
  return tokens;
}

/** Première connexion : échange le code d'autorisation contre les jetons. */
export async function exchangeCode(network: OAuthNetwork, code: string) {
  const tokens = await requestTokens(network, {
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri(),
  });
  return { refreshExpires: tokens.refreshExpires };
}

/** Jeton d'accès valable, renouvelé au besoin. */
export async function accessToken(network: OAuthNetwork): Promise<string> {
  const tokens = readAll()[network];
  if (!tokens) throw new Error(`pas encore connecté : lancez scripts/social-auth.ts ${network} url`);
  if (tokens.accessExpires - Date.now() > 5 * 60 * 1000) return tokens.access;
  return (await requestTokens(network, { grant_type: "refresh_token", refresh_token: tokens.refresh }, tokens)).access;
}
