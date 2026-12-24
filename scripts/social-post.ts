/**
 * Partage automatique de livres sur Instagram, Pinterest et TikTok, sur le principe de
 * scripts/facebook-post.ts (qui reste inchangé).
 *
 * À chaque passage, au plus UN livre par réseau : le plus populaire pas encore partagé sur
 * ce réseau, dans la langue la moins servie du jour. Les publications sont espacées pour
 * répartir le quota quotidien sur 24 h. Un réseau sans identifiants est simplement ignoré.
 *
 * Cron conseillé (toutes les 2 h, décalé de Facebook) :
 *   30 0-22/2 * * * cd /chemin/du/site && ./node_modules/.bin/tsx scripts/social-post.ts
 *
 * Variables : voir .env.example et docs/partage-social.md.
 * Mode test, sans identifiants ni publication : SOCIAL_DRY_RUN=1
 * Essai TikTok avec les images (2 FR, 1 EN) : ajouter SOCIAL_DRY_DIR=<dossier>
 */
import { prisma } from "../src/lib/db"; // titres courts quand ils existent
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { formatAuthorName } from "../src/lib/utils";
import { localizePath } from "../src/i18n/config";
import { PINTEREST_RSS_ID, SOCIAL_TEXT, pinAlt, pinDescription, pinTitle, type PinBook } from "../src/lib/social-text";
import { pageDescription } from "../src/lib/book-description";
import { KNOWN_AUTHORS, TIKTOK_WEIGHT, cleanTitle, renderSlide, slideCount, tiktokCaption, tiktokEligible, type TikTokBook, type TikTokLang } from "../src/lib/tiktok";
import { accessToken, hasTokens, OAUTH_VARS } from "./social/oauth";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com";
const SITE_NAME = new URL(SITE_URL).host;
const DRY_RUN = process.env.SOCIAL_DRY_RUN === "1";
const DRY_DIR = DRY_RUN ? process.env.SOCIAL_DRY_DIR : undefined;
const HOUR = 60 * 60 * 1000;

// Pinterest lit lui-même /pinterest/<langue>.xml : ni application approuvée ni jeton
const PINTEREST_VIA_RSS = process.env.PINTEREST_VIA_RSS === "1";

type Network = "instagram" | "pinterest" | "tiktok";

const TEXT = SOCIAL_TEXT;
type Lang = keyof typeof TEXT;

interface Item {
  title: string;
  author: string;
  lang: Lang;
  link: string; // fiche du livre dans sa langue
  image: string; // JPEG au format du réseau
  pin: PinBook; // titre, description et texte alternatif Pinterest
  tiktok?: { title: string; caption: string; images: string[] };
}

const cut = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

const caption = (item: Item) =>
  `📖 ${item.title}\n\n${TEXT[item.lang].pitch(item.author)}\n${TEXT[item.lang].bio}\n\n${TEXT[item.lang].tags}`;

async function jsonOf(res: Response): Promise<Record<string, any>> {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { message: text.slice(0, 200) };
  }
}

// ---------------------------------------------------------------- Instagram
// Deux temps : création d'un « conteneur » à partir de l'image, puis publication.
async function publishInstagram(item: Item): Promise<string> {
  const graph = `https://graph.facebook.com/${process.env.FACEBOOK_GRAPH_VERSION || "v21.0"}`;
  const token = (process.env.INSTAGRAM_TOKEN || process.env.FACEBOOK_PAGE_TOKEN) as string;
  const user = process.env.INSTAGRAM_USER_ID as string;
  const call = async (url: string, params?: Record<string, string>) => {
    const res = await fetch(
      params ? url : `${url}&access_token=${encodeURIComponent(token)}`,
      params ? { method: "POST", body: new URLSearchParams({ ...params, access_token: token }) } : undefined
    );
    const data = await jsonOf(res);
    if (!res.ok || data.error) throw new Error(JSON.stringify(data.error ?? data));
    return data;
  };

  const container = await call(`${graph}/${user}/media`, { image_url: item.image, caption: cut(caption(item), 2200) });
  for (let attempt = 0; ; attempt++) {
    const { status_code: status } = await call(`${graph}/${container.id}?fields=status_code`);
    if (status === "FINISHED") break;
    if (status !== "IN_PROGRESS" || attempt >= 11) throw new Error(`image non prête (${status})`);
    await new Promise((r) => setTimeout(r, Number(process.env.SOCIAL_POLL_MS) || 5000));
  }
  return (await call(`${graph}/${user}/media_publish`, { creation_id: container.id })).id;
}

// ---------------------------------------------------------------- Pinterest
async function publishPinterest(item: Item): Promise<string> {
  const api = process.env.PINTEREST_API_URL || "https://api.pinterest.com/v5";
  const res = await fetch(`${api}/pins`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await accessToken("pinterest")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      board_id: process.env.PINTEREST_BOARD_ID,
      title: pinTitle(item.lang, item.pin),
      description: pinDescription(item.lang, item.pin),
      alt_text: pinAlt(item.lang, item.pin),
      link: item.link,
      media_source: { source_type: "image_url", url: item.image },
    }),
  });
  const data = await jsonOf(res);
  if (!res.ok || !data.id) throw new Error(`${res.status} ${data.message ?? JSON.stringify(data)}`);
  return data.id;
}

