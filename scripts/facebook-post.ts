/**
 * Publie automatiquement UN contenu par passage sur la page Facebook :
 *   - en priorité un ARTICLE de blog pas encore partagé
 *   - sinon UN LIVRE, dans la langue la moins servie du jour (FACEBOOK_BOOK_LANGS,
 *     défaut "fr,en") : le plus populaire pas encore partagé, avec un texte varié
 *     (src/lib/facebook-text.ts) et un lien dans la langue du livre.
 * Au plus FACEBOOK_POSTS_PER_DAY publications par jour, toutes langues (défaut 3).
 * Si le site ou la couverture ne répond pas, rien n'est publié (pas de post « lien »
 * qui garderait un aperçu d'erreur) : le livre sera repris au passage suivant.
 * Cron conseillé (3 posts/jour, heures de lecture, heure du serveur) :
 *   0 9,13,19 * * * cd /chemin/du/site && ./node_modules/.bin/tsx scripts/facebook-post.ts
 *
 * Requiert dans .env :
 *   FACEBOOK_PAGE_ID=...        (ID de la page)
 *   FACEBOOK_PAGE_TOKEN=...     (jeton de page permanent)
 *   NEXT_PUBLIC_SITE_URL=https://livrespdfgratuits.com
 *   (optionnel) FACEBOOK_GRAPH_VERSION=v21.0
 *   (optionnel) FACEBOOK_POSTS_PER_DAY=3
 *   (optionnel) FACEBOOK_BOOK_LANGS=fr,en
 *   (optionnel) FACEBOOK_DRY_RUN=1   (affiche les posts sans rien publier)
 *
 * Lancer : ./node_modules/.bin/tsx scripts/facebook-post.ts
 */
import { prisma } from "../src/lib/db"; // titres courts quand ils existent
import { formatAuthorName } from "../src/lib/utils";
import { pageDescription } from "../src/lib/book-description";
import { localizePath } from "../src/i18n/config";
import { bookCaption, FB_LANGS, type FbLang } from "../src/lib/facebook-text";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com";
const PAGE_ID = process.env.FACEBOOK_PAGE_ID;
const TOKEN = process.env.FACEBOOK_PAGE_TOKEN;
const GRAPH = process.env.FACEBOOK_GRAPH_VERSION || "v21.0";
// Quoi partager : "books" (livres seulement), "posts" (articles seulement),
// "all" (articles prioritaires puis livres). Défaut : all.
const SHARE = (process.env.FACEBOOK_SHARE || "all").toLowerCase();
// Nombre max de publications par jour, toutes langues confondues (articles compris).
const POSTS_PER_DAY = Math.max(1, Number(process.env.FACEBOOK_POSTS_PER_DAY) || 3);
// Les articles de blog partagés sont ceux en anglais (pages /en/blog/…).
const LOCALE = "en" as const;
// Mode test : affiche les posts sans rien publier ni marquer comme partagé.
const DRY_RUN = process.env.FACEBOOK_DRY_RUN === "1";

const BOOK_LANGS = (process.env.FACEBOOK_BOOK_LANGS || "fr,en")
  .split(",")
  .map((l) => l.trim().toLowerCase())
  .filter((l): l is FbLang => (FB_LANGS as string[]).includes(l));

// Transforme un chemin de couverture en URL absolue publique (requis par Facebook).
function absoluteUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

// Publication PHOTO native : la couverture est postée comme vraie image et le
// lien est inclus dans la légende. Facebook traite ça comme un post avec média
// (meilleure portée) au lieu d'un simple partage de lien.
async function postPhotoToFacebook(
  caption: string,
  imageUrl: string,
): Promise<string> {
  const url = `https://graph.facebook.com/${GRAPH}/${PAGE_ID}/photos`;
  const body = new URLSearchParams({
    url: imageUrl,
    caption,
    access_token: TOKEN as string,
  });
  const res = await fetch(url, { method: "POST", body });
  const data = (await res.json()) as { id?: string; post_id?: string; error?: unknown };
  if (!res.ok || data.error) {
    throw new Error(JSON.stringify(data.error ?? data));
  }
  return data.post_id ?? data.id ?? "";
}

// Vérifie qu'une adresse répond (le site peut être en panne : un post publié à ce
// moment garderait un aperçu « 502 » pour toujours).
async function reachable(url: string, image = false): Promise<boolean> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    return res.ok && (!image || (res.headers.get("content-type") ?? "").startsWith("image/"));
  } catch {
    return false;
  }
}

