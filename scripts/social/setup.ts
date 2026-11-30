/**
 * Saisie assistée des identifiants, à lancer soi-même dans un terminal : les secrets sont
 * tapés sans écho, jamais affichés, et écrits directement dans le fichier .env.
 */
import { execFileSync } from "child_process";
import { readFileSync, renameSync, statSync, writeFileSync } from "fs";
import path from "path";
import { createInterface } from "readline";
import { Writable } from "stream";

const ENV_FILE = path.join(process.cwd(), ".env");
const NEEDED = ["pages_manage_posts", "pages_read_engagement", "instagram_basic", "instagram_content_publish"];

function terminal() {
  let muted = false;
  // Ce que readline réaffiche pendant la frappe passe par ce filtre : rien quand on saisit un secret
  const output = new Writable({
    write(chunk, _encoding, done) {
      if (!muted) process.stdout.write(chunk);
      done();
    },
  });
  const rl = createInterface({ input: process.stdin, output, terminal: !!process.stdin.isTTY });
  const lines = rl[Symbol.asyncIterator]();
  return {
    async ask(question: string, secret = false): Promise<string> {
      process.stdout.write(`${question} : `);
      muted = secret;
      const { value } = await lines.next();
      muted = false;
      if (secret) process.stdout.write("(reçu)\n");
      return (value ?? "").trim();
    },
    close: () => rl.close(),
  };
}

