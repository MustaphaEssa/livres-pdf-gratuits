import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { localizePath } from "@/i18n/config";
import { formatAuthorName } from "@/lib/utils";
import { PINTEREST_RSS_ID, SOCIAL_TEXT, pinDescription, pinTitle, type SocialLang } from "@/lib/social-text";
import { pageDescription } from "@/lib/book-description";

export const dynamic = "force-dynamic";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://livrespdfgratuits.com";
const ITEMS = 30;

const xml = (s: string) =>
  s
    // Caractères interdits en XML : un seul rendrait tout le flux illisible
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * /pinterest/fr.xml et /pinterest/en.xml : flux RSS que Pinterest transforme en épingles
 * (Paramètres → Créer des épingles en masse → Publication automatique). Les livres y sont
 * ajoutés au rythme de scripts/social-post.ts (PINTEREST_VIA_RSS=1), un élément = une épingle.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const lang = file.replace(/\.xml$/, "");
  if (!file.endsWith(".xml") || !Object.hasOwn(SOCIAL_TEXT, lang)) return new NextResponse("Introuvable", { status: 404 });
  const locale = lang as SocialLang;

  const shares = await prisma.socialShare.findMany({
    where: { network: "pinterest", externalId: PINTEREST_RSS_ID, book: { language: locale, isPublished: true } },
    orderBy: { sharedAt: "desc" },
    take: ITEMS,
    select: { sharedAt: true, book: { select: { slug: true, title: true, author: true, description: true, language: true, pdfUrl: true, epubUrl: true } },
    },
  });
  const items = shares.map(({ sharedAt, book }) => {
    const link = xml(`${SITE_URL}${localizePath(locale, `/livre/${book.slug}`)}`);
    const pin = { ...book, author: formatAuthorName(book.author), description: pageDescription(locale, book) };
    return `<item>
<title>${xml(pinTitle(locale, pin))}</title>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
<description>${xml(pinDescription(locale, pin))}</description>
<pubDate>${sharedAt.toUTCString()}</pubDate>
<media:content url="${xml(`${SITE_URL}/social/pinterest/${book.slug}.jpg`)}" medium="image" type="image/jpeg" width="1000" height="1500"/>
</item>`;
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>${xml(new URL(SITE_URL).host)}</title>
<link>${xml(`${SITE_URL}${localizePath(locale, "/")}`)}</link>
<description>${locale === "fr" ? "Livres gratuits du domaine public" : "Free public domain books"}</description>
<language>${locale}</language>
${items.join("\n")}
</channel>
</rss>`;
  return new NextResponse(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=600",
      "X-Robots-Tag": "noindex",
    },
  });
}
