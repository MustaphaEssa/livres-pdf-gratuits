import "server-only";
import type { Submission } from "@prisma/client";
import { sendMail } from "@/lib/mailer";
import { getSiteSettings } from "@/lib/settings";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { localizePath, normalizeLocale, type Locale } from "@/i18n/config";

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Kind = "received" | "approved" | "rejected" | "published";

const COPY: Record<Locale, Record<Kind, [string, string]>> = {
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
  es: {
    received: ["Hemos recibido tu libro «{title}»", "Nuestro equipo lo revisará. Recibirás un correo en cuanto haya una decisión."],
    approved: ["Tu libro «{title}» ha sido aceptado", "Buenas noticias: tu libro ha sido aceptado. Pronto estará visible en la biblioteca."],
    rejected: ["Tu libro «{title}» no ha sido seleccionado", "Tras revisarlo, no podemos publicar este libro."],
    published: ["Tu libro «{title}» está en línea", "Tu libro ya está disponible en la biblioteca."],
  },
  ar: {
    received: ["استلمنا كتابك «{title}»", "سيراجعه فريقنا، وستصلك رسالة فور اتخاذ القرار."],
    approved: ["قُبل كتابك «{title}»", "خبر سار: قُبل كتابك وسيظهر قريبًا في المكتبة."],
    rejected: ["لم يُقبل كتابك «{title}»", "بعد المراجعة، لا يمكننا نشر هذا الكتاب."],
    published: ["كتابك «{title}» متاح الآن", "أصبح كتابك متاحًا في المكتبة."],
  },
  de: {
    received: ["Wir haben Ihr Buch „{title}“ erhalten", "Unser Team prüft es. Sie erhalten eine E-Mail, sobald eine Entscheidung gefallen ist."],
    approved: ["Ihr Buch „{title}“ wurde angenommen", "Gute Nachricht: Ihr Buch wurde angenommen und ist bald in der Bibliothek sichtbar."],
    rejected: ["Ihr Buch „{title}“ wurde nicht angenommen", "Nach Prüfung können wir dieses Buch nicht veröffentlichen."],
    published: ["Ihr Buch „{title}“ ist online", "Ihr Buch ist jetzt in der Bibliothek verfügbar."],
  },
  it: {
    received: ["Abbiamo ricevuto il tuo libro «{title}»", "Il nostro team lo esaminerà. Riceverai un'email appena avremo deciso."],
    approved: ["Il tuo libro «{title}» è stato accettato", "Buone notizie: il tuo libro è stato accettato. Presto sarà visibile in biblioteca."],
    rejected: ["Il tuo libro «{title}» non è stato accettato", "Dopo l'esame, non possiamo pubblicare questo libro."],
    published: ["Il tuo libro «{title}» è online", "Il tuo libro è ora disponibile in biblioteca."],
  },
  pt: {
    received: ["Recebemos o seu livro «{title}»", "A nossa equipa vai analisá-lo. Receberá um email assim que houver uma decisão."],
    approved: ["O seu livro «{title}» foi aceite", "Boas notícias: o seu livro foi aceite. Em breve estará visível na biblioteca."],
    rejected: ["O seu livro «{title}» não foi aceite", "Após análise, não podemos publicar este livro."],
    published: ["O seu livro «{title}» está online", "O seu livro já está disponível na biblioteca."],
  },
  nl: {
    received: ["We hebben uw boek ‘{title}’ ontvangen", "Ons team beoordeelt het. U ontvangt een e-mail zodra er een besluit is."],
    approved: ["Uw boek ‘{title}’ is goedgekeurd", "Goed nieuws: uw boek is goedgekeurd en staat binnenkort in de bibliotheek."],
    rejected: ["Uw boek ‘{title}’ is niet geaccepteerd", "Na beoordeling kunnen we dit boek niet publiceren."],
    published: ["Uw boek ‘{title}’ staat online", "Uw boek is nu beschikbaar in de bibliotheek."],
  },
  ru: {
    received: ["Мы получили вашу книгу «{title}»", "Наша команда проверит её. Мы напишем вам, как только примем решение."],
    approved: ["Ваша книга «{title}» принята", "Хорошая новость: книга принята и скоро появится в библиотеке."],
    rejected: ["Ваша книга «{title}» не принята", "После проверки мы не можем опубликовать эту книгу."],
    published: ["Ваша книга «{title}» опубликована", "Ваша книга теперь доступна в библиотеке."],
  },
  tr: {
    received: ["“{title}” adlı kitabınızı aldık", "Ekibimiz inceleyecek. Karar verilir verilmez e-posta alacaksınız."],
    approved: ["“{title}” adlı kitabınız kabul edildi", "İyi haber: kitabınız kabul edildi. Yakında kütüphanede görünecek."],
    rejected: ["“{title}” adlı kitabınız kabul edilmedi", "İnceleme sonucunda bu kitabı yayımlayamıyoruz."],
    published: ["“{title}” adlı kitabınız yayında", "Kitabınız artık kütüphanede."],
  },
  zh: {
    received: ["我们已收到您的图书《{title}》", "我们的团队将进行审核，作出决定后会立即发邮件通知您。"],
    approved: ["您的图书《{title}》已通过审核", "好消息：您的书已通过审核，很快将在书库中展示。"],
    rejected: ["您的图书《{title}》未被采纳", "经审核，我们无法发布此书。"],
    published: ["您的图书《{title}》已上线", "您的书现已在书库中提供。"],
  },
  ja: {
    received: ["「{title}」を受け付けました", "担当チームが審査します。結果が決まり次第メールでお知らせします。"],
    approved: ["「{title}」が承認されました", "承認されました。まもなくライブラリに掲載されます。"],
    rejected: ["「{title}」は掲載を見送りました", "審査の結果、この本は掲載できません。"],
    published: ["「{title}」が公開されました", "あなたの本がライブラリで利用できるようになりました。"],
  },
};

/** Email à l'auteur. N'échoue jamais : renvoie false si l'envoi n'a pas pu se faire. */
export async function mailAuthor(sub: Submission, kind: Kind, bookSlug?: string): Promise<boolean> {
  const locale = normalizeLocale(sub.locale);
  const [subject, body] = COPY[locale][kind];
  const link = bookSlug ? `${SITE_URL}${localizePath(locale, `/livre/${bookSlug}`)}` : null;
  const reason = kind === "rejected" && sub.rejectionReason ? `<p><em>${esc(sub.rejectionReason)}</em></p>` : "";
  try {
    return await sendMail({
      to: sub.authorEmail,
      subject: `${subject.replace("{title}", sub.title)} — ${SITE_NAME}`,
      html: `<div dir="${locale === "ar" ? "rtl" : "ltr"}"><p>${esc(sub.authorName)},</p><p>${body}</p>${reason}${link ? `<p><a href="${link}">${link}</a></p>` : ""}<p>${SITE_NAME}</p></div>`,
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
