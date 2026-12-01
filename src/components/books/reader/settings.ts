"use client";

import { useSyncExternalStore } from "react";

/**
 * Préférences du lecteur, communes à tous les livres, gardées dans ce navigateur
 * (localStorage, clé versionnée). Le lecteur n'est rendu que côté client : la
 * première lecture du stockage a lieu avant le premier affichage (pas de flash).
 * La dernière page lue et les marque-pages sont, eux, propres à chaque livre.
 */

export type ReaderLayout = "scroll" | "single" | "double";
export type ReaderTheme = "light" | "sepia" | "dark";
/** « page » = page entière, « width » = largeur, nombre = pourcentage */
export type ReaderZoom = "page" | "width" | number;

export interface ReaderSettings {
  layout: ReaderLayout;
  flip: boolean;
  sound: boolean;
  wakeLock: boolean;
  theme: ReaderTheme;
  zoom: ReaderZoom;
  /** Mode texte ; null = automatique (sur téléphone, pour les livres au texte fiable) */
  textMode: boolean | null;
  /** Taille du texte en mode texte (px) */
  textSize: number;
}

export const ZOOM_STEPS = [50, 75, 100, 125, 150, 175, 200] as const;
export const TEXT_SIZES = [16, 18, 20, 22, 25, 28] as const;

export const DEFAULT_SETTINGS: ReaderSettings = {
  layout: "scroll",
  flip: false,
  sound: false,
  wakeLock: false,
  theme: "light",
  zoom: "page",
  textMode: null,
  textSize: 18,
};

const KEY = "reader:settings:v1";

function sanitize(raw: unknown): ReaderSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const pick = <T>(v: unknown, allowed: readonly T[], def: T) => (allowed.includes(v as T) ? (v as T) : def);
  const zoom =
    typeof r.zoom === "number" && (ZOOM_STEPS as readonly number[]).includes(r.zoom)
      ? r.zoom
      : pick<ReaderZoom>(r.zoom, ["page", "width"], DEFAULT_SETTINGS.zoom);
  return {
    layout: pick<ReaderLayout>(r.layout, ["scroll", "single", "double"], DEFAULT_SETTINGS.layout),
    flip: r.flip === true,
    sound: r.sound === true,
    wakeLock: r.wakeLock === true,
    theme: pick<ReaderTheme>(r.theme, ["light", "sepia", "dark"], DEFAULT_SETTINGS.theme),
    zoom,
    textMode: typeof r.textMode === "boolean" ? r.textMode : null,
    textSize: pick<number>(r.textSize, TEXT_SIZES, DEFAULT_SETTINGS.textSize),
  };
}

let state: ReaderSettings | null = null;
let saveFailed = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function load(): ReaderSettings {
  if (state) return state;
  try {
    state = sanitize(JSON.parse(localStorage.getItem(KEY) || "null"));
  } catch {
    state = { ...DEFAULT_SETTINGS };
  }
  return state;
}

function subscribe(cb: () => void) {
  subs.add(cb);
  // Réglages changés dans un autre onglet
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = null;
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    subs.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function getReaderSettings(): ReaderSettings {
  return typeof window === "undefined" ? DEFAULT_SETTINGS : load();
}

export function updateReaderSettings(patch: Partial<ReaderSettings>) {
  state = { ...load(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    saveFailed = true; // stockage plein ou désactivé : le réglage vaut pour cette visite
  }
  emit();
}

/** Signale un enregistrement impossible (réglages, marque-pages) : message discret. */
export function reportSaveError() {
  saveFailed = true;
  emit();
}

export function dismissSaveError() {
  saveFailed = false;
  emit();
}

const getFailed = () => saveFailed;
const serverSettings = () => DEFAULT_SETTINGS;
const serverFailed = () => false;

export function useReaderSettings() {
  const settings = useSyncExternalStore(subscribe, getReaderSettings, serverSettings);
  const failed = useSyncExternalStore(subscribe, getFailed, serverFailed);
  return { settings, update: updateReaderSettings, saveFailed: failed, dismissSaveError };
}
