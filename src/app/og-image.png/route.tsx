import { ImageResponse } from "next/og";
import prisma from "@/lib/db";
import { fetchImageData, OG_SIZE } from "@/lib/og";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const runtime = "nodejs";
export const revalidate = 86400;

// Couvertures éditoriales soignées (titre lisible, charte du site) : meilleur rendu en vignette
// que les scans bruts de livres anciens.
const CLASSICS = [
  "madame-bovary-moeurs-de-province-cavec-une-preface-par-adolphe-gondry",
  "alice-s-adventures-in-wonderland-lewis-carroll",
  "the-wonderful-wizard-of-oz",
  "pride-and-prejudice-jane-austen",
  "the-man-who-laughs",
];

// Image Open Graph par défaut du site (/og-image.png), référencée par le layout et utilisée
// comme vignette de l'accueil : une étagère de couvertures de livres populaires.
export async function GET() {
  let covers: string[] = [];
  try {
    const rows = await prisma.book.findMany({
      where: { isPublished: true, coverImage: { not: null }, slug: { in: CLASSICS } },
      select: { slug: true, coverImage: true },
    });
    // Ordre voulu (et non celui de la base)
    const books = CLASSICS.map((slug) => rows.find((r) => r.slug === slug)).filter((b) => !!b) as typeof rows;
    const urls = books
      .map((b) => b.coverImage!)
      .filter((u) => /\.(jpe?g|png)(\?|$)/i.test(u))
      .map((u) => (u.startsWith("http") ? u : `${SITE_URL}${u}`));
    const data = await Promise.all(urls.map((u) => fetchImageData(u)));
    covers = data.filter((d): d is string => !!d).slice(0, 5);
  } catch (e) {
    console.error("og-image: couvertures indisponibles", e);
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f1e7",
          color: "#1d1a16",
          padding: "52px 64px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 34, color: "#b4532a" }}>{SITE_NAME}</div>
          <div
            style={{
              display: "flex",
              background: "#b4532a",
              color: "#fff",
              fontSize: 26,
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            PDF · EPUB · Audio
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
          {covers.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt=""
              width={196}
              height={294}
              style={{
                objectFit: "cover",
                borderRadius: 6,
                boxShadow: "0 14px 30px rgba(0,0,0,.28)",
                marginTop: i % 2 ? 18 : 0,
              }}
            />
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 44, justifyContent: "center" }}>
          Free PDF books — Livres PDF gratuits
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    }
  );
}
