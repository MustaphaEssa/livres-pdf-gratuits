import { notFound } from "next/navigation";
import { getBookBySlug } from "@/lib/books";
import { ReaderClient } from "@/components/books/reader-client";
import { getServerI18n } from "@/i18n/server";
import { fmt } from "@/i18n/format";
import { localizePath } from "@/i18n/config";
import { getSiteSettings } from "@/lib/settings";
import { SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const [book, { t }] = await Promise.all([getBookBySlug(slug), getServerI18n()]);
  return {
    title: book ? fmt(t.meta.readTitle, { title: book.title }) : t.reader.opening,
    robots: { index: false, follow: true }, // page de lecture : pas indexée
  };
}

export default async function ReadPage({ params }: Props) {
  const { slug } = await params;
  const [book, { locale, t }, settings] = await Promise.all([getBookBySlug(slug), getServerI18n(), getSiteSettings()]);
  if (!book || !book.isPublished || !book.pdfUrl) notFound();

  // « Signaler des pages manquantes ou floues » : e-mail prérempli (titre + lien du livre)
  const reportEmail = settings.email || "contact@livrespdfgratuits.com";
  const bookUrl = `${SITE_URL}${localizePath(locale, `/livre/${book.slug}`)}`;
  const reportHref = `mailto:${reportEmail}?subject=${encodeURIComponent(
    fmt(t.reader.reportPagesSubject, { title: book.title })
  )}&body=${encodeURIComponent(fmt(t.reader.reportPagesBody, { title: book.title, url: bookUrl }))}`;

  // Le lecteur charge toujours via le proxy même origine (/livre/[slug]/pdf) :
  // indispensable pour les PDF hébergés sur archive.org (pas de CORS).
  return (
    <ReaderClient
      pdfUrl={`/livre/${slug}/pdf`}
      title={book.title}
      slug={slug}
      author={book.author}
      coverImage={book.coverImage}
      language={book.language}
      reportHref={reportHref}
    />
  );
}
