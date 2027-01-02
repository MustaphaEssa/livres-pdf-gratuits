import type { Locale } from "@/i18n/config";
import OWN_BIOS from "@/content/own-bios.json";

const LABELS: Record<Locale, string> = {
  fr: "Biographie : Wikipédia (licence CC BY-SA)",
  en: "Biography: Wikipedia (CC BY-SA license)",
  ar: "السيرة: ويكيبيديا (رخصة CC BY-SA)",
  es: "Biografía: Wikipedia (licencia CC BY-SA)",
  de: "Biografie: Wikipedia (Lizenz CC BY-SA)",
  it: "Biografia: Wikipedia (licenza CC BY-SA)",
  pt: "Biografia: Wikipédia (licença CC BY-SA)",
  nl: "Biografie: Wikipedia (licentie CC BY-SA)",
  ru: "Биография: Википедия (лицензия CC BY-SA)",
  tr: "Biyografi: Vikipedi (CC BY-SA lisansı)",
  zh: "作者简介：维基百科（CC BY-SA 许可）",
  ja: "著者紹介：ウィキペディア（CC BY-SA ライセンス）",
};

// Présentations écrites pour le site : pas de crédit Wikipédia
const OWN = new Set(Object.values(OWN_BIOS).flatMap((texts) => Object.values(texts)));

/**
 * Crédit d'une biographie reprise de Wikipédia (cf. lib/author-bios.ts) : le lien ouvre
 * l'article au nom de l'auteur, ou la recherche si l'article porte un autre titre.
 */
export default function BioSource({ name, bio, locale }: { name: string; bio: string; locale: Locale }) {
  if (OWN.has(bio)) return null;
  // « S. (Sabine) Baring-Gould » → « Sabine Baring-Gould », le titre de l'article
  const search = name.replace(/^.*\(([^)]+)\)\s*(?=\S)/, "$1 ");
  const query = new URLSearchParams({ title: "Special:Search", go: "Go", search });
  return (
    <p className="small-note" style={{ marginTop: 8 }}>
      <a href={`https://${locale}.wikipedia.org/w/index.php?${query}`} target="_blank" rel="noopener">
        {LABELS[locale]}
      </a>
    </p>
  );
}
