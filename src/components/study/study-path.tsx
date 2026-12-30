"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "@/i18n/navigation";
import type { StudyPath } from "@/content/study-paths";
import { buildStudyPlan, toRoman } from "@/lib/study-plan";

const TABS = [
  ["planning", "Mon planning"],
  ["comprendre", "Comprendre"],
  ["quiz", "Quiz avec preuve"],
  ["citations", "Citations"],
  ["oral", "S'entraîner à l'oral"],
  ["fiche", "Ma fiche"],
] as const;
type Tab = (typeof TABS)[number][0];

const DEFAULT_DAYS = 14;
const ORAL_SECONDS = 120;
const REVISION = {
  quiz: { tab: "quiz", title: "Faire le quiz", text: "Relire les passages ratés" },
  citations: { tab: "citations", title: "Apprendre les citations", text: "Cinq suffisent, bien comprises" },
  oral: { tab: "oral", title: "S'entraîner à l'oral", text: "Puis relire la fiche" },
  all: { tab: "quiz", title: "Quiz, citations et fiche", text: "Une seule journée de révision" },
} as const;

interface Saved {
  date: string | null;
  /** Chapitres lus et révisions faites : changer la date ne les efface pas */
  done: string[];
  parts: number[];
  best: number | null;
}
const EMPTY: Saved = { date: null, done: [], parts: [], best: null };

const today = () => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d;
};
const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const daysUntil = (date: string) => Math.round((new Date(`${date}T12:00`).getTime() - today().getTime()) / 864e5);
const plural = (n: number) => (n > 1 ? "s" : "");

/** « avant *décisif* après » → le passage entre astérisques est surligné. */
function Proof({ text }: { text: string }) {
  return (
    <blockquote>
      {text
        .replace(/_/g, "")
        .split("*")
        .map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : s))}
    </blockquote>
  );
}

