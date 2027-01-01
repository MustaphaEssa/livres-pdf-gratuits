"use client";

import { useState, type ReactNode } from "react";
import type { StudyHomeUi } from "@/content/study-home-i18n";
import { fmt } from "@/i18n/format";

const STAGES = ["college", "lycee", "universite"] as const;

/** Nombre de livres montrés sur l'accueil ; la liste complète est sur /preparer. */
const SHOWN = 5;

interface Item {
  key: string;
  country: string;
  stages: string[];
  card: ReactNode;
}

export interface ExplorerProgramme {
  id: string;
  country: string;
  stage: string;
  title: string;
  source?: { label: string; url: string };
}

/** Filtre par pays et par niveau. Toutes les cartes sont dans la page : le filtre ne fait que les masquer. */
export default function StudyExplorer({
  ui,
  programmes,
  programmesHref,
  items,
}: {
  ui: StudyHomeUi;
  programmes: ExplorerProgramme[];
  programmesHref: string;
  items: Item[];
}) {
  const countries = [...new Set(programmes.map((p) => p.country))].filter((name) => items.some((i) => i.country === name));
  const [country, setCountry] = useState(countries[0] ?? "");
  const [stage, setStage] = useState("");
  const inCountry = items.filter((i) => i.country === country);
  const matching = inCountry.filter((i) => !stage || i.stages.includes(stage));
  const visible = new Set(matching.slice(0, SHOWN).map((i) => i.key));
  const stages = STAGES.filter((id) => inCountry.some((i) => i.stages.includes(id)));
  const lists = programmes.filter((p) => p.country === country && (!stage || p.stage === stage));
  const sources = [...new Map(lists.flatMap((p) => (p.source ? [[p.source.url, p.source]] : []))).values()];
  const unsourced = lists.some((p) => !p.source);

  return (
    <>
      <div className="ap-filters">
        <div className="ap-countries" role="group" aria-label={ui.countries}>
          {countries.map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              aria-pressed={country === name}
              onClick={() => {
                setCountry(name);
                setStage("");
              }}
            >
              {name}
            </button>
          ))}
        </div>
        {stages.length > 1 && (
          <div className="ap-stages" role="group" aria-label={ui.levels}>
            {(["", ...stages] as const).map((id) => (
              <button key={id} type="button" aria-pressed={stage === id} onClick={() => setStage(id)}>
                {ui.stages[id || "all"]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="ap-context">
        <p className="ap-list-name">{lists.map((p) => p.title).join(" · ")}</p>
        <p className="ap-source">
          {sources.length > 0 && (
            <>
              {ui.source}{" "}
              {sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && " ; "}
                  <a href={s.url} rel="noopener">
                    {s.label}
                  </a>
                </span>
              ))}
              .{" "}
            </>
          )}
          {unsourced && ui.unsourced}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {fmt(ui.live, { shown: visible.size, total: matching.length, country })}
      </p>
      <ul className="ap-grid" key={`${country}|${stage}`}>
        {items.map((i) => (
          <li key={i.key} hidden={!visible.has(i.key)}>
            {i.card}
          </li>
        ))}
      </ul>

      <p className="ap-more">
        <a href={`${programmesHref}#${lists[0]?.id ?? ""}`} className="btn btn-outline">
          {fmt(ui.more, { country })}
        </a>
        {matching.length > visible.size && (
          <span>{fmt(ui.shown, { shown: visible.size, total: matching.length })}</span>
        )}
      </p>
    </>
  );
}
