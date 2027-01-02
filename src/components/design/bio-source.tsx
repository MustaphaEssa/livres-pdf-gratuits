import type { Locale } from "@/i18n/config";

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

/**
 * Crédit d'une biographie reprise de Wikipédia (cf. lib/author-bios.ts) : le lien ouvre
 * l'article au nom de l'auteur, ou la recherche si l'article porte un autre titre.
 */
export default function BioSource({ name, locale }: { name: string; locale: Locale }) {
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
