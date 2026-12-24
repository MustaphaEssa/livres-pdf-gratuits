"use client";

import { useId, useRef, type ReactNode } from "react";
import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/i18n/format";
import {
  X,
  Rows3,
  Square,
  Columns2,
  BookOpen,
  Volume2,
  Sun,
  Maximize,
  MoveHorizontal,
  Info,
  Flag,
  ZoomIn,
  ZoomOut,
  Download,
  Type,
} from "lucide-react";
import { TEXT_SIZES, type ReaderLayout, type ReaderSettings, type ReaderTheme } from "./settings";
import { useDialog } from "./use-dialog";

interface Props {
  open: boolean;
  onClose: () => void;
  settings: ReaderSettings;
  update: (patch: Partial<ReaderSettings>) => void;
  /** Bas d'écran (mobile) au lieu du tiroir à droite */
  sheet: boolean;
  /** Réglages proposés (l'écran allumé est masqué si le navigateur ne le gère pas) */
  available: { layout: boolean; flip: boolean; sound: boolean; wakeLock: boolean };
  onLayout: (layout: ReaderLayout) => void;
  onFlip: (on: boolean) => void;
  signedIn: boolean;
  reportHref?: string;
  /** Mobile : zoom et téléchargement, absents de la barre d'outils */
  mobileTools?: {
    zoomLabel: string;
    zoomIn: () => void;
    zoomOut: () => void;
    downloadHref: string;
    /** Marque le clic (comptage des téléchargements) */
    downloadSlug?: string;
  };
  /** Mode texte, proposé si le fichier contient du texte */
  text?: { on: boolean; toggle: (on: boolean) => void };
}

