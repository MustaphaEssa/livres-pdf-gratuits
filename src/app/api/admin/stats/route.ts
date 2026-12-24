import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-server";
import { adminPrisma as prisma } from "@/lib/db";
import { browserFromUA, deviceFromUA, mobileOsFromUA, osFromUA, type MobileOs } from "@/lib/device";
import { buildSeries, isoDay, mobileBreakdown, periodFrom, periodTotals, seriesTotal, toShares, type MobileEntry } from "@/lib/stats";
import type { DashboardStats, FileErrorRow, Metric } from "@/lib/stats-types";
import type { MeasureEvent } from "@/lib/measure-events";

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
    viewOsRows,
    firstViewOs,
    readOsRows,
    measureRows,
    firstBanner,
    firstPwa,
    errorRows,
    errorTotal,
    firstDownload,
    ignoredDownloads,
    firstIgnored,
    viewDays,
    readDays,
    downloadDays,
  ] = await Promise.all([
    prisma.book.count(),
    prisma.user.count(),
    prisma.post.count(),
    prisma.book.aggregate({ _sum: { downloadCount: true, viewCount: true } }),
    prisma.review.count({ where: { isApproved: false } }),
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
    // Détail iOS / Android : vues (compteurs « view:… ») et lectures
    prisma.dailyStat.findMany({ where: { metric: { startsWith: "view:" }, day: { gte: from } } }),
    prisma.dailyStat.aggregate({ where: { metric: { startsWith: "view:" } }, _min: { day: true } }),
    prisma.readingSession.groupBy({
      by: ["device", "os"],
      where: { day: { gte: from }, device: { in: ["mobile", "tablet"] } },
      _count: { _all: true },
    }),
    // Bandeaux d'installation et écran d'accueil
    prisma.dailyStat.groupBy({
      by: ["metric"],
      where: {
        day: { gte: from },
        OR: [{ metric: { startsWith: "banner:" } }, { metric: { startsWith: "ios-banner:" } }, { metric: { startsWith: "pwa:" } }],
      },
      _sum: { count: true },
    }),
    prisma.dailyStat.aggregate({ where: { metric: { startsWith: "banner:" } }, _min: { day: true } }),
    prisma.dailyStat.aggregate({
      where: { OR: [{ metric: { startsWith: "ios-banner:" } }, { metric: { startsWith: "pwa:" } }] },
      _min: { day: true },
    }),
    prisma.fileError.findMany({
      orderBy: { lastAt: "desc" },
      take: 20,
      include: { book: { select: { title: true, slug: true } } },
    }),
    prisma.fileError.count(),
    prisma.download.aggregate({ _min: { createdAt: true } }),
    // Filtre anti-robots : demandes écartées, et premier jour où il a agi
    prisma.dailyStat.aggregate({ where: { metric: "dl:ignored", day: { gte: from } }, _sum: { count: true } }),
    prisma.dailyStat.aggregate({ where: { metric: "dl:ignored" }, _min: { day: true } }),
    // Totaux par jour depuis le début : tableau de comparaison des périodes
    prisma.dailyStat.groupBy({ by: ["day"], where: { metric: "view" }, _sum: { count: true } }),
    prisma.readingSession.groupBy({ by: ["day"], _count: { _all: true } }),
    prisma.$queryRaw<{ day: string; count: number }[]>`
      SELECT to_char("createdAt", 'YYYY-MM-DD') AS day, COUNT(*)::int AS count
      FROM "Download"
      GROUP BY 1`,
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

  const mobileEntries: MobileEntry[] = [
    ...viewOsRows.map((r) => ({
      device: r.device,
      os: r.metric.slice("view:".length) as MobileOs,
      metric: "views" as const,
      count: r.count,
    })),
    // Les vues de l'application sont déjà comptées sous l'appareil « app »
    ...views
      .filter((v) => v.device === "app" && v.day >= isoDay(from))
      .map((v) => ({ device: "app", os: "android" as const, metric: "views" as const, count: v.count })),
    ...readOsRows.map((r) => ({
      device: r.device,
      os: r.os === "Android" ? ("android" as const) : r.os === "iOS" ? ("ios" as const) : ("other" as const),
      metric: "reads" as const,
      count: r._count._all,
    })),
    ...downloads.map((d) => ({ device: d.device, os: mobileOsFromUA(d.ua), metric: "downloads" as const, count: d.count })),
  ];

  const measured = (metric: MeasureEvent | "pwa:ios" | "pwa:android") =>
    measureRows.find((r) => r.metric === metric)?._sum.count ?? 0;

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
    days,
    period: {
      views: metric(seriesTotal(viewSeries), prevViews, viewsOk),
      reads: metric(seriesTotal(readSeries), prevReads, readsOk),
      readers: metric(readers[0]?.current ?? 0, readers[0]?.previous ?? 0, readsOk),
      // Pas de comparaison avec une période d'avant le filtre : elle compte des robots
      downloads: metric(
        seriesTotal(downloadSeries),
        prevDownloads,
        comparable(firstDownload._min.createdAt) && (!firstIgnored._min.day || firstIgnored._min.day <= prevFrom)
      ),
      newUsers: metric(newUsers, prevUsers),
    },
    series: { views: viewSeries, reads: readSeries, downloads: downloadSeries },
    comparison: {
      views: periodTotals(viewDays.map((r) => ({ day: isoDay(r.day), count: r._sum.count ?? 0 }))),
      reads: periodTotals(readDays.map((r) => ({ day: isoDay(r.day), count: r._count._all }))),
      downloads: periodTotals(downloadDays),
    },
    trackedSince: {
      views: firstView._min.day ? isoDay(firstView._min.day) : null,
      reads: firstRead._min.day ? isoDay(firstRead._min.day) : null,
      downloads: firstDownload._min.createdAt ? isoDay(firstDownload._min.createdAt) : null,
    },
    mobile: {
      rows: mobileBreakdown(mobileEntries),
      viewsSince: firstViewOs._min.day ? isoDay(firstViewOs._min.day) : null,
    },
    banner: {
      enabled: process.env.NEXT_PUBLIC_ANDROID_APP_LIVE === "1",
      since: firstBanner._min.day ? isoDay(firstBanner._min.day) : null,
      shown: measured("banner:shown"),
      install: measured("banner:install"),
      dismiss: measured("banner:dismiss"),
    },
    homeScreen: {
      since: firstPwa._min.day ? isoDay(firstPwa._min.day) : null,
      iosOpens: measured("pwa:ios"),
      androidOpens: measured("pwa:android"),
      hintShown: measured("ios-banner:shown"),
      hintDismissed: measured("ios-banner:dismiss"),
    },
    downloadFilter: {
      since: firstIgnored._min.day ? isoDay(firstIgnored._min.day) : null,
      ignored: ignoredDownloads._sum.count ?? 0,
    },
    fileErrors: {
      total: errorTotal,
      rows: errorRows.map((r) => ({
        id: r.id,
        bookId: r.bookId,
        title: r.book.title,
        slug: r.book.slug,
        kind: r.kind as FileErrorRow["kind"],
        reason: r.reason as FileErrorRow["reason"],
        count: r.count,
        lastAt: r.lastAt.toISOString(),
      })),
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