/** Remplace ou ajoute des variables sans toucher aux autres lignes ; écriture atomique. */
export function writeEnv(values: Record<string, string>) {
  const mode = statSync(ENV_FILE).mode & 0o777;
  let text = readFileSync(ENV_FILE, "utf8");
  for (const [key, value] of Object.entries(values)) {
    if (!/^[^\s"'`\\$#]+$/.test(value)) throw new Error(`valeur inattendue pour ${key} (espace ou caractère interdit)`);
    const line = `${key}="${value}"`;
    const existing = new RegExp(`^${key}=.*$`, "m");
    text = existing.test(text) ? text.replace(existing, () => line) : `${text.replace(/\n?$/, "\n")}${line}\n`;
  }
  const tmp = `${ENV_FILE}.tmp`;
  writeFileSync(tmp, text, { mode });
  renameSync(tmp, ENV_FILE);
}

const TRIES = 5;

/** Retire ce qu'un collage ajoute parfois : marques de « collage encadré », espaces, guillemets. */
const cleanPaste = (value: string) =>
  value.replace(/\x1b\[20[01]~|\[20[01]~/g, "").replace(/[^\x21-\x7e]/g, "").replace(/^["']+|["']+$/g, "");

const twice = (v: string) => v.length > 20 && v.length % 2 === 0 && v.slice(0, v.length / 2) === v.slice(v.length / 2);

// Chaque contrôle renvoie ce qui ne va pas (null = saisie plausible). Rien du secret n'est affiché.
export function tokenProblem(v: string): string | null {
  if (!v) return "rien n'a été collé";
  if (twice(v)) return "le jeton a été collé deux fois";
  if (/^[0-9a-f]{32}$/i.test(v)) return "c'est la clé secrète : ici, il faut le jeton";
  if (!v.startsWith("EAA")) return "un jeton commence par EAA";
  if (!/^[A-Za-z0-9]+$/.test(v) || v.length < 80) return "jeton incomplet ou mêlé à d'autres caractères";
  return null;
}

export function secretProblem(v: string): string | null {
  if (!v) return "rien n'a été collé";
  if (twice(v)) return "la clé a été collée deux fois";
  if (v.startsWith("EAA")) return "c'est le jeton : copiez maintenant la clé secrète";
  if (!/^[0-9a-f]{32}$/i.test(v)) return "la clé secrète fait 32 caractères (chiffres et lettres de a à f)";
  return null;
}

/** Redemande la saisie tant qu'elle n'est pas plausible. */
async function askSecret(
  term: ReturnType<typeof terminal>,
  question: string,
  problemOf: (value: string) => string | null
): Promise<string> {
  for (let attempt = 0; attempt < TRIES; attempt++) {
    const value = cleanPaste(await term.ask(question, true));
    const problem = problemOf(value);
    if (!problem) {
      console.log(`   ✓ ${value.length} caractères`);
      return value;
    }
    console.log(`   ⚠ ${problem} (${value.length} caractères reçus). Recommencez.`);
  }
  throw new Error("trop d'essais : rien n'a été modifié");
}

async function graph(pathAndQuery: string, params: Record<string, string>) {
  const url = new URL(`https://graph.facebook.com/${process.env.FACEBOOK_GRAPH_VERSION || "v21.0"}/${pathAndQuery}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const data = (await (await fetch(url)).json()) as Record<string, any>;
  // Le message d'erreur de Meta seulement : jamais l'adresse (elle contient les secrets)
  if (data.error) throw new Error(`Meta : ${data.error.message}`);
  return data;
}

/**
 * Instagram : à partir du jeton généré dans l'explorateur de l'API Graph, obtient le jeton
 * de page permanent, vérifie ses droits, puis met à jour .env.
 */
export async function setupInstagram() {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const current = process.env.FACEBOOK_PAGE_TOKEN;
  if (!pageId || !current) throw new Error("FACEBOOK_PAGE_ID et FACEBOOK_PAGE_TOKEN requis dans .env");
  const appId =
    process.env.FACEBOOK_APP_ID ||
    (await graph("debug_token", { input_token: current, access_token: current })).data.app_id;

  const term = terminal();
  try {
    console.log(`Application Meta ${appId}. Les saisies restent invisibles : collez, puis Entrée.\n`);
    let long: Record<string, any> | undefined;
    // Un refus de Meta (jeton expiré, mauvaise clé) ne ferme pas l'assistant : on resaisit
    for (let attempt = 1; !long; attempt++) {
      const userToken = await askSecret(term, "1. Jeton utilisateur copié depuis l'explorateur de l'API Graph", tokenProblem);
      const secret = await askSecret(term, "2. Clé secrète de l'application (Paramètres > Général > Afficher)", secretProblem);
      try {
        long = await graph("oauth/access_token", {
          grant_type: "fb_exchange_token",
          client_id: appId,
          client_secret: secret,
          fb_exchange_token: userToken,
        });
      } catch (e) {
        if (attempt >= 3) throw e;
        console.log(`\n⚠ ${(e as Error).message}\nRecommençons les deux saisies.\n`);
      }
    }
    const accounts = await graph("me/accounts", {
      fields: "id,name,access_token,instagram_business_account{id,username}",
      limit: "100",
      access_token: long.access_token,
    });
    const page = (accounts.data as Record<string, any>[]).find((p) => p.id === pageId);
    if (!page) throw new Error("la page du site n'est pas dans ce jeton : cochez-la lors de l'autorisation");

    const info = (await graph("debug_token", { input_token: page.access_token, access_token: page.access_token })).data;
    const missing = NEEDED.filter((scope) => !(info.scopes as string[]).includes(scope));
    // Sans tous les droits, on garde le jeton actuel : le partage Facebook ne doit pas casser
    if (missing.length) throw new Error(`droits manquants : ${missing.join(", ")}. Rien n'a été modifié.`);
    if (info.expires_at) throw new Error("ce jeton de page expire : rien n'a été modifié");
    const instagram = page.instagram_business_account;
    if (!instagram) throw new Error("aucun compte Instagram professionnel relié à la page. Rien n'a été modifié.");

    writeEnv({ FACEBOOK_PAGE_TOKEN: page.access_token });
    console.log(`\n✅ Jeton de page permanent enregistré (page « ${page.name} », Facebook continue de fonctionner).`);

    console.log(`\nCompte Instagram trouvé : @${instagram.username}. Prochaine publication prévue :\n`);
    execFileSync(process.execPath, [...process.execArgv, "scripts/social-post.ts"], {
      env: { ...process.env, SOCIAL_DRY_RUN: "1", SOCIAL_NETWORKS: "instagram" },
      stdio: ["ignore", "inherit", "inherit"],
    });
    const answer = await term.ask("\nActiver la publication automatique sur Instagram ? (oui/non)");
    if (answer.toLowerCase() === "oui") {
      writeEnv({ INSTAGRAM_USER_ID: instagram.id });
      console.log("✅ Instagram activé : première publication au prochain passage du cron.");
    } else {
      console.log(`Instagram non activé. Pour l'activer : INSTAGRAM_USER_ID="${instagram.id}" dans .env.`);
    }
  } finally {
    term.close();
  }
}

/** Pinterest ou TikTok : enregistre l'identifiant et le secret de l'application. */
export async function setupApp(idVar: string, secretVar: string) {
  const term = terminal();
  try {
    const id = await term.ask(`1. ${idVar} (identifiant de l'application)`);
    const secret = await term.ask(`2. ${secretVar} (clé secrète)`, true);
    if (!id || !secret) throw new Error("saisie vide : rien n'a été modifié");
    writeEnv({ [idVar]: id, [secretVar]: secret });
    console.log("✅ Identifiants enregistrés.");
  } finally {
    term.close();
  }
}
