import "../../../submit.css";
import { notFound, redirect } from "next/navigation";
import DesignShell from "@/components/design/shell";
import SubmissionForm from "@/components/submit/submission-form";
import { localizePath } from "@/i18n/config";
import { categoryLabel } from "@/i18n/format";
import { getServerI18n } from "@/i18n/server";
import { getSubmitMessages } from "@/i18n/submit";
import { getCategoriesWithCounts } from "@/lib/books";
import { adminPrisma as prisma } from "@/lib/db";
import { BOOK_LANGUAGES } from "@/lib/languages";
import { pdfMaxMb } from "@/lib/submission-files";
import { COVER_MAX_MB, isEditable } from "@/lib/submissions";
import { getUserSession } from "@/lib/user-server";

export const metadata = { robots: { index: false, follow: false } };

export default async function EditSubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getUserSession();
  const { locale, t } = await getServerI18n();
  const back = localizePath(locale, "/compte/soumissions");
  if (!session) redirect(localizePath(locale, `/auth/connexion?from=${back}`));
  const sub = await prisma.submission.findFirst({ where: { id: (await params).id, userId: session.sub } });
  if (!sub) notFound();
  if (!isEditable(sub.status)) redirect(back);
  const m = getSubmitMessages(locale);
  const categories = await getCategoriesWithCounts();

  return (
    <DesignShell>
      <div className="sb-section">
        <div className="sb-panel">
          <h1 style={{ fontSize: 28, marginBottom: 20 }} dir="auto">{sub.title}</h1>
          <SubmissionForm
            m={m}
            locale={locale}
            categories={categories.map((c) => ({ slug: c.slug, label: categoryLabel(t, c) }))}
            languages={BOOK_LANGUAGES}
            pdfMaxMb={pdfMaxMb()}
            coverMaxMb={COVER_MAX_MB}
            edit={{
              id: sub.id,
              backHref: back,
              values: {
                type: sub.type === "LINK" ? "LINK" : "PDF",
                title: sub.title,
                authorName: sub.authorName,
                publisherName: sub.publisherName ?? "",
                description: sub.description,
                categorySlug: sub.categorySlug,
                language: sub.language,
                publishedYear: sub.publishedYear ? String(sub.publishedYear) : "",
                authorEmail: sub.authorEmail,
                authorWebsite: sub.authorWebsite ?? "",
                externalUrl: sub.externalUrl ?? "",
                purchaseUrl: sub.purchaseUrl ?? "",
              },
            }}
          />
        </div>
      </div>
    </DesignShell>
  );
}
