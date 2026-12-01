"use client";

import { useEffect } from "react";
import { DOWNLOAD_CLICK_COOKIE, DOWNLOAD_CLICK_TTL } from "@/lib/download-click";

// Toucher, clic, clic du milieu et menu contextuel (« enregistrer le lien »)
const EVENTS = ["pointerdown", "click", "auxclick", "contextmenu"] as const;

/** Note les vrais clics sur les liens marqués « data-download={slug} ». */
export function DownloadClickMarker() {
  useEffect(() => {
    const mark = (event: Event) => {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const slug = event.target.closest("a[data-download]")?.getAttribute("data-download");
      if (!slug) return;
      document.cookie = `${DOWNLOAD_CLICK_COOKIE}=${encodeURIComponent(slug)}; Max-Age=${DOWNLOAD_CLICK_TTL}; Path=/; SameSite=Lax`;
    };
    // En capture : le cookie est posé avant que le navigateur suive le lien
    EVENTS.forEach((name) => document.addEventListener(name, mark, true));
    return () => EVENTS.forEach((name) => document.removeEventListener(name, mark, true));
  }, []);
  return null;
}
