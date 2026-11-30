"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLocaleRouter as useRouter } from "@/i18n/navigation";
import { useI18n } from "@/components/i18n-provider";
import { Loader2 } from "lucide-react";
import { getReading, saveReading, syncReading } from "@/lib/reading-progress";
import { useReadingBeacon } from "@/lib/reading-beacon";

const PdfViewer = dynamic(
  () => import("@/components/books/pdf-viewer").then((m) => m.PdfViewer),
  {
    ssr: false,
    loading: () => <Opening />,
  }
);

function Opening() {
  const { t } = useI18n();
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center gap-2 bg-[#faf6ef] text-[#5d584f]">
      <Loader2 className="h-5 w-5 animate-spin" /> {t.reader.opening}
    </div>
  );
}

/**
 * Lecteur PDF en page dédiée (/livre/[slug]/lire).
 * - Ouvre à la page indiquée dans l'URL (#page=N), sinon à la dernière page lue.
 * - Met à jour l'URL (lien partageable) et mémorise la position (localStorage),
 *   avec le titre et la couverture pour « Reprendre la lecture » (accueil, fiche).
 * - Fermer revient à la fiche du livre.
 */
export function ReaderClient({
  pdfUrl,
  title,
  slug,
  author,
  coverImage,
  language,
  reportHref,
}: {
  pdfUrl: string;
  title: string;
  slug: string;
  author: string;
  coverImage?: string | null;
  language?: string | null;
  reportHref?: string;
}) {
  const router = useRouter();
  const [initialPage, setInitialPage] = useState<number | null>(null);

  // Détermine la page de départ : hash d'URL prioritaire, sinon reprise locale.
  // Connecté : on attend la position du compte (au plus 1,5 s) pour reprendre là où
  // la lecture s'est arrêtée sur un autre appareil.
  useEffect(() => {
    let cancelled = false;
    const m = window.location.hash.match(/page=(\d+)/i);
    if (m) {
      setInitialPage(parseInt(m[1], 10) || 1);
      syncReading();
      return;
    }
    Promise.race([syncReading(), new Promise((r) => setTimeout(r, 1500))]).then(() => {
      if (!cancelled) setInitialPage(getReading(slug)?.page ?? 1);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const { locale } = useI18n();
  const track = useReadingBeacon(slug, locale); // statistiques de lecture

  const saveRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onPageChange = useCallback(
    (page: number, total: number) => {
      track(page, total);
      // Lien partageable sans empiler l'historique
      try {
        history.replaceState(null, "", `#page=${page}`);
      } catch {
        /* ignore */
      }
      if (saveRef.current) clearTimeout(saveRef.current);
      saveRef.current = setTimeout(() => {
        saveReading({ slug, title, author, coverImage, language, page, total });
      }, 400);
    },
    [slug, title, author, coverImage, language, track]
  );

  const onClose = useCallback(() => {
    router.push(`/livre/${slug}`);
  }, [router, slug]);

  if (initialPage === null) {
    return <Opening />;
  }

  return (
    <PdfViewer
      pdfUrl={pdfUrl}
      title={title}
      author={author}
      slug={slug}
      language={language}
      reportHref={reportHref}
      initialPage={initialPage}
      onPageChange={onPageChange}
      onClose={onClose}
    />
  );
}