// ---------------------------------------------------------------- TikTok
// Envoi en brouillon (MEDIA_UPLOAD) : TikTok notifie le compte, la publication se termine
// dans l'application. La publication directe exige un audit de l'application par TikTok.
async function publishTikTok(item: Item): Promise<string> {
  const res = await fetch("https://open.tiktokapis.com/v2/post/publish/content/init/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await accessToken("tiktok")}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify({
      post_info: { title: cut(item.tiktok!.title, 90), description: cut(item.tiktok!.caption, 4000) },
      source_info: { source: "PULL_FROM_URL", photo_cover_index: 0, photo_images: item.tiktok!.images },
      post_mode: "MEDIA_UPLOAD",
      media_type: "PHOTO",
    }),
  });
  const data = await jsonOf(res);
  if (!res.ok || data.error?.code !== "ok") {
    throw new Error(`${res.status} ${data.error?.code ?? ""} ${data.error?.message ?? data.message ?? ""}`);
  }
  return data.data.publish_id;
}

const NETWORKS: Record<
  Network,
  { perDay: number; langs: string; missing: () => string[]; publish: (item: Item) => Promise<string> }
> = {
  instagram: {
    perDay: 2,
    langs: "en",
    missing: () => [
      ...(process.env.INSTAGRAM_USER_ID ? [] : ["INSTAGRAM_USER_ID"]),
      ...(process.env.INSTAGRAM_TOKEN || process.env.FACEBOOK_PAGE_TOKEN ? [] : ["INSTAGRAM_TOKEN"]),
    ],
    publish: publishInstagram,
  },
  pinterest: {
    perDay: 6,
    langs: "en,fr",
    missing: () => PINTEREST_VIA_RSS ? [] : [
      ...[...OAUTH_VARS.pinterest, "PINTEREST_BOARD_ID"].filter((v) => !process.env[v]),
      ...(hasTokens("pinterest") ? [] : ["connexion (social-auth.ts pinterest)"]),
    ],
    publish: PINTEREST_VIA_RSS ? async () => PINTEREST_RSS_ID : publishPinterest,
  },
  tiktok: {
    perDay: 2, // TikTok limite les brouillons en attente à 5 par 24 h
    langs: "fr,en",
    missing: () => [
      ...OAUTH_VARS.tiktok.filter((v) => !process.env[v]),
      ...(hasTokens("tiktok") ? [] : ["connexion (social-auth.ts tiktok)"]),
    ],
    publish: publishTikTok,
  },
};

// Quelques fiches sont étiquetées « fr » ou « en » avec un titre en cyrillique, arabe… :
// on ne les publie pas sous un texte français ou anglais.
function latinTitle(title: string) {
  const letters = title.match(/\p{L}/gu) ?? [];
  const latin = title.match(/\p{Script=Latin}/gu) ?? [];
  return letters.length > 0 && latin.length / letters.length >= 0.8;
}

async function reachable(url: string) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    return res.ok && (res.headers.get("content-type") ?? "").startsWith("image/");
  } catch {
    return false;
  }
}

/** Essai à blanc : écrit les images et la légende d'un livre dans SOCIAL_DRY_DIR. */
async function preview(lang: TikTokLang, book: TikTokBook & { coverImage?: string | null }) {
  const cover = await readFile(path.join(process.cwd(), "public", (book.coverImage ?? "").replace(/^\/+/, "")));
  const count = slideCount(lang, book);
  for (let n = 1; n <= (count === 1 ? 0 : count); n++) {
    await writeFile(path.join(DRY_DIR!, `${lang}-${book.slug.slice(0, 40)}-${n}.jpg`), await renderSlide(n, lang, book, cover));
  }
  console.log(`--- [test tiktok/${lang}] ${book.slug} (${count} image(s)) ---\n${tiktokCaption(lang, book)}\n`);
}

