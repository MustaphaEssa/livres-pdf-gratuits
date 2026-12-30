import { notFound } from "next/navigation";
import DesignShell from "@/components/design/shell";
import BookCover from "@/components/design/book-cover";
import FrenchOnlyNotice from "@/components/design/french-only";
import JsonLd, { breadcrumbLd } from "@/components/seo/json-ld";
import StudyPathView from "@/components/study/study-path";
import { STUDY_PATHS } from "@/content/study-paths";
import { frenchOnlyAlternates } from "@/i18n/seo";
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
  const { path } = data;
  const url = `/preparer/${slug}`;
  return {
    title: { absolute: path.metaTitle },
    description: path.metaDescription,
    alternates: frenchOnlyAlternates(url),
    openGraph: { title: path.metaTitle, description: path.metaDescription, url: `${SITE_URL}${url}` },
    ...(locale === "fr" ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function StudyPage({ params }: Props) {
  const { slug } = await params;
  const [data, { t }] = await Promise.all([load(slug), getServerI18n()]);
  if (!data) notFound();
  const { path, book } = data;
  const { title, author, coverImage, language } = book;
  const cover = { slug: book.slug, title, author, coverImage, language };
  const url = `/preparer/${slug}`;
  const checked = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(path.checked));

  return (
    <DesignShell>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: t.nav.home, url: "/" },
            { name: path.title, url: `/livre/${path.bookSlug}` },
            { name: "Préparer l'examen", url },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: path.metaTitle,
            description: path.metaDescription,
            url: `${SITE_URL}${url}`,
            inLanguage: "fr",
            isAccessibleForFree: true,
            learningResourceType: ["Quiz", "Study guide"],
            educationalLevel: path.exam,
            dateModified: path.checked,
            about: { "@type": "Book", name: path.title, author: { "@type": "Person", name: path.author } },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
        ]}
      />
      <div className="wrap" lang="fr">
        <nav className="breadcrumb" aria-label={t.common.breadcrumb}>
          <Link href="/">{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/livre/${path.bookSlug}`}>{path.title}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Préparer l&apos;examen</span>
        </nav>
        <FrenchOnlyNotice />
        <StudyPathView path={path} cover={<BookCover book={cover} priority />} />
        <p className="study-source">
          Programme : <a href={path.source.url}>{path.source.label}</a>. Citations et pages vérifiées dans le PDF du site le{" "}
          {checked}. Pour un devoir, citez l&apos;édition demandée par votre professeur. Votre avancement reste sur cet appareil.
          Une erreur ? <Link href="/contact">Écrivez-nous</Link>.
        </p>
      </div>
    </DesignShell>
  );
}
