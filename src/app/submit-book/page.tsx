import "../submit.css";
import Link from "@/i18n/navigation";
import DesignShell from "@/components/design/shell";
import SubmissionForm from "@/components/submit/submission-form";
import { jsonLdString } from "@/components/seo/json-ld";
import { categoryLabel } from "@/i18n/format";
import { getServerI18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { getSubmitMessages, SUBMIT_INDEXED } from "@/i18n/submit";
import { getCategoriesWithCounts } from "@/lib/books";
import { BOOK_LANGUAGES } from "@/lib/languages";
import { pdfMaxMb } from "@/lib/submission-files";
import { COVER_MAX_MB } from "@/lib/submissions";
import { getUserSession } from "@/lib/user-server";

export async function generateMetadata() {
  const { locale } = await getServerI18n();
  const m = getSubmitMessages(locale);
  return pageMetadata({
    locale,
    path: "/submit-book",
    title: m.metaTitle,
    description: m.metaDescription,
    indexLocales: SUBMIT_INDEXED,
  });
}

export default async function SubmitBookPage() {
  const { locale, t } = await getServerI18n();
  const m = getSubmitMessages(locale);
  const [categories, session] = await Promise.all([getCategoriesWithCounts(), getUserSession()]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: m.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <DesignShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />

      <section className="sb-hero">
        <div className="sb-hero-inner">
          <p className="sb-eyebrow">{m.eyebrow}</p>
          <h1>{m.heroTitle}</h1>
          <p className="lead">{m.heroText}</p>
          <div className="sb-actions">
            <a className="btn btn-gold btn-lg" href="#form">{m.cta}</a>
            {session && (
              <Link className="btn btn-outline btn-lg" href="/compte/soumissions">{m.myBooks}</Link>
            )}
          </div>
        </div>
      </section>

      <div className="sb-section">
        <div className="sb-cards">
          {m.benefits.map(([title, text]) => (
            <div key={title} className="sb-card">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="sb-section" aria-labelledby="steps-title">
        <h2 id="steps-title">{m.stepsTitle}</h2>
        <ol className="sb-steps">
          {m.steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sb-section" aria-labelledby="form-title">
        <div className="sb-panel" id="form">
          <h2 id="form-title">{m.formTitle}</h2>
          <p style={{ color: "var(--muted)", margin: "6px 0 20px" }}>{m.formIntro}</p>
          <SubmissionForm
            m={m}
            locale={locale}
            categories={categories.map((c) => ({ slug: c.slug, label: categoryLabel(t, c) }))}
            languages={BOOK_LANGUAGES}
            pdfMaxMb={pdfMaxMb()}
            coverMaxMb={COVER_MAX_MB}
            defaults={session ? { authorName: session.name, authorEmail: session.email } : undefined}
          />
        </div>
      </section>

      <section className="sb-section" aria-labelledby="faq-title">
        <h2 id="faq-title">{m.faqTitle}</h2>
        <div className="sb-faq">
          {m.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <p style={{ marginTop: 16 }}>
            <Link href="/dmca">{t.footer.dmca}</Link> · <Link href="/conditions">{t.footer.terms}</Link>
          </p>
        </div>
      </section>
    </DesignShell>
  );
}
