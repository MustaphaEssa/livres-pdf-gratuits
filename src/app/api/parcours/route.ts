import { NextResponse } from "next/server";
import { STUDY_PATHS } from "@/content/study-paths";
import prisma from "@/lib/db";
import { getUserSession } from "@/lib/user-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const findPath = (slug: unknown) => Object.values(STUDY_PATHS).find((p) => p.bookSlug === slug);
const unauthorized = () => NextResponse.json({ authenticated: false }, { status: 401 });

/** Avancement du parcours ?slug= pour l'élève connecté. */
export async function GET(request: Request) {
  const session = await getUserSession();
  if (!session) return unauthorized();
  const path = findPath(new URL(request.url).searchParams.get("slug"));
  if (!path) return NextResponse.json({ error: "Parcours inconnu" }, { status: 404 });
  const row = await prisma.studyProgress.findUnique({
    where: { userId_slug: { userId: session.sub, slug: path.bookSlug } },
  });
  return NextResponse.json({
    uid: session.sub,
    saved: row && { date: row.examDate, done: row.done, parts: row.parts, best: row.best, at: row.savedAt.getTime() },
  });
}

/** Enregistre { slug, uid, saved } ; une version plus récente déjà enregistrée est conservée. */
export async function POST(request: Request) {
  const session = await getUserSession();
  if (!session) return unauthorized();
  const body = await request.json().catch(() => null);
  const path = findPath(body?.slug);
  const s = body?.saved;
  // uid différent : la session a changé depuis l'ouverture de la page
  if (!path || !s || body.uid !== session.sub) return NextResponse.json({ error: "Requête invalide" }, { status: 400 });

  const units = path.chapterPages.length;
  const done = Array.isArray(s.done)
    ? [...new Set<string>(s.done)].filter((k) => {
        const n = /^c(\d+)$/.exec(String(k))?.[1];
        return n ? Number(n) < units : // chapitres numérotés à partir de 0
           /^r-(quiz|citations|oral|all)$/.test(String(k));
      })
    : [];
  const parts = Array.isArray(s.parts)
    ? [...new Set<number>(s.parts)].filter((n) => Number.isInteger(n) && n >= 0 && n < path.parts.length)
    : [];
  const best = Number.isInteger(s.best) && s.best >= 0 && s.best <= path.quiz.length ? (s.best as number) : null;
  const examDate = typeof s.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.date) ? s.date : null;
  const at = Number.isFinite(s.at) ? Math.max(1, Math.min(Math.floor(s.at), Date.now())) : Date.now();

  const where = { userId_slug: { userId: session.sub, slug: path.bookSlug } };
  const prev = await prisma.studyProgress.findUnique({ where, select: { savedAt: true } });
  if (prev && prev.savedAt.getTime() > at) return NextResponse.json({ saved: false });
  const data = { examDate, done, parts, best, savedAt: new Date(at) };
  await prisma.studyProgress.upsert({
    where,
    create: { userId: session.sub, slug: path.bookSlug, ...data },
    update: data,
  });
  return NextResponse.json({ saved: true });
}
