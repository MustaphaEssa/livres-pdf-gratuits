"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "@/i18n/navigation";
import type { StudyPath } from "@/content/study-paths";
import { buildStudyPlan, pagesToRead, toRoman } from "@/lib/study-plan";
import { STUDY_STRINGS, type StudyStrings } from "./strings";
import Schema from "./schema";
import { useAuth } from "@/components/auth/auth-modal";
import { EMPTY, mergeProgress, percentDone, type Saved } from "@/lib/study-progress";

const ALL_TABS = ["planning", "comprendre", "analyse", "quiz", "citations", "oral", "fiche"] as const;
type Tab = (typeof ALL_TABS)[number];

const DEFAULT_DAYS = 14;
const REVISION_TABS = { quiz: "quiz", citations: "citations", oral: "oral", all: "quiz" } as const;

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

/** « avant *décisif* après » → le passage entre astérisques est surligné. */
function Proof({ text, lang }: { text: string; lang?: string }) {
  return (
    <blockquote lang={lang} dir="auto">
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

  const { user, loadingUser, openAuth } = useAuth();
  const uid = useRef<string | null>(null);
  const savedRef = useRef<Saved>(EMPTY);

  const store = (next: Saved) => {
    savedRef.current = next;
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };
  const push = (next: Saved) => {
    fetch("/api/parcours", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug: path.bookSlug, uid: uid.current, saved: next }),
      keepalive: true,
    }).catch(() => {});
  };
  const withDate = (s: Saved) =>
    !s.date || !(daysUntil(s.date) >= 1) ? { ...s, date: iso(addDays(today(), DEFAULT_DAYS)) } : s;

  useEffect(() => {
    let s = EMPTY;
    try {
      s = { ...EMPTY, ...JSON.parse(localStorage.getItem(storageKey) ?? "{}") };
    } catch {}
    s = withDate(s);
    savedRef.current = s;
    setSaved(s);
    setReady(true);
  }, [storageKey]);

  // Élève connecté : on rapproche ce navigateur et le compte
  useEffect(() => {
    uid.current = null;
    if (!ready || !user) return;
    let cancelled = false;
    fetch(`/api/parcours?slug=${encodeURIComponent(path.bookSlug)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        uid.current = data.uid;
        const { merged, push: send } = mergeProgress(savedRef.current, data.saved, data.uid);
        store(withDate(merged));
        if (send) push(merged);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [ready, user?.email, path.bookSlug]);

  const update = (patch: Partial<Saved>) => {
    const next = { ...savedRef.current, ...patch, at: Date.now() };
    store(next);
    if (uid.current) push(next);
  };

  const s = STUDY_STRINGS[path.lang ?? "fr"];
  const [comma, pageAbbr] = path.lang === "ar" ? ["،", "ص"] : [",", "p."];
  const unit = path.unit ?? s.unit;
  const TABS = ALL_TABS.filter((t) => t !== "analyse" || path.analysis);
  const isCollection = Boolean(path.unitNames) && (path.isCollection || path.unit?.one === "Poème" || path.unit?.one === "Poema" || path.unit?.one === "Série");
  const unitName = (i: number) => path.unitNames?.[i] ?? toRoman(i + 1);
  const days = ready ? (saved.date ? daysUntil(saved.date) : NaN) : DEFAULT_DAYS;
  const valid = days >= 1;
  const plan = useMemo(
    () => (valid ? buildStudyPlan(path.chapterPages, path.lastPage, days, path.chapterEnds) : null),
    [path, days, valid]
  );

  const rows = useMemo(() => {
    if (!plan) return [];
    const reading = plan.reading.map((d) => {
      const units = Array.from({ length: d.last - d.first + 1 }, (_, i) => d.first + i);
      const ends = path.chapterEnds;
      return {
        keys: units.map((u) => `c${u}`),
        // Chapitres choisis : on les nomme un par un, « de 1 à 7 » ferait lire ceux du milieu
        title: ends
          ? units.map(unitName).join("; ")
          : d.first === d.last
            ? `${unit.one} ${unitName(d.first)}`
            : s.range(unit.many, unitName(d.first), unitName(d.last)),
        text: ends ? s.pages(units.map((u) => (path.chapterPages[u] === ends[u] ? ends[u] : `${path.chapterPages[u]}-${ends[u]}`)).join(", ")) : s.fromPage(d.fromPage),
        page: d.fromPage as number | null,
        tab: null as Tab | null,
      };
    });
    const steps = plan.revision === 3 ? (["quiz", "citations", "oral"] as const) : plan.revision === 1 ? (["all"] as const) : [];
    const revision = steps.map((k) => ({
      keys: [`r-${k}`],
      title: s.revision[k].title,
      text: s.revision[k].text,
      page: null,
      tab: REVISION_TABS[k] as Tab | null,
    }));
    return [...reading, ...revision];
  }, [plan]);

  const isDone = (keys: string[]) => keys.every((k) => saved.done.includes(k));
  const toggle = (keys: string[], on: boolean) =>
    update({ done: on ? [...new Set([...saved.done, ...keys])] : saved.done.filter((k) => !keys.includes(k)) });
  const next = rows.findIndex((r) => !isDone(r.keys));

  const chaptersRead = saved.done.filter((k) => /^c\d+$/.test(k)).length;
  const progress = percentDone(path, saved);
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
    const i = TABS.indexOf(tab);
    const t = TABS[(i + step + TABS.length) % TABS.length];
    setTab(t);
    document.getElementById(`tab-${t}`)?.focus();
  };

  const readHref = (page: number) => `/livre/${path.bookSlug}/lire#page=${page}`;
  const pageLink = (page: number, label = s.page(page)) => (
    <Link href={readHref(page)} target="_blank" rel="nofollow" prefetch={false} className="study-link">
      {label}
    </Link>
  );
  const panel = (t: Tab, children: ReactNode) => {
    const after = TABS[TABS.indexOf(t) + 1] as Tab | undefined;
    return (
      <section role="tabpanel" id={`panel-${t}`} aria-labelledby={`tab-${t}`} hidden={tab !== t}>
        {children}
        {after && (
          <p className="study-next">
            <button type="button" className="btn btn-outline" onClick={() => open(after)}>
              {s.nextStep(s.tabs[after])}
            </button>
          </p>
        )}
      </section>
    );
  };

  const dateFormat = useMemo(() => new Intl.DateTimeFormat(s.dateLocale, { weekday: "short", day: "numeric", month: "short" }), [s]);
  const readingDays = plan?.reading.length ?? 0;

  return (
    <div className="study">
      <header className="study-hero">
        <div className="study-cover">{cover}</div>
        <div>
          <h1>{s.heading(path.title)}</h1>
          <p>{path.lead}</p>
          <p className="study-exam">
            {path.exam}. {s.theme(path.theme)}.
          </p>
        </div>
        <div className="study-date">
          <label htmlFor="exam-date">{s.examDate}</label>
          <input
            type="date"
            id="exam-date"
            value={ready ? (saved.date ?? "") : ""}
            min={ready ? iso(addDays(today(), 1)) : undefined}
            onChange={(e) => update({ date: e.target.value || null })}
          />
          <p aria-live="polite">
            {!ready
              ? s.dateHint
              : plan
                ? s.summary(days, readingDays, Math.ceil(pagesToRead(path.chapterPages, path.lastPage, path.chapterEnds) / readingDays), plan.revision)
                : s.pickDate}
          </p>
          {ready && !loadingUser && (
            <p className="study-account">
              {user ? (
                s.accountSaved
              ) : (
                <button type="button" onClick={() => openAuth({ mode: "signup", reason: s.accountReason })}>
                  {s.accountInvite}
                </button>
              )}
            </p>
          )}
        </div>
      </header>

      <div className="study-cols" ref={mainRef}>
        <div className="study-nav">
          <p className="study-progress" id="study-progress">
            {s.progress(progress)}
          </p>
          <div className="study-bar" role="progressbar" aria-labelledby="study-progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <i style={{ width: `${progress}%` }} />
          </div>
          <div className="study-tabs" role="tablist" aria-label={s.steps} onKeyDown={onTabKey}>
            {TABS.map((t) => (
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
                {s.tabs[t]}
                {badge[t] && <small>{badge[t]}</small>}
              </button>
            ))}
          </div>
        </div>

        <div>
          {panel(
            "planning",
            <>
              <h2>{s.planningTitle}</h2>
              <p className="study-sub">{s.planningSub}</p>
              {!plan && <p>{s.noPlan}</p>}
              <ol className="study-days">
                {rows.map((r, i) => (
                  <li key={r.keys[0]} className={`${isDone(r.keys) ? "is-done" : ""} ${ready && i === next ? "is-next" : ""}`}>
                    <input
                      type="checkbox"
                      checked={isDone(r.keys)}
                      onChange={(e) => toggle(r.keys, e.target.checked)}
                      aria-label={s.doneLabel(r.title)}
                    />
                    <span className="study-when">
                      {!ready ? s.day(i + 1) : i === 0 ? s.today : dateFormat.format(addDays(today(), i))}
                    </span>
                    <span className="study-what">
                      <strong>
                        <bdi>{r.title}</bdi>
                      </strong>
                      <span>{r.text}</span>
                    </span>
                    {r.page ? (
                      <Link
                        href={readHref(r.page)}
                        target="_blank"
                        rel="nofollow"
                        prefetch={false}
                        aria-label={s.readLabel(r.title)}
                        className={`btn ${ready && i === next ? "btn-primary" : "btn-outline-accent"}`}
                      >
                        {s.read}
                      </Link>
                    ) : (
                      <button type="button" className="btn btn-outline-accent" onClick={() => open(r.tab!)}>
                        {s.open}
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
              <h2>{s.understandTitle}</h2>
              <p className="study-sub">{s.understandSub}</p>
              {path.schema && <Schema schema={path.schema} path={path} pageLink={pageLink} />}
              {path.parts.map((p, i) => (
                <details key={p.title} open={i === 0} className="study-part">
                  <summary>
                    <h3>{p.title}</h3>
                    <span><bdi>
                      {p.units
                        ? p.units.map((u) => (path.unitNames ? unitName(u - 1) : `${unit.one} ${unitName(u - 1)}`)).join(", ")
                        : p.from === p.to
                          ? `${unit.one} ${unitName(p.from! - 1)}`
                          : s.range((path.lang === "de" ? unit.many : unit.many.toLowerCase()), unitName(p.from! - 1), unitName(p.to! - 1))}
                    </bdi></span>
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
                      s.readFrom(path.chapterPages[(p.units?.[0] ?? p.from!) - 1])
                    )}
                    <label>
                      <input
                        type="checkbox"
                        checked={saved.parts.includes(i)}
                        onChange={(e) =>
                          update({ parts: e.target.checked ? [...saved.parts, i] : saved.parts.filter((x) => x !== i) })
                        }
                      />
                      {s.understood}
                    </label>
                  </div>
                </details>
              ))}
              {path.article && (
                <p className="study-more">
                  <Link href={`/blog/${path.article.slug}`} className="study-link">
                    {path.article.label}
                  </Link>
                </p>
              )}
            </>
          )}

          {path.analysis &&
            panel(
              "analyse",
              <>
                <h2>{s.analysisTitle}</h2>
                <p className="study-sub">{s.analysisSub}</p>
                {path.analysis.sections.map((x, i) => (
                  <details key={x.title} open={i === 0} className="study-part">
                    <summary>
                      <h3>{x.title}</h3>
                    </summary>
                    {x.paragraphs.map((p) => (
                      <p key={p} style={{ marginBottom: 12 }}>
                        {p}
                      </p>
                    ))}
                  </details>
                ))}
                <h3 style={{ margin: "28px 0 4px" }}>{s.passagesTitle}</h3>
                <ol className="study-quotes">
                  {path.analysis.passages.map((x) => (
                    <li key={x.title}>
                      <strong>{x.title}</strong>
                      <blockquote lang={path.textLang} dir="auto">{s.quote(x.quote)}</blockquote>
                      {x.meaning && <p className="study-meaning">{x.meaning}</p>}
                      <p>
                        {x.comment} {pageLink(x.page)}
                      </p>
                    </li>
                  ))}
                </ol>
                <h3 style={{ margin: "28px 0 4px" }}>{s.questionsTitle}</h3>
                {path.analysis.questions.map((x) => (
                  <details key={x.question} className="study-part">
                    <summary>
                      <h4>{x.question}</h4>
                    </summary>
                    <ol style={{ paddingInlineStart: 20 }}>
                      {x.plan.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ol>
                  </details>
                ))}
              </>
            )}
          {panel(
            "quiz",
            <Quiz s={s} path={path} pageLink={pageLink} onFinish={(n) => update({ best: Math.max(saved.best ?? 0, n) })} />
          )}
          {panel("citations", <Quotes s={s} path={path} pageLink={pageLink} />)}
          {panel("oral", <Oral s={s} path={path} pageLink={pageLink} active={tab === "oral"} />)}

          {panel(
            "fiche",
            <>
              <div className="study-noprint">
                <h2>{s.sheetTitle}</h2>
                <p className="study-sub">{s.sheetSub}</p>
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                  {s.print}
                </button>
              </div>
              <article className="study-sheet">
                <h3 className="study-sheet-title">
                  {path.title}{comma} {path.author}{comma} {path.period ?? (path.year < 0 ? `${-path.year} BC` : path.year)}
                </h3>
                <p>{s.sheetTheme(path.theme)}</p>
                <h4>{isCollection ? s.collection : s.story}</h4>
                <p>{path.sheet.story}</p>
                <div className="study-two">
                  <div>
                    <h4>{isCollection ? s.figures : s.people}</h4>
                    <ul>
                      {path.sheet.people.map((x) => (
                        <li key={x.name}>
                          <strong>{x.name}</strong>{path.lang ? ":" : " :"} {x.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>{s.themesTitle}</h4>
                    <ul>
                      {path.sheet.themes.map((x) => (
                        <li key={x.name}>
                          <strong>{x.name}</strong>{path.lang ? ":" : " :"} {x.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h4>{s.quotesToKeep}</h4>
                <ul>
                  {path.sheet.quotes.map((i) => (
                    <li key={i}>
                      <bdi lang={path.textLang}>{s.quote(`${path.quotes[i].start} ${path.quotes[i].end}`)}</bdi> ({pageAbbr} {path.quotes[i].page})
                    </li>
                  ))}
                </ul>
                <h4>{s.passages}</h4>
                <ul>
                  {path.sheet.passages.map((x) => (
                    <li key={x.name}>
                      {x.name}{path.lang ? ":" : " :"} {pageAbbr} {x.page}
                    </li>
                  ))}
                </ul>
                <p className="study-sheet-foot">{s.sheetFoot}</p>
              </article>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type PageLink = (page: number, label?: string) => ReactNode;

function Quiz({ s, path, pageLink, onFinish }: { s: StudyStrings; path: StudyPath; pageLink: PageLink; onFinish: (good: number) => void }) {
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
      <h2>{s.quizTitle}</h2>
      <p className="study-sub">{s.quizSub(total)}</p>
      <div className="study-quiz" ref={boxRef}>
        {path.quiz.map((q, i) => {
          const given = answers[i];
          const answered = given !== undefined;
          return (
            <div key={q.question} hidden={i !== index}>
              <p className="study-count">
                {s.questionOf(i + 1, total)}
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
                      {given === q.answer ? s.right : s.wrong(q.options[q.answer])}
                    </strong>
                    <Proof text={q.proof} lang={path.textLang} />
                    <div className="study-row">
                      {pageLink(q.page, s.seePage(q.page))}
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          if (i + 1 === total) onFinish(good);
                          goTo(i + 1);
                        }}
                      >
                        {i + 1 < total ? s.nextQuestion : s.result}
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
              {s.score(good, total)}
            </h3>
            {missed.length ? (
              <>
                <p>{s.toReread}</p>
                <ul className="study-missed">
                  {missed.map((q) => (
                    <li key={q.question}>
                      {pageLink(q.page)} : {q.question}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p>{s.allRight}</p>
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
              {s.retry}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function Quotes({ s, path, pageLink }: { s: StudyStrings; path: StudyPath; pageLink: PageLink }) {
  const themes = useMemo(() => [...new Set(path.quotes.map((q) => q.theme))], [path]);
  const [theme, setTheme] = useState<string | null>(null);
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState<number[]>([]);
  return (
    <>
      <h2>{s.quotesTitle(path.quotes.length)}</h2>
      <p className="study-sub">{s.quotesSub}</p>
      <div className="chips" role="group" aria-label={s.themes}>
        {[null, ...themes].map((t) => (
          <button key={t ?? "tous"} type="button" className="chip" aria-pressed={theme === t} onClick={() => setTheme(t)}>
            {t ?? s.all}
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
          {s.hideEnd}
        </label>
      </div>
      <ol className="study-quotes">
        {path.quotes.map((q, i) => (
          <li key={q.start} hidden={theme !== null && q.theme !== theme}>
            <blockquote lang={path.textLang} dir="auto">
              {s.quoteOpen}
              {q.start}{" "}
              {hide && !shown.includes(i) ? (
                <button type="button" className="study-hidden" aria-label={s.showEnd} onClick={() => setShown([...shown, i])}>
                  {q.end}
                </button>
              ) : hide ? (
                <mark>{q.end}</mark>
              ) : (
                q.end
              )}
              {s.quoteClose}
            </blockquote>
            {q.meaning && <p className="study-meaning">{q.meaning}</p>}
            <p>
              {q.use} {pageLink(q.page)}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

function Oral({ s, path, pageLink, active }: { s: StudyStrings; path: StudyPath; pageLink: PageLink; active: boolean }) {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(s.oralSeconds);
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
    if (!left) setLeft(s.oralSeconds);
    setRunning(!running);
  };
  const another = () => {
    setIndex((index + 1 + Math.floor(Math.random() * (path.oral.length - 1))) % path.oral.length);
    setLeft(s.oralSeconds);
    setRunning(false);
    setHints(false);
  };

  return (
    <>
      <h2>{s.oralTitle}</h2>
      <p className="study-sub">{s.oralSub}</p>
      {path.oral.map((o, i) => (
        <div key={o.question} hidden={i !== index}>
          <div className="study-oral">
            <small>{s.oralLabel}</small>
            <h3>{o.question}</h3>
            <div className="study-row">
              <span className="study-timer" role="timer">
                {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
              </span>
              <button type="button" className="btn btn-gold" onClick={start}>
                {running ? s.pause : left === s.oralSeconds ? s.start : left ? s.resume : s.restart}
              </button>
              <button type="button" className="btn btn-outline" onClick={another}>
                {s.another}
              </button>
              <button type="button" className="btn btn-outline" aria-expanded={hints} onClick={() => setHints(!hints)}>
                {hints ? s.hideHints : s.showHints}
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
