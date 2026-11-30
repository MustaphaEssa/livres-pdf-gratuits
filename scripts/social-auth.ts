/**
 * Connexion de Pinterest ou TikTok, à lancer soi-même sur le serveur :
 *   ./node_modules/.bin/tsx scripts/social-auth.ts pinterest url          → adresse à ouvrir
 *   ./node_modules/.bin/tsx scripts/social-auth.ts pinterest code <code>  → enregistre les jetons
 *   ./node_modules/.bin/tsx scripts/social-auth.ts pinterest boards       → liste des tableaux
 *   (mêmes commandes « url » et « code » avec tiktok)
 */
import { randomBytes } from "crypto";
import { PrismaClient } from "@prisma/client"; // charge aussi le fichier .env
import { accessToken, authorizationUrl, exchangeCode, redirectUri, type OAuthNetwork } from "./social/oauth";

const prisma = new PrismaClient();

async function main() {
  const [network, command, value] = process.argv.slice(2);
  if (network !== "pinterest" && network !== "tiktok") {
    throw new Error("usage : social-auth.ts <pinterest|tiktok> <url|code <code>|boards>");
  }
  const target = network as OAuthNetwork;

  if (command === "url") {
    console.log(`1. Dans l'application ${target}, déclarez cette adresse de retour : ${redirectUri()}`);
    console.log("2. Ouvrez cette adresse, connecté au compte du site, et autorisez :\n");
    console.log(authorizationUrl(target, randomBytes(8).toString("hex")));
    console.log(`\n3. Recopiez le code affiché : social-auth.ts ${target} code <code>`);
  } else if (command === "code" && value) {
    const { refreshExpires } = await exchangeCode(target, decodeURIComponent(value));
    console.log(
      `✅ ${target} connecté. Le renouvellement est automatique tant que le script tourne` +
        (refreshExpires ? ` (à relancer avant le ${new Date(refreshExpires).toLocaleDateString("fr-FR")} sinon).` : ".")
    );
  } else if (command === "boards" && target === "pinterest") {
    const api = process.env.PINTEREST_API_URL || "https://api.pinterest.com/v5";
    const res = await fetch(`${api}/boards?page_size=100`, {
      headers: { Authorization: `Bearer ${await accessToken("pinterest")}` },
    });
    const data = (await res.json()) as { items?: { id: string; name: string }[]; message?: string };
    if (!res.ok || !data.items) throw new Error(data.message ?? `erreur ${res.status}`);
    if (!data.items.length) console.log("Aucun tableau : créez-en un sur Pinterest puis relancez.");
    for (const board of data.items) console.log(`${board.id}  ${board.name}`);
  } else {
    throw new Error("commande inconnue : url, code <code> ou boards");
  }
}

main()
  .catch((e) => {
    console.error("⛔", e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
