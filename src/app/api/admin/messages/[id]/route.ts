import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-server";
import { adminPrisma as prisma } from "@/lib/db";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (typeof body?.isHandled !== "boolean") {
    return NextResponse.json({ error: "Champ isHandled requis" }, { status: 400 });
  }
  const { id } = await params;
  await prisma.contactMessage.updateMany({ where: { id }, data: { isHandled: body.isHandled } });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Context) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const { id } = await params;
  await prisma.contactMessage.deleteMany({ where: { id } });
  return NextResponse.json({ ok: true });
}
