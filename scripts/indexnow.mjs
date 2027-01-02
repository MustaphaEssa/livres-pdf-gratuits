/**
 * Signale à Bing (IndexNow) les adresses du plan du site nouvelles, modifiées ou retirées
 * depuis le dernier envoi. Lancé chaque jour par cron sur le serveur.
 *
 *   node scripts/indexnow.mjs            envoie et mémorise
 *   node scripts/indexnow.mjs --init     mémorise l'état actuel sans rien envoyer
 *   node scripts/indexnow.mjs --dry-run  montre ce qui partirait
 *
 * « Modifiée » : le texte ou les fichiers d'un livre ont changé. La date du plan du site ne
 * convient pas, une simple vue du livre la change.
 */
import { createHash } from "crypto";
import { existsSync, readFileSync, renameSync, writeFileSync } from "fs";
import http from "http";
import { PrismaClient } from "@prisma/client";

const HOST = "livrespdfgratuits.com";
const KEY = "82a75b4f2d0c8ee5067bb06517b3ffe6"; // public : public/<clé>.txt
const STATE = process.env.INDEXNOW_STATE || "/home/vcp/indexnow-state.json";
const PORT = Number(process.env.PORT_LOCAL || 3003);

const get = (path) =>
  new Promise((resolve, reject) => {
    const req = http.request(
      { host: "127.0.0.1", port: PORT, path, headers: { Host: HOST, "X-Forwarded-Proto": "https" } },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (body += c));
        res.on("end", () => (res.statusCode === 200 ? resolve(body) : reject(new Error(`${path} : ${res.statusCode}`))));
      }
    );
    req.setTimeout(60_000, () => req.destroy(new Error(`${path} : délai dépassé`)));
    req.on("error", reject);
    req.end();
  });

const locs = (xml) => [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((m) => m[1].replaceAll("&amp;", "&"));

async function sitemapUrls() {
  const urls = new Set();
  for (const child of locs(await get("/sitemap.xml"))) {
    for (const u of locs(await get(new URL(child).pathname))) {
      if (u === `https://${HOST}` || u.startsWith(`https://${HOST}/`)) urls.add(u);
    }
  }
  return [...urls];
}

async function fingerprints() {
  const prisma = new PrismaClient();
  try {
    const books = await prisma.book.findMany({
      where: { isPublished: true },
      select: { slug: true, title: true, shortTitle: true, description: true, seoTitle: true, seoDescription: true, coverImage: true, pdfUrl: true, epubUrl: true },
    });
    return new Map(books.map(({ slug, ...b }) => [slug, createHash("sha1").update(JSON.stringify(b)).digest("hex").slice(0, 16)]));
  } finally {
    await prisma.$disconnect();
  }
}

const mode = process.argv[2];
const [urls, books] = await Promise.all([sitemapUrls(), fingerprints()]);
// Fiches seulement (/livre/x, /en/book/x…) : une catégorie peut porter le même nom qu'un livre
const BOOK_PAGE = /^https:\/\/[^/]+(?:\/[a-z]{2})?\/(?:livre|book|libro|buch|livro|boek|kitap)\/([^/]+)$/;
const now = Object.fromEntries(urls.map((u) => [u, books.get(decodeURIComponent(u.match(BOOK_PAGE)?.[1] ?? "")) ?? ""]));
const save = () => {
  writeFileSync(`${STATE}.tmp`, JSON.stringify(now));
  renameSync(`${STATE}.tmp`, STATE);
};
const stamp = new Date().toISOString();

if (mode === "--init") {
  save();
  console.log(stamp, `état initial : ${urls.length} adresses, rien envoyé`);
} else {
  if (!existsSync(STATE)) throw new Error(`${STATE} absent : lancer d'abord avec --init`);
  const before = JSON.parse(readFileSync(STATE, "utf8"));
  const count = Object.keys(before).length;
  // Plan du site incomplet (base ou application en panne) : ne pas annoncer des retraits
  if (urls.length < count * 0.7) throw new Error(`plan du site anormal : ${urls.length} adresses contre ${count}`);
  const added = urls.filter((u) => !(u in before));
  const changed = urls.filter((u) => u in before && before[u] !== now[u]);
  const removed = Object.keys(before).filter((u) => !(u in now));
  const list = [...added, ...changed, ...removed];
  console.log(stamp, `nouvelles ${added.length}, modifiées ${changed.length}, retirées ${removed.length}`);
  if (mode === "--dry-run") console.log(list.slice(0, 10).join("\n"));
  else {
    for (let i = 0; i < list.length; i += 10_000) {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: list.slice(i, i + 10_000) }),
        signal: AbortSignal.timeout(60_000),
      });
      // Échec : l'état n'est pas mémorisé, les mêmes adresses repartiront demain
      if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow : HTTP ${res.status}`);
      console.log(stamp, `envoyées, HTTP ${res.status}`);
    }
    save();
  }
}