export function SettingsPanel({
  open,
  onClose,
  settings,
  update,
  sheet,
  available,
  onLayout,
  onFlip,
  signedIn,
  reportHref,
  mobileTools,
  text,
}: Props) {
  const { t } = useI18n();
  const r = t.reader;
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open, onClose, ref);
  if (!open) return null;

  // En mode texte, disposition, zoom et animation des pages sont sans objet
  const textOn = !!text?.on;
  const sizeIndex = TEXT_SIZES.indexOf(settings.textSize as (typeof TEXT_SIZES)[number]);

  const themes: { id: ReaderTheme; label: string; bg: string; fg: string }[] = [
    { id: "light", label: r.themeLight, bg: "#ffffff", fg: "#1c1b19" },
    { id: "sepia", label: r.themeSepia, bg: "#f3e7d0", fg: "#5b4636" },
    { id: "dark", label: r.themeDark, bg: "#1c1a22", fg: "#e7e3ee" },
  ];

  return (
    <div className="fixed inset-0 z-[120]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`rd-panel absolute flex flex-col bg-(--rd-surface) text-(--rd-text) shadow-2xl outline-none ${
          sheet
            ? "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl"
            : "inset-y-0 end-0 w-[320px] max-w-full border-s border-(--rd-border)"
        }`}
      >
        {sheet && <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-(--rd-border)" aria-hidden="true" />}
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 id={titleId} className="text-base font-semibold" style={{ fontFamily: "var(--ma-serif)" }}>
            {r.settings}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={r.closePanel}
            title={r.closePanel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-(--rd-hover)"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 pb-6">
          {text && (
            <Toggle
              icon={<Type className="h-5 w-5" />}
              label={r.textMode}
              desc={r.textModeDesc}
              checked={text.on}
              onChange={text.toggle}
            />
          )}

          {textOn && (
            <Section title={r.textSize}>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => update({ textSize: TEXT_SIZES[Math.max(0, sizeIndex - 1)] })}
                  disabled={sizeIndex <= 0}
                  aria-label={r.textSmaller}
                  className={sizeBtn}
                  style={{ fontSize: 14 }}
                >
                  A−
                </button>
                <span className="flex-1 truncate text-center" style={{ fontFamily: "var(--ma-serif)", fontSize: settings.textSize }}>
                  Aa
                </span>
                <button
                  type="button"
                  onClick={() => update({ textSize: TEXT_SIZES[Math.min(TEXT_SIZES.length - 1, sizeIndex + 1)] })}
                  disabled={sizeIndex >= TEXT_SIZES.length - 1}
                  aria-label={r.textLarger}
                  className={sizeBtn}
                  style={{ fontSize: 20 }}
                >
                  A+
                </button>
              </div>
            </Section>
          )}

          {mobileTools && !textOn && (
            <Section title={r.zoomLevel}>
              <div className="flex items-center gap-2">
                <button type="button" onClick={mobileTools.zoomOut} aria-label={r.zoomOut} className={smallBtn}>
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="flex-1 text-center text-sm tabular-nums">{mobileTools.zoomLabel}</span>
                <button type="button" onClick={mobileTools.zoomIn} aria-label={r.zoomIn} className={smallBtn}>
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
            </Section>
          )}

          {available.layout && !textOn && (
            <Section title={r.layout}>
              <Segmented
                label={r.layout}
                value={settings.layout}
                onChange={onLayout}
                options={[
                  { id: "scroll", label: r.layoutScroll, icon: <Rows3 className="h-4 w-4" /> },
                  { id: "single", label: r.layoutSingle, icon: <Square className="h-4 w-4" /> },
                  { id: "double", label: r.layoutDouble, icon: <Columns2 className="h-4 w-4" /> },
                ]}
              />
            </Section>
          )}

          {(available.flip || available.sound || available.wakeLock) && (
            <div className="space-y-1">
              {available.flip && !textOn && (
                <Toggle
                  icon={<BookOpen className="h-5 w-5" />}
                  label={r.flip}
                  desc={r.flipDesc}
                  checked={settings.flip}
                  onChange={onFlip}
                />
              )}
              {available.sound && !textOn && (
                <Toggle
                  icon={<Volume2 className="h-5 w-5" />}
                  label={r.sound}
                  desc={r.soundDesc}
                  checked={settings.sound}
                  onChange={(v) => update({ sound: v })}
                />
              )}
              {available.wakeLock && (
                <Toggle
                  icon={<Sun className="h-5 w-5" />}
                  label={r.wakeLock}
                  desc={r.wakeLockDesc}
                  checked={settings.wakeLock}
                  onChange={(v) => update({ wakeLock: v })}
                />
              )}
            </div>
          )}

          <Section title={r.pageColor}>
            <div role="radiogroup" aria-label={r.pageColor} className="grid grid-cols-3 gap-2">
              {themes.map((th) => {
                const on = settings.theme === th.id;
                return (
                  <button
                    key={th.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => update({ theme: th.id })}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-xs transition-colors ${
                      on ? "border-(--rd-accent) ring-2 ring-(--rd-accent)/30" : "border-(--rd-border) hover:bg-(--rd-hover)"
                    }`}
                  >
                    <span
                      className="flex h-12 w-full items-center justify-center rounded-lg border border-black/10 text-lg"
                      style={{ background: th.bg, color: th.fg, fontFamily: "var(--ma-serif)" }}
                      aria-hidden="true"
                    >
                      Aa
                    </span>
                    <span className={on ? "font-semibold" : ""}>{th.label}</span>
                  </button>
                );
              })}
            </div>
          </Section>

          {!textOn && (
            <Section title={r.size}>
              <Segmented
                label={r.size}
                value={typeof settings.zoom === "number" ? null : settings.zoom}
                onChange={(z) => update({ zoom: z })}
                options={[
                  { id: "width", label: r.fitWidth, icon: <MoveHorizontal className="h-4 w-4" /> },
                  { id: "page", label: r.fitPage, icon: <Maximize className="h-4 w-4" /> },
                ]}
              />
              {typeof settings.zoom === "number" && (
                <p className="mt-2 text-xs text-(--rd-muted)">{fmt(r.zoomValue, { n: settings.zoom })}</p>
              )}
            </Section>
          )}

          {mobileTools && (
            <a
              href={mobileTools.downloadHref}
              data-download={mobileTools.downloadSlug}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-(--rd-accent) text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" /> {r.download}
            </a>
          )}

          <div className="space-y-3 border-t border-(--rd-border) pt-4 text-sm">
            <p className="flex gap-2 text-(--rd-muted)">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{signedIn ? r.savedAccount : r.savedHere}</span>
            </p>
            {reportHref && (
              <a href={reportHref} className="flex items-center gap-2 text-(--rd-accent) underline-offset-2 hover:underline">
                <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
                {r.reportPages}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const smallBtn =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-(--rd-border) hover:bg-(--rd-hover)";

const sizeBtn =
  "inline-flex h-11 w-14 items-center justify-center rounded-lg border border-(--rd-border) font-semibold hover:bg-(--rd-hover) disabled:opacity-30";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-(--rd-muted)">{title}</h3>
      {children}
    </section>
  );
}

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T | null;
  onChange: (v: T) => void;
  options: { id: T; label: string; icon: ReactNode }[];
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-xl bg-(--rd-hover) p-1">
      {options.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg px-1 py-2 text-xs transition-colors ${
              on ? "bg-(--rd-surface) font-semibold text-(--rd-accent) shadow-sm" : "text-(--rd-muted) hover:text-(--rd-text)"
            }`}
          >
            {o.icon}
            <span className="w-full truncate text-center">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Toggle({
  icon,
  label,
  desc,
  checked,
  onChange,
}: {
  icon: ReactNode;
  label: string;
  desc: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-start gap-3 rounded-xl p-2 hover:bg-(--rd-hover)">
      <span className="mt-0.5 text-(--rd-accent)" aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="block cursor-pointer text-sm font-medium">
          {label}
        </label>
        <p className="text-xs leading-snug text-(--rd-muted)">{desc}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-(--rd-accent)" : "bg-(--rd-border)"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-[inset-inline-start] ${
            checked ? "start-[22px]" : "start-0.5"
          }`}
        />
      </button>
    </div>
  );
}
