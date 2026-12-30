import DesignShell from "@/components/design/shell";
import { getServerI18n } from "@/i18n/server";
import { i18nAlternates } from "@/i18n/seo";
import { editorialPolicy } from "@/i18n/editorial-policy";
import { EDITORIAL_POLICY_LOCALES, EDITORIAL_POLICY_PATH } from "@/i18n/editorial-policy-nav";
import Link from "@/i18n/navigation";

export async function generateMetadata() {
  const { locale } = await getServerI18n();
  const policy = editorialPolicy(locale);
  return {
    title: policy.title,
    description: policy.intro,
    alternates: i18nAlternates(locale, EDITORIAL_POLICY_PATH, EDITORIAL_POLICY_LOCALES),
    ...(EDITORIAL_POLICY_LOCALES.includes(locale) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function EditorialPolicyPage() {
  const { locale, t } = await getServerI18n();
  const policy = editorialPolicy(locale);

  return (
    <DesignShell>
      <div className="wrap" lang={locale === "fr" ? "fr" : "en"}>
        <div className="page-head">
          <div>
            <h1>{policy.title}</h1>
            <p>{policy.intro}</p>
          </div>
        </div>
        {policy.sections.map((s, n) => (
          <section key={s.title} className="section" style={n === 0 ? { paddingTop: 0 } : undefined}>
            <div className="section-head">
              <h2>{s.title}</h2>
            </div>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="prose" style={i > 0 ? { marginTop: 16 } : undefined}>
                {p}
              </p>
            ))}
          </section>
        ))}
        <section className="section">
          <p className="prose">
            {policy.contact} <Link href="/contact">{t.nav.contact}</Link> · <Link href="/dmca">DMCA</Link> ·{" "}
            <Link href="/a-propos">{t.nav.about}</Link>
          </p>
        </section>
      </div>
    </DesignShell>
  );
}
