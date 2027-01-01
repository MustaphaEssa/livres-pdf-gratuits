import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000).ok) {
    return NextResponse.json({ error: "Trop de messages" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Champ invisible : seul un robot le remplit
  if (text(body?.website, 200)) return NextResponse.json({ ok: true });

  const data = {
    name: text(body?.name, 100),
    email: text(body?.email, 200),
    subject: text(body?.subject, 200),
    message: text(body?.message, 5000),
  };
  if (!data.name || !data.subject || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Champs invalides" }, { status: 400 });
  }

  await prisma.contactMessage.create({ data: { ...data, ipAddress: ip } });
  return NextResponse.json({ ok: true });
}
