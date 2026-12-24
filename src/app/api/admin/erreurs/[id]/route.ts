import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-server";
import { adminPrisma as prisma } from "@/lib/db";

export const runtime = "nodejs";

// « Réglé » : retire le signalement (il reviendra si le fichier échoue encore)
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const { id } = await params;
  await prisma.fileError.deleteMany({ where: { id } });
  return NextResponse.json({ ok: true });
}
