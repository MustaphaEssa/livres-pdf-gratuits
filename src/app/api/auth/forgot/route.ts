import { clientIp, rateLimit } from "@/lib/rate-limit";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/db";
import { sendMail } from "@/lib/mailer";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";

const schema = z.object({ email: z.string().email() });

export async function POST(request: Request) {
  if (!rateLimit(`forgot:${clientIp(request)}`, 5, 60 * 60 * 1000).ok) {
    return NextResponse.json({ error: "Trop de tentatives. Réessayez plus tard." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  // Réponse générique dans tous les cas (ne révèle pas l'existence du compte)
  const generic = NextResponse.json({ ok: true });
  if (!parsed.success) return generic;

  const email = parsed.data.email.toLowerCase().trim();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return generic;

  // Au plus 3 e-mails par heure vers la même boîte, quelle que soit l'IP (réponse identique)
  if (!rateLimit(`forgot-email:${email}`, 3, 60 * 60 * 1000).ok) return generic;

  // Jeton valable 1 heure
  const token = crypto.randomBytes(32).toString("hex");
  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  // Adresse fixe du site. Ni request.url (adresse interne https://localhost:3003
  // derrière nginx) ni NEXTAUTH_URL (restée à http://localhost:3000 en prod,
  // le projet n'utilise pas next-auth) ne donnent le vrai domaine.
  const origin = SITE_URL;
  const link = `${origin}/auth/reinitialiser?token=${token}`;

  await sendMail({
    to: email,
    subject: "Réinitialisation de votre mot de passe",
    html: `
      <p>Bonjour ${user.name},</p>
      <p>Vous avez demandé à réinitialiser votre mot de passe sur Livre PDF Gratuit.</p>
      <p><a href="${link}">Cliquez ici pour choisir un nouveau mot de passe</a> (lien valable 1 heure).</p>
      <p>Si vous n'êtes pas à l'origine de cette demande, ignorez cet email.</p>
    `,
  }).catch((e) => console.error("[forgot] envoi email échoué:", e));

  return generic;
}
