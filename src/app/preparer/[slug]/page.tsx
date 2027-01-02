import { notFound, redirect } from "next/navigation";
import DesignShell from "@/components/design/shell";
import BookCover from "@/components/design/book-cover";
import FrenchOnlyNotice from "@/components/design/french-only";
import JsonLd, { breadcrumbLd } from "@/components/seo/json-ld";
import StudyPathView from "@/components/study/study-path";
import { STUDY_PATHS } from "@/content/study-paths";
import { STUDY_PROGRAMMES } from "@/content/study-programmes";
import { studyLocale, studyLocales, translatedPath } from "@/content/study-translations";
import { localizePath } from "@/i18n/config";
import { INDEXED_LOCALES, frenchOnlyAlternates, i18nAlternates, localeRobots } from "@/i18n/seo";
import { getServerI18n } from "@/i18n/server";
import Link from "@/i18n/navigation";
import { getBookBySlug } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../study.css";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Parcours dont le livre est toujours publié avec son PDF : sinon tous les liens « Lire » seraient cassés. */
async function load(slug: string) {
  const path = Object.hasOwn(STUDY_PATHS, slug) ? STUDY_PATHS[slug] : null;
  const book = path && (await getBookBySlug(path.bookSlug));
  return path && book?.pdfUrl ? { path, book } : null;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const [data, { locale }] = await Promise.all([load(slug), getServerI18n()]);
  if (!data) return { title: "Page introuvable", robots: { index: false } };
  const lang = studyLocale(slug, data.path, locale);
  const locales = studyLocales(slug, data.path);
  const path = translatedPath(slug, data.path, lang);
  const url = localizePath(lang, `/preparer/${slug}`);
  return {
    title: { absolute: path.metaTitle },
    description: path.metaDescription,
    alternates: locales.length > 1 ? i18nAlternates(lang, `/preparer/${slug}`, INDEXED_LOCALES.filter((l) => locales.some((x) => x === l))) : path.lang ? { canonical: url } : frenchOnlyAlternates(url),
    openGraph: { title: path.metaTitle, description: path.metaDescription, url: `${SITE_URL}${url}` },
    ...(locale === lang ? localeRobots(lang) : { robots: { index: false, follow: true } }),
  };
}

