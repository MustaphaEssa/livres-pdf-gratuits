import { NextResponse } from "next/server";
import { z } from "zod";
import { adminPrisma as prisma } from "@/lib/db";
import { getSession } from "@/lib/auth-server";
import { STATUSES } from "@/lib/submissions";

export const runtime = "nodejs";

const unauthorized = () => NextResponse.json({ error: "Non autorisé" }, { status: 401 });

/** Liste des soumissions (filtrée par statut / recherche) + auteurs et éditeurs. */
export async function GET(request: Request) {
  if (!(await getSession())) return unauthorized();
  const sp = new URL(request.url).searchParams;
  const status = STATUSES.find((s) => s === sp.get("status"));
  const q = sp.get("q")?.trim();
  const contains = { contains: q ?? "", mode: "insensitive" as const };

  const [items, counts, everyone, blocks] = await Promise.all([
    prisma.submission.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(q ? { OR: [{ title: contains }, { authorName: contains }, { authorEmail: contains }, { publisherName: contains }] } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 200,
      select: {
        id: true, title: true, authorName: true, publisherName: true, authorEmail: true,
        status: true, type: true, createdAt: true,
      },
    }),
    prisma.submission.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.submission.findMany({
      orderBy: { createdAt: "desc" },
      select: { authorEmail: true, authorName: true, publisherName: true, status: true, userId: true },
    }),
    prisma.submitterBlock.findMany(),
  ]);

  // Un auteur / éditeur = une adresse email
  const people = new Map<string, { email: string; name: string; publisher: string | null; total: number; published: number; account: boolean; blocked: boolean }>();
  const blocked = new Set(blocks.map((b) => b.email));
  for (const s of everyone) {
    const p = people.get(s.authorEmail) ?? {
      email: s.authorEmail, name: s.authorName, publisher: s.publisherName,
      total: 0, published: 0, account: false, blocked: blocked.has(s.authorEmail),
    };
    p.total++;
    if (s.status === "PUBLISHED") p.published++;
    if (s.userId) p.account = true;
    people.set(s.authorEmail, p);
    blocked.delete(s.authorEmail);
  }
  // Adresses bloquées dont les soumissions ont été supprimées : toujours débloquables
  for (const email of blocked) people.set(email, { email, name: "—", publisher: null, total: 0, published: 0, account: false, blocked: true });

  return NextResponse.json({
    items,
    counts: Object.fromEntries(counts.map((c) => [c.status, c._count._all])),
    people: [...people.values()],
  });
}

/** Bloque ou débloque une adresse. */
export async function POST(request: Request) {
  if (!(await getSession())) return unauthorized();
  const body = z
    .object({ email: z.string().email(), blocked: z.boolean() })
    .safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  const { email, blocked } = body.data;
  if (blocked) await prisma.submitterBlock.upsert({ where: { email }, create: { email }, update: {} });
  else await prisma.submitterBlock.deleteMany({ where: { email } });
  return NextResponse.json({ ok: true });
}
