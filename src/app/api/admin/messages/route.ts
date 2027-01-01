import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-server";
import { adminPrisma as prisma } from "@/lib/db";

export const runtime = "nodejs";

// Les messages à traiter d'abord, puis les plus récents
export async function GET() {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const messages = await prisma.contactMessage.findMany({
    orderBy: [{ isHandled: "asc" }, { createdAt: "desc" }],
    take: 200,
  });
  return NextResponse.json({ messages });
}
