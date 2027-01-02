import { jsonLdString } from "@/components/seo/json-ld";
import { languageLabel } from "@/lib/languages";
import Link from "@/i18n/navigation";
import { notFound, permanentRedirect } from "next/navigation";
import DesignHeader from "@/components/design/header";
import DesignFooter from "@/components/design/footer";
import MobileTabbar from "@/components/design/mobile-tabbar";
import { ResumeLabel } from "@/components/design/continue-reading";
import BookActionBar from "@/components/design/book-action-bar";
import BioSource from "@/components/design/bio-source";
import BookCover from "@/components/design/book-cover";
import BookMini from "@/components/design/book-mini";
import BookGuideSections, { StudyPathLink } from "@/components/design/book-guide";
import BookCard from "@/components/design/book-card";
import BuyCard from "@/components/design/buy-card";
import FavButton from "@/components/design/fav-button";
import Icon, { I } from "@/components/design/icon";
import { ZelligePattern } from "@/components/design/patterns";
import { AudioPlayer } from "@/components/books/audio-player";
import { ShareButtons } from "@/components/books/share-buttons";
import { Reviews } from "@/components/books/reviews";
import { RatePrompt } from "@/components/books/rate-prompt";
import { ViewBeacon } from "@/components/books/view-beacon";
import { formatFileSize, formatAuthorName } from "@/lib/utils";
import { localizedBio } from "@/lib/author-bios";
import {
  getBookBySlug,
  getBookSuggestions,
  getAuthorProfile,
  parseAudioTracks,
} from "@/lib/books";
import { getUserSession } from "@/lib/user-server";
import { getSiteSettings } from "@/lib/settings";
import prisma from "@/lib/db";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { getServerI18n } from "@/i18n/server";
import { getSubmitMessages } from "@/i18n/submit";
import { localizePath } from "@/i18n/config";
import { bookLocale } from "@/i18n/seo";
import { isLowValueBook } from "@/lib/book-quality";
import { categoryLabel, fmt, formatNumber, authorLabel } from "@/i18n/format";
import { pageDescription, autoDescription, bookMetaDescription, isVolumeTitle, presentedLocales, truncateText } from "@/lib/book-description";
import { pageMetadata, descriptionWithCta, mainTitle, clip, absoluteUrl } from "@/lib/seo";
import { seoMessages } from "@/i18n/seo-messages";
import { seoContent, fill } from "@/i18n/seo-content";
import type { Metadata } from "next";

/** Seuil d'affichage du compteur de téléchargements sur la fiche. */
const MIN_SHOWN_DOWNLOADS = 20;

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [book, { locale, t }] = await Promise.all([getBookBySlug(slug), getServerI18n()]);
  if (!book) return { title: t.meta.bookNotFound, robots: { index: false, follow: true } };
  const seo = seoMessages(locale);
  const isAudio = book.mediaType === "AUDIO";
  const author = authorLabel(t, book.author);
  const cta = isAudio ? seo.audioCta : seo.bookCta;
  // Balises saisies dans l'admin : écrites dans la langue du livre, donc réservées à cette version
  const custom = bookLocale(book.language) === locale ? book : null;
  // Sinon : phrases entières de la présentation si elle est dans la langue de la page
  // (les notes techniques d'Internet Archive font de mauvais extraits Google), à défaut
  // une phrase propre au livre. Genre « romans » omis : la catégorie contient aussi du théâtre.
  const metaGenre = book.categories[0]?.category;
  // Tomes : seules nos présentations (editorial) sont propres au tome.
  const ownText = !isVolumeTitle(book.title) || book.descriptionSource?.startsWith("editorial");
  const text = book.license === "author" ? book.description : ownText ? pageDescription(locale, book) : null;
  const metaDesc =
    custom?.seoDescription?.trim() ||
    (text
      ? descriptionWithCta(text, cta)
      : bookMetaDescription(locale, seo, book, {
          author,
          genre: metaGenre && metaGenre.slug !== "romans" ? categoryLabel(t, metaGenre) : null,
          cta,
        }));
  const title =
    custom?.seoTitle?.trim() || bookSeoTitle(book.title, book.author, isAudio ? seo.audioSuffix : seo.bookSuffix);
  return pageMetadata({
    locale,
    path: `/livre/${book.slug}`,
    title,
    absoluteTitle: true,
    description: metaDesc,
    type: "book",
    // Sans vraie présentation, ou revue, bulletin, catalogue… : hors index (reste accessible)
    indexLocales: presentedLocales({ ...book, title: book.fullTitle ?? book.title }),
    noindex: isLowValueBook(book),
    // Carte 1200×630 générée (couverture + titre), cf. /og/livre/[slug]
    image: { url: `/og/livre/${encodeURIComponent(book.slug)}`, width: 1200, height: 630, alt: book.title },
    openGraphExtra: {
      authors: [book.author],
      ...(book.isbn ? { isbn: book.isbn } : {}),
      ...(book.publishedYear ? { releaseDate: String(book.publishedYear) } : {}),
    },
  });
}