async function shareOn(network: Network) {
  const def = NETWORKS[network];
  const prefix = network.toUpperCase();
  const perDay = Math.max(0, Number(process.env[`${prefix}_PER_DAY`] ?? def.perDay) || 0);
  const langs = (process.env[`${prefix}_LANGS`] || def.langs)
    .split(",")
    .map((l) => l.trim().toLowerCase())
    .filter((l): l is Lang => l in TEXT);
  if (!perDay || !langs.length) return console.log(`[${network}] désactivé.`);

  if (!DRY_RUN) {
    const missing = def.missing();
    if (missing.length) return console.log(`[${network}] non configuré (${missing.join(", ")}).`);
  }

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const today = await prisma.socialShare.findMany({
    where: { network, sharedAt: { gte: startOfDay } },
    select: { book: { select: { language: true } } },
  });
  if (today.length >= perDay) return console.log(`[${network}] quota du jour atteint (${today.length}/${perDay}).`);
  const last = await prisma.socialShare.findFirst({ where: { network }, orderBy: { sharedAt: "desc" } });
  if (last && Date.now() - last.sharedAt.getTime() < (24 / perDay) * HOUR - HOUR / 2) {
    return console.log(`[${network}] trop tôt depuis la dernière publication.`);
  }

  const served = (lang: Lang) => today.filter((s) => s.book.language === lang).length;
  const isTikTok = network === "tiktok";
  // TikTok : 2 posts FR pour 1 EN, comptés sur les derniers envois (le quota du jour est trop petit)
  const recent = isTikTok
    ? await prisma.socialShare.findMany({
        where: { network },
        orderBy: { sharedAt: "desc" },
        take: 50,
        select: { book: { select: { language: true, title: true } } },
      })
    : [];
  const turn = (lang: Lang) =>
    isTikTok
      ? recent.slice(0, 2).filter((s) => s.book.language === lang).length / TIKTOK_WEIGHT[lang as TikTokLang]
      : served(lang);
  const already = new Set(recent.map((s) => cleanTitle(s.book.title).toLowerCase()));

  for (const lang of [...langs].sort((a, b) => turn(a) - turn(b))) {
    const candidates = await prisma.book.findMany({
      where: {
        isPublished: true,
        license: null,
        language: lang,
        coverImage: { not: null },
        socialShares: { none: { network } },
        ...(isTikTok ? { OR: KNOWN_AUTHORS.map((a) => ({ author: { contains: a, mode: "insensitive" as const } })) } : {}),
      },
      orderBy: isTikTok
        ? [{ downloadCount: "desc" }, { viewCount: "desc" }, { popularity: "desc" }]
        : [{ popularity: "desc" }, { downloadCount: "desc" }, { createdAt: "asc" }],
      take: isTikTok ? 400 : 40,
      select: {
        id: true, slug: true, title: true, author: true, description: true, language: true, pdfUrl: true, epubUrl: true,
        descriptionSource: true, coverImage: true, categories: { select: { category: { select: { name: true } } } },
      },
    });
    const usable = candidates.filter((b) => latinTitle(b.title));
    const list = isTikTok
      ? usable
          .filter((b) => tiktokEligible(b) && !already.has(cleanTitle(b.title).toLowerCase()))
          // Les livres qui ont de quoi faire un carrousel d'abord
          .sort((a, b) => slideCount(lang as TikTokLang, b) - slideCount(lang as TikTokLang, a))
      : usable;
    if (isTikTok && DRY_DIR) {
      for (const book of list.slice(0, TIKTOK_WEIGHT[lang as TikTokLang])) await preview(lang as TikTokLang, book);
      continue;
    }
    for (const book of list) {
      const item: Item = {
        title: book.title,
        author: formatAuthorName(book.author),
        lang,
        link: `${SITE_URL}${localizePath(lang, `/livre/${book.slug}`)}`,
        image: `${SITE_URL}/social/${network}/${book.slug}.jpg`,
        pin: { ...book, author: formatAuthorName(book.author), description: pageDescription(lang, book) },
      };
      if (isTikTok) {
        const count = slideCount(lang as TikTokLang, book);
        item.tiktok = {
          title: cleanTitle(book.title),
          caption: tiktokCaption(lang as TikTokLang, book),
          images: count === 1 ? [item.image] : Array.from({ length: count }, (_, i) => `${item.image}?slide=${i + 1}`),
        };
        item.image = item.tiktok.images[0];
      }
      if (DRY_RUN) {
        console.log(`--- [test ${network}] ---\n${item.tiktok?.caption ?? caption(item)}\n\nlien : ${item.link}\nimage : ${item.tiktok?.images.join("\n        ") ?? item.image}`);
        return;
      }
      // Couverture absente ou illisible : livre suivant, sans bloquer les prochains passages
      if (!(await reachable(item.image))) {
        console.warn(`[${network}] image indisponible, livre ignoré : ${book.slug}`);
        continue;
      }
      const externalId = await def.publish(item);
      await prisma.socialShare.create({ data: { bookId: book.id, network, externalId } });
      console.log(
        `✅ [${network}/${lang}] ${network === "tiktok" ? "Brouillon envoyé" : "Livre publié"} ` +
          `(${today.length + 1}/${perDay} aujourd'hui) : « ${book.title} » (${externalId})`
      );
      return;
    }
  }
  console.log(`[${network}] rien de nouveau à partager.`);
}

async function main() {
  const wanted = (process.env.SOCIAL_NETWORKS || "instagram,pinterest,tiktok")
    .split(",")
    .map((n) => n.trim().toLowerCase())
    .filter((n): n is Network => n in NETWORKS);
  for (const network of wanted) {
    try {
      await shareOn(network); // l'échec d'un réseau n'empêche pas les autres
    } catch (e) {
      process.exitCode = 1;
      console.error(`❌ [${network}] échec :`, e instanceof Error ? e.message : e);
    }
  }
}

main()
  .catch((e) => {
    console.error("Échec du partage :", e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
