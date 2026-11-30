import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-server";
import prisma from "@/lib/db";
import { browserFromUA, deviceFromUA, osFromUA } from "@/lib/device";
import { buildSeries, isoDay, periodFrom, seriesTotal, toShares } from "@/lib/stats";
import type { DashboardStats, Metric } from "@/lib/stats-types";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { days, from, prevFrom } = periodFrom(request);
  const previous = { gte: prevFrom, lt: from };

  const [
    books,
    users,
    posts,
    agg,
    pendingReviews,
    recentReviewsRaw,
    recentBooks,
    downloadRows,
    prevDownloads,
    topRaw,
    languageRows,
    viewRows,
    firstView,
    readRows,
    firstRead,
    prevReads,
    readers,
    newUsers,
    prevUsers,
  ] = await Promise.all([
    prisma.book.count(),
    prisma.user.count(),
    prisma.post.count(),
    prisma.book.aggregate({ _sum: { downloadCount: true, viewCount: true } }),
    prisma.review.count({ where: { isApproved: false } }),
    prisma.review.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { book: { select: { title: true } } },
    }),
    prisma.book.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, slug: true, title: true, author: true, isPublished: true },
    }),
    // Téléchargements par jour et par navigateur : l'appareil, le système et le
    // navigateur se déduisent du User-Agent (y compris pour l'historique).
    // ("createdAt" est stocké en UTC sans fuseau : to_char évite tout décalage)
    prisma.$queryRaw<{ day: string; ua: string | null; count: number }[]>`
      SELECT to_char("createdAt", 'YYYY-MM-DD') AS day, "userAgent" AS ua, COUNT(*)::int AS count
      FROM "Download"
      WHERE "createdAt" >= ${from}
      GROUP BY 1, 2`,
    prisma.download.count({ where: { createdAt: previous } }),
    prisma.download.groupBy({
      by: ["bookId"],
      where: { createdAt: { gte: from } },
      _count: { _all: true },
      orderBy: { _count: { bookId: "desc" } },
      take: 8,
    }),
    prisma.$queryRaw<{ name: string; count: number }[]>`
      SELECT b."language" AS name, COUNT(*)::int AS count
      FROM "Download" d JOIN "Book" b ON b.id = d."bookId"
      WHERE d."createdAt" >= ${from}
      GROUP BY 1`,
    prisma.dailyStat.findMany({ where: { metric: "view", day: { gte: prevFrom } } }),
    prisma.dailyStat.aggregate({ where: { metric: "view" }, _min: { day: true } }),
    prisma.readingSession.groupBy({
      by: ["day", "device"],
      where: { day: { gte: from } },
      _count: { _all: true },
    }),
    prisma.readingSession.aggregate({ _min: { day: true } }),
    prisma.readingSession.count({ where: { day: previous } }),
    // Lecteurs différents par jour (l'empreinte change chaque jour)
    prisma.$queryRaw<{ current: number; previous: number }[]>`
      SELECT COUNT(DISTINCT visitor) FILTER (WHERE "day" >= ${from})::int AS current,
             COUNT(DISTINCT visitor) FILTER (WHERE "day" < ${from})::int AS previous
      FROM "ReadingSession"
      WHERE "day" >= ${prevFrom}`,
    prisma.user.count({ where: { createdAt: { gte: from } } }),
    prisma.user.count({ where: { createdAt: previous } }),
  ]);

  const downloads = downloadRows.map((r) => ({ ...r, device: deviceFromUA(r.ua) }));
  const downloadSeries = buildSeries(from, days, downloads);
  const views = viewRows.map((r) => ({ day: isoDay(r.day), device: r.device, count: r.count }));
  const viewSeries = buildSeries(from, days, views.filter((v) => v.day >= isoDay(from)));
  const readSeries = buildSeries(
    from,
    days,
    readRows.map((r) => ({ day: isoDay(r.day), device: r.device, count: r._count._all }))
  );

  // Une comparaison n'a de sens que si la mesure couvrait toute la période précédente
  const comparable = (first: Date | null) => !!first && first <= prevFrom;
  const metric = (total: number, prev: number, ok = true): Metric => ({ total, previous: ok ? prev : null });
  const viewsOk = comparable(firstView._min.day);
  const readsOk = comparable(firstRead._min.day);
  const prevViews = views.filter((v) => v.day < isoDay(from)).reduce((s, v) => s + v.count, 0);

  const topInfo = await prisma.book.findMany({
    where: { id: { in: topRaw.map((t) => t.bookId) } },
    select: { id: true, slug: true, title: true, author: true },
  });
  const infoById = new Map(topInfo.map((b) => [b.id, b]));

  const stats: DashboardStats = {
    books,
    users,
    posts,
    downloadsTotal: agg._sum.downloadCount ?? 0,
    viewsTotal: agg._sum.viewCount ?? 0,
    pendingReviews,
    recentBooks,
    recentReviews: recentReviewsRaw.map((r) => ({
      id: r.id,
      bookTitle: r.book.title,
      name: r.name ?? "Anonyme",
      rating: r.rating,
      comment: r.comment ?? "",
      createdAt: r.createdAt.toISOString(),
    })),
    days,
    period: {
      views: metric(seriesTotal(viewSeries), prevViews, viewsOk),
      reads: metric(seriesTotal(readSeries), prevReads, readsOk),
      readers: metric(readers[0]?.current ?? 0, readers[0]?.previous ?? 0, readsOk),
      downloads: metric(seriesTotal(downloadSeries), prevDownloads),
      newUsers: metric(newUsers, prevUsers),
    },
    series: { views: viewSeries, reads: readSeries, downloads: downloadSeries },
    trackedSince: {
      views: firstView._min.day ? isoDay(firstView._min.day) : null,
      reads: firstRead._min.day ? isoDay(firstRead._min.day) : null,
    },
    systems: toShares(downloads.map((d) => ({ name: osFromUA(d.ua), count: d.count }))),
    browsers: toShares(downloads.map((d) => ({ name: browserFromUA(d.ua), count: d.count }))),
    languages: toShares(languageRows),
    topBooks: topRaw.flatMap((t) => {
      const info = infoById.get(t.bookId);
      return info ? [{ ...info, count: t._count._all }] : [];
    }),
  };

  return NextResponse.json(stats);
}
