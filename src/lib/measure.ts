"use client";

import type { MeasureEvent } from "@/lib/measure-events";

/** Compteur anonyme ; « keepalive » : l'envoi survit au départ de la page. */
export function measure(event: MeasureEvent) {
  const body = JSON.stringify({ event, touch: navigator.maxTouchPoints > 1 });
  fetch("/api/mesure", { method: "POST", body, keepalive: true }).catch(() => {});
}
