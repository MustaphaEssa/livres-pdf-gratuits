import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-server";
import { adminPrisma as prisma } from "@/lib/db";
import type { Device } from "@/lib/device";
import { buildSeries, isoDay, periodFrom, seriesTotal, toShares } from "@/lib/stats";
import type { ReaderStats } from "@/lib/stats-types";

export const runtime = "nodejs";

const LIVE_WINDOW = 5 * 60 * 1000;
const PROGRESS = ["Moins de 10 %", "10 à 50 %", "50 à 90 %", "Terminé (90 % et plus)"];

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { days, from, prevFrom } = periodFrom(request);
  const previous = { gte: prevFrom, lt: from };
  const liveSince = new Date(Date.now() - LIVE_WINDOW);

  const [rows, first, prevReads, readers, totals, progressRows, osRows, langRows, topRaw, liveRows, liveCount, accounts] =
    await Promise.all([
      prisma.readingSession.groupBy({ by: ["day", "device"], where: { day: { gte: from } }, _count: { _all: true } }),
      prisma.readingSession.aggregate({ _min: { day: true } }),
      prisma.readingSession.count({ where: { day: previous } }),
      prisma.$queryRaw<{ current: number; previous: number; accounts: number }[]>`
        SELECT COUNT(DISTINCT visitor) FILTER (WHERE "day" >= ${from})::int AS current,
               COUNT(DISTINCT visitor) FILTER (WHERE "day" < ${from})::int AS previous,
               COUNT(DISTINCT "userId") FILTER (WHERE "day" >= ${from})::int AS accounts
        FROM "ReadingSession"
        WHERE "day" >= ${prevFrom}`,
      prisma.$queryRaw<{ seconds: number; pages: number; anonymous: number }[]>`
        SELECT COALESCE(SUM(seconds), 0)::int AS seconds,
               COALESCE(SUM("pagesRead"), 0)::int AS pages,
               COUNT(*) FILTER (WHERE "userId" IS NULL)::int AS anonymous
        FROM "ReadingSession"
        WHERE "day" >= ${from}`,
      // Avancement atteint dans le livre (séances dont le nombre de pages est connu)
      prisma.$queryRaw<{ bucket: number; count: number }[]>`
        SELECT CASE WHEN "maxPage"::float / total >= 0.9 THEN 3
                    WHEN "maxPage"::float / total >= 0.5 THEN 2
                    WHEN "maxPage"::float / total >= 0.1 THEN 1
                    ELSE 0 END AS bucket,
               COUNT(*)::int AS count
        FROM "ReadingSession"
        WHERE "day" >= ${from} AND total > 0
        GROUP BY 1`,
      prisma.readingSession.groupBy({ by: ["os"], where: { day: { gte: from } }, _count: { _all: true } }),
      prisma.readingSession.groupBy({ by: ["language"], where: { day: { gte: from } }, _count: { _all: true } }),
      prisma.$queryRaw<{ bookId: string; reads: number; seconds: number; progress: number | null }[]>`
        SELECT "bookId", COUNT(*)::int AS reads, SUM(seconds)::int AS seconds,
               (AVG(LEAST(1.0, "maxPage"::float / NULLIF(total, 0))) * 100)::float AS progress
        FROM "ReadingSession"
        WHERE "day" >= ${from}
        GROUP BY "bookId"
        ORDER BY reads DESC, seconds DESC
        LIMIT 10`,
      prisma.readingSession.findMany({
        where: { lastSeenAt: { gte: liveSince } },
        orderBy: { lastSeenAt: "desc" },
        take: 10,
        include: { book: { select: { title: true, slug: true } } },
      }),
      prisma.readingSession.findMany({
        where: { lastSeenAt: { gte: liveSince } },
        distinct: ["visitor"],
        select: { visitor: true },
      }),
      // Comptes actifs sur la période (leurs compteurs de livres couvrent tout leur historique)
      prisma.$queryRaw<
        {
          id: string;
          name: string;
          email: string;
          inProgress: number;
          finished: number;
          lastReadAt: Date;
          lastBook: string;
          lastPage: number;
          lastTotal: number;
        }[]
      >`
        SELECT u.id, u.name, u.email,
               COUNT(*) FILTER (WHERE r.total = 0 OR r.page < r.total)::int AS "inProgress",
               COUNT(*) FILTER (WHERE r.total > 0 AND r.page >= r.total)::int AS finished,
               MAX(r."readAt") AS "lastReadAt",
               (ARRAY_AGG(b.title ORDER BY r."readAt" DESC))[1] AS "lastBook",
               (ARRAY_AGG(r.page ORDER BY r."readAt" DESC))[1] AS "lastPage",
               (ARRAY_AGG(r.total ORDER BY r."readAt" DESC))[1] AS "lastTotal"
        FROM "ReadingProgress" r
        JOIN "User" u ON u.id = r."userId"
        JOIN "Book" b ON b.id = r."bookId"
        GROUP BY u.id
        HAVING MAX(r."readAt") >= ${from}
        ORDER BY "lastReadAt" DESC
        LIMIT 50`,
    ]);

  const series = buildSeries(
    from,
    days,
    rows.map((r) => ({ day: isoDay(r.day), device: r.device, count: r._count._all }))
  );
  const comparable = !!first._min.day && first._min.day <= prevFrom;

  const topInfo = await prisma.book.findMany({
    where: { id: { in: topRaw.map((t) => t.bookId) } },
    select: { id: true, slug: true, title: true, author: true },
  });
  const infoById = new Map(topInfo.map((b) => [b.id, b]));
  const progressCounts = new Map(progressRows.map((r) => [Number(r.bucket), r.count]));

  const stats: ReaderStats = {
    days,
    trackedSince: first._min.day ? isoDay(first._min.day) : null,
    now: liveCount.length,
    live: liveRows.map((r) => ({
      id: r.id,
      title: r.book.title,
      slug: r.book.slug,
      page: r.maxPage,
      total: r.total,
      device: r.device as Device,
      lastSeenAt: r.lastSeenAt.toISOString(),
    })),
    period: {
      reads: { total: seriesTotal(series), previous: comparable ? prevReads : null },
      readers: { total: readers[0]?.current ?? 0, previous: comparable ? (readers[0]?.previous ?? 0) : null },
      seconds: totals[0]?.seconds ?? 0,
      pages: totals[0]?.pages ?? 0,
      finished: progressCounts.get(3) ?? 0,
      signedIn: readers[0]?.accounts ?? 0,
      anonymousReads: totals[0]?.anonymous ?? 0,
    },
    series,
    progress: PROGRESS.map((name, i) => ({ name, count: progressCounts.get(i) ?? 0 })),
    systems: toShares(osRows.map((r) => ({ name: r.os ?? "Inconnu", count: r._count._all }))),
    languages: toShares(langRows.map((r) => ({ name: r.language ?? "?", count: r._count._all }))),
    topBooks: topRaw.flatMap((t) => {
      const info = infoById.get(t.bookId);
      return info ? [{ ...info, reads: t.reads, seconds: t.seconds, avgProgress: t.progress }] : [];
    }),
    accounts: accounts.map((a) => ({ ...a, lastReadAt: a.lastReadAt.toISOString() })),
  };

  return NextResponse.json(stats);
}
