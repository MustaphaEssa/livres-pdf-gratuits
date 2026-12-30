"use client";

import Link from "@/i18n/navigation";
import { useI18n } from "@/components/i18n-provider";
import { categoryLabel } from "@/i18n/format";
import { blogLocaleFor } from "@/i18n/seo";
import { useSiteSettings } from "@/components/settings-provider";
import { socialLinks } from "@/lib/social";
import Logo from "./logo";
import { SUBMIT_NAV } from "@/i18n/submit-nav";
import { EDITORIAL_POLICY_NAV, EDITORIAL_POLICY_PATH } from "@/i18n/editorial-policy-nav";

export default function DesignFooter({
  categories = [],
}: {
  categories?: { name: string; slug: string }[];
}) {
  const { t, locale } = useI18n();
  const social = socialLinks(useSiteSettings());
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col brand">
          <Logo />
          <p>{t.footer.tagline}</p>
          {social.length > 0 && (
            <ul className="footer-social">
              {social.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="footer-col">
          <h2>{t.footer.explore}</h2>
          <Link href="/catalogue">{t.nav.catalogue}</Link>
          <Link href="/livres-audio">{t.nav.audiobooks}</Link>
          <Link href="/collections">{t.nav.collections}</Link>
          <Link href="/auteurs">{t.nav.authors}</Link>
          <Link href="/blog" locale={blogLocaleFor(locale)}>{t.nav.blog}</Link>
        </div>
        <div className="footer-col">
          <h2>{t.footer.genres}</h2>
          {categories.slice(0, 5).map((c) => (
            <Link key={c.slug} href={`/categorie/${c.slug}`}>
              {categoryLabel(t, c)}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <h2>{t.footer.info}</h2>
          <Link href="/submit-book">{SUBMIT_NAV[locale]}</Link>
          <Link href="/a-propos">{t.nav.about}</Link>
          {EDITORIAL_POLICY_NAV[locale] && (
            <Link href={EDITORIAL_POLICY_PATH}>{EDITORIAL_POLICY_NAV[locale]}</Link>
          )}
          <Link href="/contact">{t.footer.contact}</Link>
          <Link href="/dmca">{t.footer.dmca}</Link>
          <Link href="/mentions-legales">{t.footer.legalNotice}</Link>
          <Link href="/confidentialite">{t.footer.privacy}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} livrespdfgratuits.com</span>
        <div>
          <Link href="/mentions-legales">{t.footer.legalNotice}</Link>
          <Link href="/confidentialite">{t.footer.privacy}</Link>
          <Link href="/conditions">{t.footer.terms}</Link>
        </div>
      </div>
    </footer>
  );
}
