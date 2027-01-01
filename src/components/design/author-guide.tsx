import Link from "@/i18n/navigation";
import type { Locale } from "@/i18n/config";
import { AUTHOR_GUIDES, AUTHOR_GUIDE_TITLES } from "@/content/author-guides";

/** « Par où commencer ? » en haut d'une page d'auteur ; rien si l'auteur n'a pas de guide dans cette langue. */
export default function AuthorGuide({ slug, locale }: { slug: string; locale: Locale }) {
  const guide = AUTHOR_GUIDES[slug]?.[locale];
  const titles = AUTHOR_GUIDE_TITLES[locale];
  if (!guide || !titles) return null;
  return (
    <section className="author-guide" aria-labelledby="author-guide-title">
      <h2 id="author-guide-title">{titles.heading}</h2>
      {guide.text.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <h3>{titles.books}</h3>
      <ul>
        {guide.start.map((b) => (
          <li key={b.slug}>
            <Link href={`/livre/${b.slug}`}>{b.title}</Link>
            <span>{b.why[0].toUpperCase() + b.why.slice(1)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
