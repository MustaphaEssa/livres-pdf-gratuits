"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/i18n/config";
import { measure } from "@/lib/measure";

// Écran d'accueil : compte les ouvertures depuis l'icône et, sur iPhone / iPad (Safari
// n'a pas de bouton d'installation), explique comment ajouter le site. Le conseil
// n'apparaît qu'à partir de la deuxième page de la visite, jamais dans le lecteur ni
// dans l'admin, et pas avant 30 jours après avoir été fermé.
const DISMISSED = "ios-home-banner-dismissed";
const PAGES = "ios-home-pages";
const SHOWN = "ios-home-banner-shown";
const OPENED = "home-screen-open";
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;

// « add » reprend le nom exact du menu de Safari dans chaque langue
type Copy = { title: string; before: string; add: string; after: string; close: string };
const COPY: Record<string, Copy> = {
  fr: { title: "Gardez la bibliothèque sous la main", before: "Touchez le bouton Partager de Safari, puis « ", add: "Sur l'écran d'accueil", after: " ».", close: "Compris" },
  en: { title: "Keep the library one tap away", before: "Tap Safari's Share button, then “", add: "Add to Home Screen", after: "”.", close: "Got it" },
  es: { title: "Ten la biblioteca siempre a mano", before: "Toca el botón Compartir de Safari y luego «", add: "Añadir a pantalla de inicio", after: "».", close: "Entendido" },
  ar: { title: "اجعل المكتبة في متناول يدك", before: "اضغط على زر المشاركة في Safari ثم «", add: "إضافة إلى الصفحة الرئيسية", after: "».", close: "حسنًا" },
  de: { title: "Die Bibliothek immer griffbereit", before: "Tippe in Safari auf „Teilen“ und dann auf „", add: "Zum Home-Bildschirm", after: "“.", close: "Verstanden" },
  it: { title: "La biblioteca sempre a portata di mano", before: "Tocca il pulsante Condividi di Safari, poi «", add: "Aggiungi alla schermata Home", after: "».", close: "Ho capito" },
  pt: { title: "Tenha a biblioteca sempre à mão", before: "Toque no botão Compartilhar do Safari e depois em “", add: "Adicionar à Tela de Início", after: "”.", close: "Entendi" },
  nl: { title: "De bibliotheek altijd bij de hand", before: "Tik in Safari op Deel en daarna op ‘", add: "Zet op beginscherm", after: "’.", close: "Begrepen" },
  ru: { title: "Библиотека всегда под рукой", before: "Нажмите «Поделиться» в Safari, затем «", add: "На экран «Домой»", after: "».", close: "Понятно" },
  tr: { title: "Kütüphane hep elinizin altında", before: "Safari'de Paylaş düğmesine, ardından “", add: "Ana Ekrana Ekle", after: "” seçeneğine dokunun.", close: "Anladım" },
  zh: { title: "把图书馆放在手边", before: "点按 Safari 的分享按钮，然后选择“", add: "添加到主屏幕", after: "”。", close: "知道了" },
  ja: { title: "ライブラリをいつでも手元に", before: "Safari の共有ボタンをタップし、「", add: "ホーム画面に追加", after: "」を選びます。", close: "OK" },
};

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

// Safari sur iPhone / iPad : ni autre navigateur, ni navigateur intégré à une application
function isIosSafari() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return (
    ios &&
    /Version\/[\d.]+.*Safari/.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|TikTok|musical_ly|BytedanceWebview|Pinterest|Line\//.test(ua)
  );
}

export default function HomeScreen({ locale }: { locale: string }) {
  const pathname = usePathname() ?? "/";
  const [show, setShow] = useState(false);
  const allowed = !pathname.startsWith("/admin") && !stripLocale(pathname).endsWith("/lire");

  // Ouverture depuis l'icône : une fois par visite
  useEffect(() => {
    if (!isStandalone()) return;
    try {
      if (sessionStorage.getItem(OPENED)) return;
      sessionStorage.setItem(OPENED, "1");
    } catch {}
    measure("pwa:open");
  }, []);

  useEffect(() => {
    if (!isIosSafari() || isStandalone()) return;
    try {
      const at = Number(localStorage.getItem(DISMISSED) || 0);
      if (at && Date.now() - at < SNOOZE_MS) return setShow(false);
      const pages = Number(sessionStorage.getItem(PAGES) || 0) + 1;
      sessionStorage.setItem(PAGES, String(pages));
      if (pages >= 2) setShow(true);
    } catch {
      /* stockage désactivé : pas de conseil, il reviendrait à chaque page */
    }
  }, [pathname]);

  const visible = show && allowed;

  useEffect(() => {
    if (!visible) return;
    try {
      if (sessionStorage.getItem(SHOWN)) return;
      sessionStorage.setItem(SHOWN, "1");
    } catch {}
    measure("ios-banner:shown");
  }, [visible]);

  if (!visible) return null;
  const c = COPY[locale] ?? COPY.en;

  return (
    <div
      role="dialog"
      aria-label={c.title}
      style={{
        position: "fixed",
        left: 12,
        right: 12,
        bottom: "calc(12px + env(safe-area-inset-bottom))",
        zIndex: 60,
        background: "#14213D",
        color: "#fff",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 8px 30px rgba(0,0,0,.35)",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
      }}
    >
      <img src="/apple-icon.png" alt="" width={48} height={48} style={{ borderRadius: 12, flex: "none" }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: "block", fontSize: 15, lineHeight: 1.25 }}>{c.title}</strong>
        <span style={{ display: "block", fontSize: 14, lineHeight: 1.45, marginTop: 4 }}>
          {c.before}
          <strong>{c.add}</strong>
          {c.after}{" "}
          {/* Icône « Partager » de Safari */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FCA311" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "inline", verticalAlign: "-3px" }}>
            <path d="M12 15V3 M8 7l4-4 4 4 M7 11H5v10h14V11h-2" />
          </svg>
        </span>
        <button
          type="button"
          onClick={() => {
            measure("ios-banner:dismiss");
            try {
              localStorage.setItem(DISMISSED, String(Date.now()));
            } catch {}
            setShow(false);
          }}
          style={{ marginTop: 10, background: "#FCA311", color: "#14213D", fontWeight: 700, border: 0, padding: "10px 18px", borderRadius: 10, minHeight: 44, cursor: "pointer" }}
        >
          {c.close}
        </button>
      </div>
    </div>
  );
}