export default function StudyPathView({ path, cover }: { path: StudyPath; cover: ReactNode }) {
  const storageKey = `parcours:${path.bookSlug}`;
  const [tab, setTab] = useState<Tab>("planning");
  const [saved, setSaved] = useState<Saved>(EMPTY);
  // Les dates dépendent du visiteur : absentes du HTML du serveur, ajoutées à l'ouverture.
  const [ready, setReady] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let s = EMPTY;
    try {
      s = { ...EMPTY, ...JSON.parse(localStorage.getItem(storageKey) ?? "{}") };
    } catch {}
    if (!s.date || !(daysUntil(s.date) >= 1)) s = { ...s, date: iso(addDays(today(), DEFAULT_DAYS)) };
    setSaved(s);
    setReady(true);
  }, [storageKey]);

  const update = (patch: Partial<Saved>) => {
    const next = { ...saved, ...patch };
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  const unit = path.unit ?? { one: "Chapitre", many: "Chapitres" };
  const unitName = (i: number) => path.unitNames?.[i] ?? toRoman(i + 1);
  const days = ready ? (saved.date ? daysUntil(saved.date) : NaN) : DEFAULT_DAYS;
  const valid = days >= 1;
  const plan = useMemo(
    () => (valid ? buildStudyPlan(path.chapterPages, path.lastPage, days) : null),
    [path, days, valid]
  );

  const rows = useMemo(() => {
    if (!plan) return [];
    const reading = plan.reading.map((d) => ({
      keys: Array.from({ length: d.last - d.first + 1 }, (_, i) => `c${d.first + i}`),
      title:
        d.first === d.last
          ? `${unit.one} ${unitName(d.first)}`
          : `${unit.many} ${unitName(d.first)} à ${unitName(d.last)}`,
      text: `à partir de la page ${d.fromPage}`,
      page: d.fromPage as number | null,
      tab: null as Tab | null,
    }));
    const steps = plan.revision === 3 ? (["quiz", "citations", "oral"] as const) : plan.revision === 1 ? (["all"] as const) : [];
    const revision = steps.map((k) => ({
      keys: [`r-${k}`],
      title: REVISION[k].title as string,
      text: REVISION[k].text as string,
      page: null,
      tab: REVISION[k].tab as Tab | null,
    }));
    return [...reading, ...revision];
  }, [plan]);

  const isDone = (keys: string[]) => keys.every((k) => saved.done.includes(k));
  const toggle = (keys: string[], on: boolean) =>
    update({ done: on ? [...new Set([...saved.done, ...keys])] : saved.done.filter((k) => !keys.includes(k)) });
  const next = rows.findIndex((r) => !isDone(r.keys));

  const chaptersRead = saved.done.filter((k) => /^c\d+$/.test(k)).length;
  const progress = Math.round(
    (chaptersRead / path.chapterPages.length) * 60 +
      (saved.parts.length / path.parts.length) * 20 +
      ((saved.best ?? 0) / path.quiz.length) * 20
  );
  const badge: Partial<Record<Tab, string>> = {
    planning: chaptersRead ? `${chaptersRead}/${path.chapterPages.length}` : "",
    comprendre: saved.parts.length ? `${saved.parts.length}/${path.parts.length}` : "",
    quiz: saved.best === null ? "" : `${saved.best}/${path.quiz.length}`,
  };

  const open = (t: Tab, scroll = true) => {
    setTab(t);
    if (!scroll) return;
    requestAnimationFrame(() => {
      document.getElementById(`tab-${t}`)?.focus({ preventScroll: true });
      mainRef.current?.scrollIntoView({ block: "start" });
    });
  };
  const onTabKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = TABS.findIndex(([t]) => t === tab);
    const t = TABS[(i + step + TABS.length) % TABS.length][0];
    setTab(t);
    document.getElementById(`tab-${t}`)?.focus();
  };

  const readHref = (page: number) => `/livre/${path.bookSlug}/lire#page=${page}`;
  const pageLink = (page: number, label = `page ${page}`) => (
    <Link href={readHref(page)} target="_blank" rel="nofollow" prefetch={false} className="study-link">
      {label}
    </Link>
  );
  const panel = (t: Tab, children: ReactNode) => {
    const after = TABS[TABS.findIndex(([x]) => x === t) + 1];
    return (
      <section role="tabpanel" id={`panel-${t}`} aria-labelledby={`tab-${t}`} hidden={tab !== t}>
        {children}
        {after && (
          <p className="study-next">
            <button type="button" className="btn btn-outline" onClick={() => open(after[0])}>
              Étape suivante : {after[1]}
            </button>
          </p>
        )}
      </section>
    );
  };

  const dateFormat = useMemo(() => new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" }), []);
  const readingDays = plan?.reading.length ?? 0;

  return (
    <div className="study">
      <header className="study-hero">
        <div className="study-cover">{cover}</div>
        <div>
          <h1>Je prépare {path.title}</h1>
          <p>{path.lead}</p>
          <p className="study-exam">
            {path.exam}. Parcours : {path.theme}.
          </p>
        </div>
        <div className="study-date">
          <label htmlFor="exam-date">Date de mon examen</label>
          <input
            type="date"
            id="exam-date"
            value={ready ? (saved.date ?? "") : ""}
            min={ready ? iso(addDays(today(), 1)) : undefined}
            onChange={(e) => update({ date: e.target.value || null })}
          />
          <p aria-live="polite">
            {!ready
              ? "Votre planning se règle sur cette date."
              : plan
                ? `${days} jour${plural(days)} devant vous : ${readingDays} pour lire, environ ${Math.ceil(
                    (path.lastPage - 1) / readingDays
                  )} pages par jour${plan.revision ? `, puis ${plan.revision} pour réviser` : ""}.`
                : "Choisissez une date à venir."}
          </p>
        </div>
      </header>

      <div className="study-cols" ref={mainRef}>
        <div className="study-nav">
          <p className="study-progress" id="study-progress">
            Parcours terminé à {progress} %
          </p>
          <div className="study-bar" role="progressbar" aria-labelledby="study-progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <i style={{ width: `${progress}%` }} />
          </div>
          <div className="study-tabs" role="tablist" aria-label="Étapes" onKeyDown={onTabKey}>
            {TABS.map(([t, label]) => (
              <button
                key={t}
                type="button"
                role="tab"
                id={`tab-${t}`}
                aria-controls={`panel-${t}`}
                aria-selected={tab === t}
                tabIndex={tab === t ? 0 : -1}
                onClick={() => setTab(t)}
              >
                {label}
                {badge[t] && <small>{badge[t]}</small>}
              </button>
            ))}
          </div>
        </div>

        <div>
          {panel(
            "planning",
            <>
              <h2>Mon planning</h2>
              <p className="study-sub">Chaque journée finit avec un texte complet. Cochez ce que vous avez lu.</p>
              {!plan && <p>Indiquez la date de votre examen en haut de la page pour voir votre planning.</p>}
              <ol className="study-days">
                {rows.map((r, i) => (
                  <li key={r.keys[0]} className={`${isDone(r.keys) ? "is-done" : ""} ${ready && i === next ? "is-next" : ""}`}>
                    <input
                      type="checkbox"
                      checked={isDone(r.keys)}
                      onChange={(e) => toggle(r.keys, e.target.checked)}
                      aria-label={`${r.title} : terminé`}
                    />
                    <span className="study-when">
                      {!ready ? `Jour ${i + 1}` : i === 0 ? "Aujourd'hui" : dateFormat.format(addDays(today(), i))}
                    </span>
                    <span className="study-what">
                      <strong>{r.title}</strong>
                      <span>{r.text}</span>
                    </span>
                    {r.page ? (
                      <Link
                        href={readHref(r.page)}
                        target="_blank"
                        rel="nofollow"
                        prefetch={false}
                        aria-label={`Lire : ${r.title}`}
                        className={`btn ${ready && i === next ? "btn-primary" : "btn-outline-accent"}`}
                      >
                        Lire
                      </Link>
                    ) : (
                      <button type="button" className="btn btn-outline-accent" onClick={() => open(r.tab!)}>
                        Ouvrir
                      </button>
                    )}
                  </li>
                ))}
              </ol>
            </>
          )}

          {panel(
            "comprendre",
            <>
              <h2>Ai-je bien compris ?</h2>
              <p className="study-sub">
                Lisez d&apos;abord le texte, puis ouvrez le résumé. Il dévoile tout, fin comprise.
              </p>
              {path.parts.map((p, i) => (
                <details key={p.title} open={i === 0} className="study-part">
                  <summary>
                    <h3>{p.title}</h3>
                    <span>
                      {p.units
                        ? p.units.map((u) => unitName(u - 1)).join(", ")
                        : `${unit.many.toLowerCase()} ${unitName(p.from! - 1)} à ${unitName(p.to! - 1)}`}
                    </span>
                  </summary>
                  <p>{p.summary}</p>
                  <ul>
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="study-row">
                    {pageLink(
                      path.chapterPages[(p.units?.[0] ?? p.from!) - 1],
                      `Lire à partir de la page ${path.chapterPages[(p.units?.[0] ?? p.from!) - 1]}`
                    )}
                    <label>
                      <input
                        type="checkbox"
                        checked={saved.parts.includes(i)}
                        onChange={(e) =>
                          update({ parts: e.target.checked ? [...saved.parts, i] : saved.parts.filter((x) => x !== i) })
                        }
                      />
                      J&apos;ai lu et compris
                    </label>
                  </div>
                </details>
              ))}
              <p className="study-more">
                <Link href={`/blog/${path.article.slug}`} className="study-link">
                  {path.article.label}
                </Link>
              </p>
            </>
          )}

          {panel(
            "quiz",
            <Quiz path={path} pageLink={pageLink} onFinish={(n) => update({ best: Math.max(saved.best ?? 0, n) })} />
          )}
          {panel("citations", <Quotes path={path} pageLink={pageLink} />)}
          {panel("oral", <Oral path={path} pageLink={pageLink} active={tab === "oral"} />)}

          {panel(
            "fiche",
            <>
              <div className="study-noprint">
                <h2>Ma fiche de la veille</h2>
                <p className="study-sub">Une page à imprimer et à relire avant l&apos;examen.</p>
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                  Imprimer la fiche
                </button>
              </div>
              <article className="study-sheet">
                <h3 className="study-sheet-title">
                  {path.title}, {path.author}, {path.year}
                </h3>
                <p>Parcours : {path.theme}</p>
                <h4>{path.unitNames && !path.unit?.one.startsWith("Scène") ? "Le recueil" : "L'histoire"}</h4>
                <p>{path.sheet.story}</p>
                <div className="study-two">
                  <div>
                    <h4>{path.unitNames && !path.unit?.one.startsWith("Scène") ? "Les figures" : "Les personnages"}</h4>
                    <ul>
                      {path.sheet.people.map((x) => (
                        <li key={x.name}>
                          <strong>{x.name}</strong> : {x.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Les thèmes</h4>
                    <ul>
                      {path.sheet.themes.map((x) => (
                        <li key={x.name}>
                          <strong>{x.name}</strong> : {x.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h4>Les citations à retenir</h4>
                <ul>
                  {path.sheet.quotes.map((i) => (
                    <li key={i}>
                      « {path.quotes[i].start} {path.quotes[i].end} » (p. {path.quotes[i].page})
                    </li>
                  ))}
                </ul>
                <h4>Les passages à revoir</h4>
                <ul>
                  {path.sheet.passages.map((x) => (
                    <li key={x.name}>
                      {x.name} : p. {x.page}
                    </li>
                  ))}
                </ul>
                <p className="study-sheet-foot">livrespdfgratuits.com, pages du PDF du site</p>
              </article>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type PageLink = (page: number, label?: string) => ReactNode;

function Quiz({ path, pageLink, onFinish }: { path: StudyPath; pageLink: PageLink; onFinish: (good: number) => void }) {
  const total = path.quiz.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);
  const good = answers.filter((a, i) => a === path.quiz[i].answer).length;
  const missed = path.quiz.filter((q, i) => answers[i] !== undefined && answers[i] !== q.answer);

  const goTo = (i: number) => {
    setIndex(i);
    requestAnimationFrame(() => boxRef.current?.querySelector<HTMLElement>("[data-current]")?.focus({ preventScroll: true }));
  };

  return (
    <>
      <h2>Quiz avec preuve</h2>
      <p className="study-sub">{total} questions, dans l&apos;ordre du livre. Après chaque réponse, vous voyez le passage exact.</p>
      <div className="study-quiz" ref={boxRef}>
        {path.quiz.map((q, i) => {
          const given = answers[i];
          const answered = given !== undefined;
          return (
            <div key={q.question} hidden={i !== index}>
              <p className="study-count">
                Question {i + 1} sur {total}
              </p>
              <h3 tabIndex={-1} data-current={i === index ? "" : undefined}>
                {q.question}
              </h3>
              {q.options.map((o, k) => (
                <button
                  key={o}
                  type="button"
                  className={`study-option ${answered && k === q.answer ? "is-right" : answered && k === given ? "is-wrong" : ""}`}
                  disabled={answered}
                  onClick={() => setAnswers([...answers, k])}
                >
                  {o}
                </button>
              ))}
              <div aria-live="polite">
                {answered && (
                  <div className="study-proof">
                    <strong className={given === q.answer ? "is-right" : "is-wrong"}>
                      {given === q.answer ? "Bonne réponse." : `Ce n'est pas ça. La bonne réponse : ${q.options[q.answer]}.`}
                    </strong>
                    <Proof text={q.proof} />
                    <div className="study-row">
                      {pageLink(q.page, `Voir la page ${q.page} du livre`)}
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          if (i + 1 === total) onFinish(good);
                          goTo(i + 1);
                        }}
                      >
                        {i + 1 < total ? "Question suivante" : "Voir mon résultat"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {index === total && (
          <div>
            <h3 tabIndex={-1} data-current="">
              {good} bonne{plural(good)} réponse{plural(good)} sur {total}
            </h3>
            {missed.length ? (
              <>
                <p>À relire :</p>
                <ul className="study-missed">
                  {missed.map((q) => (
                    <li key={q.question}>
                      {pageLink(q.page)} : {q.question}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p>Vous connaissez bien le livre. Passez aux citations.</p>
            )}
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: 18 }}
              onClick={() => {
                setAnswers([]);
                goTo(0);
              }}
            >
              Refaire le quiz
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function Quotes({ path, pageLink }: { path: StudyPath; pageLink: PageLink }) {
  const themes = useMemo(() => [...new Set(path.quotes.map((q) => q.theme))], [path]);
  const [theme, setTheme] = useState<string | null>(null);
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState<number[]>([]);
  return (
    <>
      <h2>{path.quotes.length} citations à connaître</h2>
      <p className="study-sub">Choisissez un thème. Pour les apprendre, cachez la fin et essayez de la retrouver.</p>
      <div className="chips" role="group" aria-label="Thèmes">
        {[null, ...themes].map((t) => (
          <button key={t ?? "tous"} type="button" className="chip" aria-pressed={theme === t} onClick={() => setTheme(t)}>
            {t ?? "Tous"}
          </button>
        ))}
      </div>
      <div className="study-row">
        <label>
          <input
            type="checkbox"
            checked={hide}
            onChange={(e) => {
              setHide(e.target.checked);
              setShown([]);
            }}
          />
          Cacher la fin des citations
        </label>
      </div>
      <ol className="study-quotes">
        {path.quotes.map((q, i) => (
          <li key={q.start} hidden={theme !== null && q.theme !== theme}>
            <blockquote>
              «&nbsp;{q.start}{" "}
              {hide && !shown.includes(i) ? (
                <button type="button" className="study-hidden" aria-label="Montrer la fin" onClick={() => setShown([...shown, i])}>
                  {q.end}
                </button>
              ) : hide ? (
                <mark>{q.end}</mark>
              ) : (
                q.end
              )}
              &nbsp;»
            </blockquote>
            <p>
              {q.use} {pageLink(q.page)}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

function Oral({ path, pageLink, active }: { path: StudyPath; pageLink: PageLink; active: boolean }) {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(ORAL_SECONDS);
  const [running, setRunning] = useState(false);
  const [hints, setHints] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (left > 0) return;
    setRunning(false);
    setHints(true);
  }, [left]);
  // Changer d'étape met le minuteur en pause
  useEffect(() => {
    if (!active) setRunning(false);
  }, [active]);

  const start = () => {
    if (!left) setLeft(ORAL_SECONDS);
    setRunning(!running);
  };
  const another = () => {
    setIndex((index + 1 + Math.floor(Math.random() * (path.oral.length - 1))) % path.oral.length);
    setLeft(ORAL_SECONDS);
    setRunning(false);
    setHints(false);
  };

  return (
    <>
      <h2>S&apos;entraîner à l&apos;oral</h2>
      <p className="study-sub">Répondez à voix haute pendant deux minutes, puis comparez avec les pistes.</p>
      {path.oral.map((o, i) => (
        <div key={o.question} hidden={i !== index}>
          <div className="study-oral">
            <small>Question possible à l&apos;entretien</small>
            <h3>{o.question}</h3>
            <div className="study-row">
              <span className="study-timer" role="timer">
                {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
              </span>
              <button type="button" className="btn btn-gold" onClick={start}>
                {running ? "Pause" : left === ORAL_SECONDS ? "Démarrer" : left ? "Reprendre" : "Recommencer"}
              </button>
              <button type="button" className="btn btn-outline" onClick={another}>
                Autre question
              </button>
              <button type="button" className="btn btn-outline" aria-expanded={hints} onClick={() => setHints(!hints)}>
                {hints ? "Cacher les pistes" : "Voir les pistes"}
              </button>
            </div>
          </div>
          <ul className="study-hints" hidden={!hints}>
            {o.hints.map((h) => (
              <li key={h.label}>
                <strong>{h.label}.</strong> {h.text} {pageLink(h.page)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
