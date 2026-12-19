import "server-only";
import prisma from "@/lib/db";
import { verifySessionToken, type SessionData } from "@/lib/auth";

/**
 * Jeton lecteur (web ou mobile) encore valable : compte actif et jeton émis après
 * le dernier changement de mot de passe.
 */
export async function verifyUserSession(token: string | undefined | null): Promise<SessionData | null> {
  const session = await verifySessionToken(token, "user");
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: { isActive: true, passwordChangedAt: true },
  });
  if (!user?.isActive) return null;
  const changed = user.passwordChangedAt;
  if (changed && (session.iat ?? 0) < Math.floor(changed.getTime() / 1000)) return null;
  return session;
}