export default async function StudyPage({ params }: Props) {
  const { slug } = await params;
  const [data, { t, locale }] = await Promise.all([load(slug), getServerI18n()]);
  if (!data) notFound();
  const { book } = data;
  const lang = studyLocale(slug, data.path, locale);
  // Un parcours anglais non traduit n'existe que sous /en : ailleurs, on y renvoie
  if (data.path.lang && locale !== lang) redirect(localizePath(lang, `/preparer/${slug}`));
  const path = translatedPath(slug, data.path, lang);
  const en = lang === "en";
  const crumb = { fr: "Préparer l'examen", en: "Exam revision", pt: "Preparar o exame", es: "Preparar el examen", it: "Preparare l'esame", de: "Für die Prüfung lernen", ar: "التحضير للامتحان" }[lang];
  const { title, author, coverImage, language } = book;
  const cover = { slug: book.slug, title: data.path.lang ? path.title : title, author, coverImage, language };
  const url = localizePath(lang, `/preparer/${slug}`);
  const checked = new Intl.DateTimeFormat({ fr: "fr-FR", en: "en-GB", pt: "pt-PT", es: "es-ES", it: "it-IT", de: "de-DE", ar: "ar-MA" }[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(path.checked));

  // Langues où ce parcours n'est pas traduit : le sélecteur mène à la liste de son pays
  const programme = STUDY_PROGRAMMES.find((p) => p.works.some((w) => w.path === slug));
  const langHome = data.path.lang ? `/preparer${programme ? `#${programme.id}` : ""}` : undefined;

  return (
    <DesignShell>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: t.nav.home, url: localizePath(lang, "/") },
            { name: crumb, url: localizePath(lang, "/preparer") },
            { name: path.title, url },
          ], lang),
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: path.metaTitle,
            description: path.metaDescription,
            url: `${SITE_URL}${url}`,
            inLanguage: lang,
            isAccessibleForFree: true,
            learningResourceType: ["Quiz", "Study guide"],
            educationalLevel: path.exam,
            dateModified: path.checked,
            about: { "@type": "Book", name: path.title, author: { "@type": "Person", name: path.author } },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
        ]}
      />
      <div className="wrap" lang={lang} data-lang-home={langHome} data-langs={studyLocales(slug, data.path).join(" ")}>
        <nav className="breadcrumb" aria-label={t.common.breadcrumb}>
          <Link href="/">{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href="/preparer">{crumb}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/livre/${path.bookSlug}`}>{path.title}</Link>
        </nav>
        {!path.lang && <FrenchOnlyNotice />}
        <StudyPathView path={path} cover={<BookCover book={cover} priority />} />
        {en ? (
          <p className="study-source">
            {path.source && <>Set text list: <a href={path.source.url}>{path.source.label}</a>. </>}Quotes and page numbers checked against the PDF
            on this site on {checked}. In the exam, follow your own specification and your teacher&apos;s edition. Your
            progress stays on this device. Spotted a mistake? <Link href={`/contact?sujet=${encodeURIComponent(`Study guide: ${path.title}`)}`}>Report it or send a complaint</Link>.
          </p>
        ) : lang === "pt" ? (
          <p className="study-source">
            {path.source && <>Programa: <a href={path.source.url}>{path.source.label}</a>. </>}Citações e páginas verificadas no PDF deste
            site em {checked}. Num trabalho, cite a edição pedida pelo seu professor. O seu progresso fica neste aparelho. Encontrou
            um erro? <Link href={`/contact?sujet=${encodeURIComponent(`Reclamação, percurso: ${path.title}`)}`}>Assinale-o ou envie uma reclamação</Link>.
          </p>
        ) : lang === "es" ? (
          <p className="study-source">
            {path.source && <>Programa: <a href={path.source.url}>{path.source.label}</a>. </>}Citas y páginas comprobadas en el PDF de este
            sitio el {checked}. En un trabajo, cita la edición que pida tu profesor. Tu progreso se queda en este dispositivo. ¿Has visto un
            error? <Link href={`/contact?sujet=${encodeURIComponent(`Reclamación, recorrido: ${path.title}`)}`}>Avísanos o envía una reclamación</Link>.
          </p>
        ) : lang === "it" ? (
          <p className="study-source">
            {path.source && <>Programma: <a href={path.source.url}>{path.source.label}</a>. </>}Citazioni e pagine verificate nel PDF di questo
            sito il {checked}. In un compito, cita l&apos;edizione richiesta dal tuo insegnante. I tuoi progressi restano su questo dispositivo. Hai
            trovato un errore? <Link href={`/contact?sujet=${encodeURIComponent(`Reclamo, percorso: ${path.title}`)}`}>Segnalalo o invia un reclamo</Link>.
          </p>
        ) : lang === "de" ? (
          <p className="study-source">
            {path.source && <>Lektüreliste: <a href={path.source.url}>{path.source.label}</a>. </>}Zitate und Seiten im PDF dieser Website geprüft
            am {checked}. Zitiere in Klausuren die Ausgabe, die deine Lehrkraft verlangt. Dein Fortschritt bleibt auf diesem Gerät. Fehler
            entdeckt? <Link href={`/contact?sujet=${encodeURIComponent(`Beschwerde, Lernweg: ${path.title}`)}`}>Melde ihn oder schick uns eine Beschwerde</Link>.
          </p>
        ) : lang === "ar" ? (
          <p className="study-source">
            {path.source && <>البرنامج: <a href={path.source.url}><bdi>{path.source.label}</bdi></a>. </>}تم التحقق من الاقتباسات والصفحات في ملف PDF
            الموجود في هذا الموقع بتاريخ {checked}. في الفروض، اعتمد الطبعة التي يطلبها أستاذك. يبقى تقدمك محفوظًا على هذا الجهاز. هل وجدت
            خطأ؟ <Link href={`/contact?sujet=${encodeURIComponent(`شكوى، مسار: ${path.title}`)}`}>أخبرنا أو أرسل شكوى</Link>.
          </p>
        ) : (
          <p className="study-source">
            {path.source && <>Programme : <a href={path.source.url}>{path.source.label}</a>. </>}Citations et pages vérifiées dans le PDF du site le{" "}
            {checked}. Pour un devoir, citez l&apos;édition demandée par votre professeur. Votre avancement reste sur cet
            appareil. Une erreur ? <Link href={`/contact?sujet=${encodeURIComponent(`Réclamation, parcours : ${path.title}`)}`}>Signalez-la ou envoyez une réclamation</Link>.
          </p>
        )}
      </div>
    </DesignShell>
  );
}