// Poste la couverture en photo native avec la légende. Sans couverture valide, ou
// si le site ne répond pas, on ne publie pas (le post « lien » simple a une portée
// très faible et peut garder un aperçu d'erreur).
async function share(message: string, link: string, cover?: string | null): Promise<string | null> {
  const img = absoluteUrl(cover);
  if (DRY_RUN) {
    console.log(`--- [test] ---
${message}
(couverture : ${img ?? "aucune"})`);
    return "test";
  }
  if (!img) return null;
  if (!(await reachable(link)) || !(await reachable(img, true))) {
    console.warn(`⚠️ Site ou couverture injoignable, rien publié ce passage : ${link}`);
    return null;
  }
  return postPhotoToFacebook(message, img);
}

async function main() {
  if (!PAGE_ID || !TOKEN) {
    console.error("⛔ FACEBOOK_PAGE_ID et FACEBOOK_PAGE_TOKEN requis dans .env");
    process.exit(1);
  }

  // Quota du jour, toutes langues et articles compris
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const [booksToday, postsToday] = await Promise.all([
    prisma.book.groupBy({ by: ["language"], where: { fbPostedAt: { gte: startOfDay } }, _count: true }),
    prisma.post.count({ where: { fbPostedAt: { gte: startOfDay } } }),
  ]);
  const doneToday = booksToday.reduce((n, g) => n + g._count, 0) + postsToday;
  if (doneToday >= POSTS_PER_DAY) {
    console.log(`Quota du jour atteint : ${doneToday}/${POSTS_PER_DAY}.`);
    return;
  }

  // 1. Article de blog non encore partagé (priorité) — sauf en mode "books"
  if (SHARE !== "books") {
    const post = await prisma.post.findFirst({
      where: { isPublished: true, fbPostedAt: null, language: LOCALE }, // articles anglais seulement
      orderBy: { publishedAt: "desc" },
    });
    if (post) {
      const link = `${SITE_URL}${localizePath(LOCALE, `/blog/${post.slug}`)}`;
      const msg = `📝 ${post.title}${post.excerpt ? `\n\n${post.excerpt}` : ""}\n\n👉 Read it on our blog:\n${link}`;
      const fbId = await share(msg, link, post.coverImage);
      if (!fbId) return;
      if (!DRY_RUN) await prisma.post.update({ where: { id: post.id }, data: { fbPostedAt: new Date() } });
      console.log(`✅ Article partagé : « ${post.title} » (post Facebook ${fbId})`);
      return;
    }
  }

  // 2. Un livre, dans la langue la moins servie aujourd'hui — sauf en mode "posts".
  if (SHARE !== "posts") {
    const count = (lang: string) => booksToday.find((g) => g.language === lang)?._count ?? 0;
    const langs = [...BOOK_LANGS].sort((a, b) => count(a) - count(b));
    for (const lang of langs) {
      const book = await prisma.book.findFirst({
        where: { isPublished: true, license: null, fbPostedAt: null, language: lang, coverImage: { not: null } },
        orderBy: [{ downloadCount: "desc" }, { viewCount: "desc" }, { createdAt: "asc" }],
        select: {
          id: true, slug: true, title: true, author: true, coverImage: true,
          description: true, publishedYear: true, pageCount: true, language: true,
        },
      });
      if (!book) {
        console.log(`[${lang}] Rien de nouveau à partager.`);
        continue;
      }
      const link = `${SITE_URL}${localizePath(lang, `/livre/${book.slug}`)}`;
      // Seulement un vrai résumé, dans la langue du post (pas une note de catalogue)
      const description = pageDescription(lang, book);
      // utm : Analytics distingue ces visites (l'appli Facebook les classe sinon en « Direct »)
      const msg = bookCaption({ ...book, description, author: formatAuthorName(book.author) }, lang, `${link}?utm_source=facebook&utm_medium=social`);
      const fbId = await share(msg, link, book.coverImage);
      if (!fbId) return;
      if (!DRY_RUN) await prisma.book.update({ where: { id: book.id }, data: { fbPostedAt: new Date() } });
      console.log(`✅ [${lang}] Livre partagé (${doneToday + 1}/${POSTS_PER_DAY} aujourd'hui) : « ${book.title} » (post Facebook ${fbId})`);
      return;
    }
  }

  console.log("Rien de nouveau à partager — tout a déjà été publié sur Facebook.");
}

main()
  .catch((e) => {
    console.error("Échec du partage Facebook :", e instanceof Error ? e.message : e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