/**
 * « {Titre} - {Auteur} | Télécharger PDF gratuit » en 60 caractères max :
 * sans l'auteur si trop long, puis titre raccourci au dernier mot entier.
 * Avec l'auteur, on tolère 63 caractères : mieux vaut un suffixe rogné par Google
 * qu'un titre sans auteur.
 */
function bookSeoTitle(title: string, author: string, suffix: string): string {
  const name = formatAuthorName(author);
  const main = mainTitle(title);
  const withAuthor = [
    name && `${title} - ${name} | ${suffix}`,
    name && main.length >= 3 && main !== title && `${main} - ${name} | ${suffix}`,
  ].find((c): c is string => !!c && c.length <= 63);
  if (withAuthor) return withAuthor;
  const candidates = [
    `${title} | ${suffix}`,
    main.length >= 3 && `${main} | ${suffix}`,
  ];
  const fit = candidates.find((c): c is string => !!c && c.length <= 60);
  return fit ?? `${clip(main.length >= 3 ? main : title, Math.max(20, 60 - suffix.length - 3))} | ${suffix}`;
}


export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();
  // Ancienne adresse → nouvelle, dans la même langue
  if (book.slug !== slug) permanentRedirect(localizePath((await getServerI18n()).locale, `/livre/${book.slug}`));

  const bookMediaType = book.mediaType === "AUDIO" ? "AUDIO" : "PDF";
  const [{ locale, t }, suggestions, rawAuthorProfile, settings, session] =
    await Promise.all([
      getServerI18n(),
      getBookSuggestions(book),
      getAuthorProfile(book.authorSlug),
      getSiteSettings(),
      getUserSession(),
    ]);

  const { sameAuthor: sameAuthorBooks, genre: genreBooks, similar: relatedBooks } = suggestions;

  // Bio de l'auteur dans la langue de la page (vide si Wikipédia n'a pas d'article dans cette langue)
  const authorProfile = rawAuthorProfile && { ...rawAuthorProfile, bio: localizedBio(locale, rawAuthorProfile) };

  const isLoggedIn = !!session;
  let isFavorited = false;
  if (session) {
    isFavorited = !!(await prisma.favorite.findUnique({
      where: { userId_bookId: { userId: session.sub, bookId: book.id } },
    }));
  }

  const primaryCategory = book.categories[0]?.category;
  const downloadHref = `/livre/${book.slug}/telecharger`;
  const readerHref = `/livre/${book.slug}/lire`;
  const audioTracks = parseAudioTracks(book.audioTracks);
  const hasAudio = audioTracks.length > 0;
  const hasPdf = !!book.pdfUrl;
  const langLabel = languageLabel(book.language);
  const reportEmail = settings.email || "contact@livrespdfgratuits.com";
  const bookUrl = `${SITE_URL}${localizePath(locale, `/livre/${book.slug}`)}`;
  const reportHref = `mailto:${reportEmail}?subject=${encodeURIComponent(
    fmt(t.book.reportSubject, { title: book.title })
  )}&body=${encodeURIComponent(fmt(t.book.reportBody, { title: book.title, url: bookUrl }))}`;
  const primaryCategoryLabel = primaryCategory ? categoryLabel(t, primaryCategory) : "";
  // Texte « À propos » : description enregistrée si elle est dans la langue de la
  // page, sinon générée
  // Livre soumis : la présentation de l'auteur, telle quelle
  const byAuthor = book.license === "author";
  const sm = getSubmitMessages(locale);
  const usefulDesc = byAuthor ? book.description : pageDescription(locale, book);
  const aboutText =
    usefulDesc ?? autoDescription(t, locale, { ...book, hasAudio }, primaryCategoryLabel || null);
  const fmtDuration = (sec?: number | null) => {
    if (!sec || sec <= 0) return "—";
    const h = Math.floor(sec / 3600);
    const m = Math.round((sec % 3600) / 60);
    return h ? fmt(t.book.hoursMinutes, { h, m: String(m).padStart(2, "0") }) : fmt(t.book.minutes, { m });
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: {
      "@type": "Person",
      name: formatAuthorName(book.author),
      ...(book.authorSlug ? { url: `${SITE_URL}${localizePath(locale, `/auteur/${book.authorSlug}`)}` } : {}),
    },
    inLanguage: book.language,
    url: bookUrl,
    description: truncateText(aboutText, 300),
    ...(book.pageCount ? { numberOfPages: book.pageCount } : {}),
    ...(book.publishedYear ? { datePublished: String(book.publishedYear) } : {}),
    ...(book.isbn ? { isbn: book.isbn } : {}),
    ...(book.publisher ? { publisher: { "@type": "Organization", name: book.publisher } } : {}),
    ...(book.coverImage
      ? {
          image: { "@type": "ImageObject", url: absoluteUrl(book.coverImage), caption: book.title, representativeOfPage: true },
          thumbnailUrl: absoluteUrl(book.coverImage),
        }
      : {}),
    mainEntityOfPage: bookUrl,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    ...(primaryCategoryLabel ? { genre: primaryCategoryLabel } : {}),
    ...(bookMediaType === "AUDIO"
      ? { bookFormat: "https://schema.org/AudiobookFormat" }
      : { bookFormat: "https://schema.org/EBook", ...(hasPdf ? { encodingFormat: "application/pdf" } : {}) }),
    // Livre gratuit : offre à 0 (Google attend price + priceCurrency)
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: bookUrl,
    },
    ...(book.ratingCount > 0
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: book.rating, reviewCount: book.ratingCount } }
      : {}),
    isAccessibleForFree: true,
    dateModified: book.updatedAt.toISOString(),
    provider: { "@type": "Organization", name: SITE_NAME },
  };
  // FAQ propre au livre (vise « {titre} pdf gratuit ») — livres PDF uniquement
  const sc = seoContent(locale);
  const faqVars = {
    title: book.title,
    author: authorLabel(t, book.author),
    formats: [hasPdf && "PDF", book.epubUrl && "EPUB", hasAudio && t.common.audio].filter(Boolean).join(", "),
  };
  const bookFaq = hasPdf && !byAuthor ? sc.bookFaq.map((f) => ({ q: fill(f.q, faqVars), a: fill(f.a, faqVars) })) : [];
  const faqJsonLd = bookFaq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: bookFaq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;
  // Lien d'attribution seulement pour un extrait externe (Wikipédia) ; nos textes
  // éditoriaux (« editorial|… ») n'en ont pas.
  const summarySource = usefulDesc && book.descriptionSource?.startsWith("http") ? book.descriptionSource : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.nav.home, item: `${SITE_URL}${localizePath(locale, "/")}` },
      { "@type": "ListItem", position: 2, name: t.nav.catalogue, item: `${SITE_URL}${localizePath(locale, "/catalogue")}` },
      ...(primaryCategory
        ? [{ "@type": "ListItem", position: 3, name: primaryCategoryLabel, item: `${SITE_URL}${localizePath(locale, `/categorie/${primaryCategory.slug}`)}` }]
        : []),
      { "@type": "ListItem", position: primaryCategory ? 4 : 3, name: book.title, item: bookUrl },
    ],
  };

  return (
    <div className="ma">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      )}
      <DesignHeader />

      <ViewBeacon slug={book.slug} />
      <main className="page-main" id="contenu">
        <div className="wrap book-page">
          <nav className="breadcrumb" aria-label={t.common.breadcrumb}>
            <Link href="/">{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/catalogue">{t.nav.catalogue}</Link>
            {primaryCategory && (
              <>
                <span aria-hidden="true">/</span>
                <Link href={`/categorie/${primaryCategory.slug}`}>{primaryCategoryLabel}</Link>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span aria-current="page" dir="auto">
              {book.title}
            </span>
          </nav>

          <section className="book-hero">
            <ZelligePattern id="z-book" />
            <div className="book-hero-cover">
              <div className="arch-door" />
              <BookCover book={book} priority />
            </div>
            <div className="book-hero-info">
              <div className="badges">
                {primaryCategory && (
                  <Link className="badge badge-genre" href={`/categorie/${primaryCategory.slug}`}>
                    {primaryCategoryLabel}
                  </Link>
                )}
                {hasPdf && <span className="badge badge-pdf">PDF</span>}
                {book.epubUrl && <span className="badge badge-pdf">EPUB</span>}
                {hasPdf && <span className="badge badge-read">{t.book.readOnline}</span>}
                {hasAudio && <span className="badge badge-audio-tag">{t.common.audio}</span>}
              </div>
              <h1 dir="auto">{book.title}</h1>
              {book.fullTitle && book.fullTitle !== book.title && (
                <p className="small-note" dir="auto">
                  {t.book.edition} : {book.fullTitle}
                </p>
              )}
              <div className="byline">
                <span>{t.book.by}</span>
                <Link
                  className="author"
                  href={book.authorSlug ? `/auteur/${book.authorSlug}` : `/catalogue?q=${encodeURIComponent(book.author)}`}
                  dir="auto"
                >
                  {authorLabel(t, book.author)}
                </Link>
                {book.publishedYear && <span>· {book.publishedYear}</span>}
              </div>
              <dl className="tile-list">
                <div className="tile">
                  <dt>{t.book.language}</dt>
                  <dd>{langLabel}</dd>
                </div>
                {hasAudio ? (
                  <div className="tile">
                    <dt>{t.book.duration}</dt>
                    <dd>{fmtDuration(book.audioDuration)}</dd>
                  </div>
                ) : (
                  <div className="tile">
                    <dt>{t.book.pages}</dt>
                    <dd>{book.pageCount ?? "—"}</dd>
                  </div>
                )}
                {/* Un compteur à 1 ou 2 donne l'impression d'un site vide : sous le seuil,
                    la tuile disparaît (les autres tuiles prennent la place). */}
                {book.downloadCount >= MIN_SHOWN_DOWNLOADS && (
                  <div className="tile">
                    <dt>{t.book.downloads}</dt>
                    <dd>{formatNumber(locale, book.downloadCount)}</dd>
                  </div>
                )}
              </dl>
              {/* La lecture en ligne passe avant le téléchargement */}
              <div className="actions">
                {hasPdf && (
                  <Link className="btn btn-primary btn-lg" href={readerHref}>
                    <Icon d={I.book} /> <ResumeLabel slug={book.slug} fallback={t.book.readOnline} />
                  </Link>
                )}
                {hasPdf && (
                  <a className="btn btn-outline btn-lg" href={downloadHref} data-download={book.slug} data-rate-trigger>
                    <Icon d={I.download} /> {t.book.downloadPdf}
                  </a>
                )}
                {book.externalUrl && (
                  <a className="btn btn-primary btn-lg" href={book.externalUrl} target="_blank" rel="noopener noreferrer nofollow ugc">
                    <Icon d={I.external} /> {sm.book.read}
                  </a>
                )}
                {book.purchaseUrl && (
                  <a className="btn btn-outline btn-lg" href={book.purchaseUrl} target="_blank" rel="noopener noreferrer nofollow ugc">
                    <Icon d={I.external} /> {sm.book.buy}
                  </a>
                )}
                {hasAudio && (
                  <a className={`btn ${hasPdf ? "btn-outline" : "btn-primary"} btn-lg`} href="#ecouter">
                    <Icon d={I.headphones} /> {t.book.listen}
                  </a>
                )}
                <FavButton bookId={book.id} title={book.title} initialFavorited={isFavorited} isLoggedIn={isLoggedIn} />
                <ShareButtons
                  url={bookUrl}
                  title={book.title}
                  pinImage={book.coverImage ? absoluteUrl(`/social/pinterest/${book.slug}.jpg`) : undefined}
                />
              </div>
            </div>
          </section>

          <div className="detail-layout">
            <div className="detail-main">
              <section aria-labelledby="about">
                <h2 id="about">{t.book.about}</h2>
                {/* Descriptions éditoriales en plusieurs paragraphes (séparés par une ligne vide) */}
                {aboutText
                  .split(/\n\s*\n/)
                  .map((para) => para.trim())
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i} className="prose" dir="auto" style={i > 0 ? { marginTop: 12 } : undefined}>
                      {para}
                    </p>
                  ))}
                {summarySource && (
                  <p className="small-note" style={{ marginTop: 8 }}>
                    <a href={summarySource} target="_blank" rel="noopener">
                      {sc.summarySource}
                    </a>
                  </p>
                )}
              </section>

              {locale === "fr" && <BookGuideSections slug={book.slug} canRead={hasPdf} />}
              {(locale === "en" || locale === "pt" || locale === "es" || locale === "it" || locale === "de") && <StudyPathLink slug={book.slug} canRead={hasPdf} lang={locale} />}

              {hasAudio && (
                <section id="ecouter" aria-labelledby="listen" style={{ scrollMarginTop: 90 }}>
                  <h2 id="listen">{t.book.listenOnline}</h2>
                  <AudioPlayer tracks={audioTracks} totalDuration={book.audioDuration ?? undefined} />
                </section>
              )}

              {authorProfile && (authorProfile.bio || authorProfile.image) && (
                <section aria-labelledby="author">
                  <h2 id="author">{t.book.theAuthor}</h2>
                  <div className="author-card">
                    {authorProfile.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className="avatar"
                        src={authorProfile.image}
                        alt={authorProfile.name}
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <span className="avatar" aria-hidden="true">
                        {[...authorProfile.name][0]}
                      </span>
                    )}
                    <div>
                      <h3 dir="auto">{authorProfile.name}</h3>
                      {authorProfile.bio && (
                        <>
                          <p style={{ whiteSpace: "pre-line" }}>{authorProfile.bio}</p>
                          <BioSource name={authorProfile.name} bio={authorProfile.bio} locale={locale} />
                        </>
                      )}
                      {book.authorSlug && (
                        <Link href={`/auteur/${book.authorSlug}`} className="link-arrow" style={{ marginTop: 8 }}>
                          {t.book.allTheirBooks} <Icon d={I.arrow} />
                        </Link>
                      )}
                    </div>
                  </div>
                </section>
              )}

              {sameAuthorBooks.length > 0 && (
                <section aria-labelledby="same-author">
                  <h2 id="same-author">{t.book.sameAuthor}</h2>
                  <div className="mini-grid">
                    {sameAuthorBooks.map((b) => (
                      <BookMini key={b.slug} book={b} />
                    ))}
                  </div>
                </section>
              )}

              {genreBooks.length > 0 && primaryCategory && (
                <section aria-labelledby="genre">
                  <h2 id="genre">{fmt(t.book.moreOf, { genre: primaryCategoryLabel.toLocaleLowerCase(locale) })}</h2>
                  <div className="mini-grid">
                    {genreBooks.map((b) => (
                      <BookMini key={b.slug} book={b} />
                    ))}
                  </div>
                </section>
              )}

              {bookFaq.length > 0 && (
                <section aria-labelledby="book-faq">
                  <h2 id="book-faq">{sc.bookFaqTitle}</h2>
                  {bookFaq.map((f) => (
                    <details key={f.q} style={{ borderTop: "1px solid var(--line)", padding: "14px 0" }}>
                      <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                        <h3 style={{ display: "inline", fontSize: "inherit", fontWeight: "inherit" }} dir="auto">
                          {f.q}
                        </h3>
                      </summary>
                      <p style={{ marginTop: 8, color: "var(--muted)" }} dir="auto">
                        {f.a}
                      </p>
                    </details>
                  ))}
                </section>
              )}

              <section aria-labelledby="reviews">
                <h2 id="reviews">{t.book.reviews}</h2>
                <Reviews bookId={book.id} isLoggedIn={isLoggedIn} />
                <RatePrompt bookId={book.id} />
              </section>
            </div>

            {/* Un seul encadré court : les boutons Lire / PDF sont déjà dans le bandeau
                (et dans la barre fixe sur mobile) */}
            <aside className="detail-aside" aria-label={t.book.facts}>
              <div className="download-card">
                <h2>{t.book.facts}</h2>
                <dl className="facts">
                  {book.publishedYear && (
                    <div>
                      <dt>{t.book.publication}</dt>
                      <dd>{book.publishedYear}</dd>
                    </div>
                  )}
                  <div>
                    <dt>{t.book.formats}</dt>
                    <dd>
                      {[
                        hasPdf && (book.pdfSize ? `PDF (${formatFileSize(book.pdfSize)})` : "PDF"),
                        book.epubUrl && "EPUB",
                        hasAudio && t.common.audio,
                      ]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt>{t.book.license}</dt>
                    <dd>{byAuthor ? sm.book.licence : t.common.publicDomain}</dd>
                  </div>
                </dl>

                {book.epubUrl && (
                  <>
                    <div className="divider" />
                    <div className="dl-block">
                      <p>{t.book.epubIdeal}</p>
                      <a className="btn btn-outline btn-xl" href={book.epubUrl} target="_blank" rel="noopener noreferrer" data-rate-trigger>
                        <Icon d={I.download} /> {t.book.downloadEpub}
                      </a>
                      <a
                        className="btn btn-outline btn-xl"
                        href="https://www.amazon.com/sendtokindle"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon d={I.external} /> {t.book.sendKindle}
                      </a>
                    </div>
                  </>
                )}

                <div className="notice">
                  <Icon d={I.shield} size={22} />
                  <span>{byAuthor ? sm.book.notice : t.book.publicDomainNotice}</span>
                </div>
                <p className="small-note">
                  {t.book.problem} <Link href="/contact">{t.book.contactUs}</Link>.
                </p>
                <a className="report" href={reportHref}>
                  <Icon d={I.flag} size={16} /> {t.book.report}
                </a>{" "}
                <Link className="small-note" href="/dmca">
                  {t.book.dmcaPolicy}
                </Link>
              </div>

              {!byAuthor && <BuyCard
                locale={locale}
                title={book.title}
                author={book.author}
                isbn={book.isbn}
                hasAudio={hasAudio || book.mediaType === "AUDIO"}
              />}
            </aside>
          </div>

          {relatedBooks.length > 0 && (
            <div className="like-band" style={{ marginInline: "calc(50% - 50vw)" }}>
              <div className="like-inner">
                <div className="section-head">
                  <h2>{t.book.similar}</h2>
                </div>
                <div className="like-grid">
                  {relatedBooks.map((b) => (
                    <BookCard key={b.slug} book={b} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <DesignFooter categories={book.categories.map((c) => c.category)} />
      <BookActionBar
        slug={book.slug}
        readerHref={hasPdf ? readerHref : null}
        downloadHref={hasPdf ? downloadHref : null}
        listenHref={hasAudio ? "#ecouter" : null}
      />
      <MobileTabbar />
    </div>
  );
}
