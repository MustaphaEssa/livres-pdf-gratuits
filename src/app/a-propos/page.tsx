import DesignShell from "@/components/design/shell";
import { getServerI18n } from "@/i18n/server";
import { i18nAlternates, localeRobots } from "@/i18n/seo";
import { clip } from "@/lib/seo";
import { ABOUT_DETAILS } from "@/i18n/about";
import Link from "@/i18n/navigation";

export async function generateMetadata() {
  const { locale, t } = await getServerI18n();
  return { title: t.meta.about, description: clip(t.about.heroSubtitle, 160), alternates: i18nAlternates(locale, "/a-propos"), ...localeRobots(locale) };
}

export default async function AboutPage() {
  const { locale, t } = await getServerI18n();
  const details = ABOUT_DETAILS[locale];

  const values = [
    { title: t.about.value1Title, description: t.about.value1Desc },
    { title: t.about.value2Title, description: t.about.value2Desc },
    { title: t.about.value3Title, description: t.about.value3Desc },
    { title: t.about.value4Title, description: t.about.value4Desc },
  ];

  return (
    <DesignShell>
      <div className="wrap">
        <div className="page-head">
          <div>
            <div className="eyebrow">{t.about.eyebrow}</div>
            <h1>{t.about.heroTitle}</h1>
            <p>{t.about.heroSubtitle}</p>
          </div>
        </div>

        <section className="section" style={{ paddingTop: 0 }}>
          <h2 className="section-head" style={{ marginBottom: 16 }}>
            {t.about.missionTitle}
          </h2>
          <p className="prose">{t.about.missionP1}</p>
          <p className="prose" style={{ marginTop: 16 }}>
            {t.about.missionP2}
          </p>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>{t.about.valuesTitle}</h2>
          </div>
          <div className="format-cards">
            {values.map((v) => (
              <div key={v.title} className="format-card">
                <h3 style={{ fontSize: 20 }}>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {details?.sections.map((s) => (
          <section key={s.title} className="section">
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
          <div className="section-head">
            <h2>{details?.publisherTitle ?? t.about.teamTitle}</h2>
          </div>
          <p className="prose">{details?.publisher ?? t.about.teamP1}</p>
          <p className="prose" style={{ marginTop: 16 }}>
            {details ? (
              <>
                {details.contact} <Link href="/contact">{t.nav.contact}</Link> · <Link href="/dmca">DMCA</Link>
              </>
            ) : (
              t.about.teamP2
            )}
          </p>
        </section>
      </div>
    </DesignShell>
  );
}
