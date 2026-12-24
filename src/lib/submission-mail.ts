import "server-only";
import type { Submission } from "@prisma/client";
import { sendMail } from "@/lib/mailer";
import { getSiteSettings } from "@/lib/settings";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { localizePath, normalizeLocale } from "@/i18n/config";

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Kind = "received" | "approved" | "rejected" | "published";

const COPY: Record<"fr" | "en", Record<Kind, [string, string]>> = {
  fr: {
    received: ["Nous avons reçu votre livre « {title} »", "Notre équipe va l'examiner. Vous recevrez un email dès qu'une décision sera prise."],
    approved: ["Votre livre « {title} » est accepté", "Bonne nouvelle : votre livre a été accepté. Il sera bientôt visible dans la bibliothèque."],
    rejected: ["Votre livre « {title} » n'a pas été retenu", "Après examen, nous ne pouvons pas publier ce livre."],
    published: ["Votre livre « {title} » est en ligne", "Votre livre est maintenant disponible dans la bibliothèque."],
  },
  en: {
    received: ["We received your book “{title}”", "Our team will review it. You will get an email as soon as we have made a decision."],
    approved: ["Your book “{title}” has been approved", "Good news: your book has been approved. It will be visible in the library soon."],
    rejected: ["Your book “{title}” was not accepted", "After review, we are unable to publish this book."],
    published: ["Your book “{title}” is online", "Your book is now available in the library."],
  },
};

/** Email à l'auteur. N'échoue jamais : renvoie false si l'envoi n'a pas pu se faire. */
export async function mailAuthor(sub: Submission, kind: Kind, bookSlug?: string): Promise<boolean> {
  const locale = normalizeLocale(sub.locale);
  const lang = locale === "fr" ? "fr" : "en";
  const [subject, body] = COPY[lang][kind];
  const link = bookSlug ? `${SITE_URL}${localizePath(locale, `/livre/${bookSlug}`)}` : null;
  const reason = kind === "rejected" && sub.rejectionReason ? `<p><em>${esc(sub.rejectionReason)}</em></p>` : "";
  try {
    return await sendMail({
      to: sub.authorEmail,
      subject: `${subject.replace("{title}", sub.title)} — ${SITE_NAME}`,
      html: `<p>${esc(sub.authorName)},</p><p>${body}</p>${reason}${link ? `<p><a href="${link}">${link}</a></p>` : ""}<p>${SITE_NAME}</p>`,
    });
  } catch (e) {
    console.error("Email de soumission non envoyé:", e);
    return false;
  }
}

/** Prévient l'administrateur d'une nouvelle soumission. */
export async function mailAdmin(sub: Submission): Promise<void> {
  try {
    const to = (await getSiteSettings()).email;
    if (!to) return;
    await sendMail({
      to,
      subject: `Nouvelle soumission : ${sub.title}`,
      html: `<p>${esc(sub.title)} — ${esc(sub.authorName)} (${esc(sub.authorEmail)})</p><p><a href="${SITE_URL}/admin/soumissions/${sub.id}">Examiner la soumission</a></p>`,
    });
  } catch (e) {
    console.error("Email administrateur non envoyé:", e);
  }
}
