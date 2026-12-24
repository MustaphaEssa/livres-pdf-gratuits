"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-modal";
import Icon, { I } from "@/components/design/icon";
import { DESCRIPTION_MAX, DESCRIPTION_MIN, type SubmissionValues } from "@/lib/submissions";
import type { SubmitMessages } from "@/i18n/submit";

interface Props {
  m: SubmitMessages;
  locale: string;
  categories: { slug: string; label: string }[];
  languages: { code: string; label: string }[];
  pdfMaxMb: number;
  coverMaxMb: number;
  /** Modification d'une soumission existante (espace auteur) */
  edit?: { id: string; values: SubmissionValues; backHref: string };
  defaults?: { authorName?: string; authorEmail?: string };
}

const EMPTY: SubmissionValues = {
  type: "PDF", title: "", authorName: "", publisherName: "", description: "", categorySlug: "",
  language: "", publishedYear: "", authorEmail: "", authorWebsite: "", externalUrl: "", purchaseUrl: "",
};

export default function SubmissionForm({ m, locale, categories, languages, pdfMaxMb, coverMaxMb, edit, defaults }: Props) {
  const router = useRouter();
  const { user, openAuth } = useAuth();
  const [values, setValues] = useState<SubmissionValues>(edit?.values ?? { ...EMPTY, ...defaults });
  const [cover, setCover] = useState<File | null>(null);
  const [pdf, setPdf] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<{ field?: string; text: string } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const token = useRef("");
  const form = useRef<HTMLFormElement>(null);

  const loadToken = () =>
    fetch("/api/soumissions")
      .then((r) => r.json())
      .then((d) => { token.current = d.token; })
      .catch(() => {});

  useEffect(() => { if (!edit) loadToken(); }, [edit]);

  useEffect(() => {
    if (!cover) return setPreview(null);
    const url = URL.createObjectURL(cover);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [cover]);

  const set = (name: keyof SubmissionValues) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  const fail = (code: string, field?: string) => {
    const errors = m.errors as Record<string, string>;
    setError({ field, text: errors[code] ?? m.errors.generic });
    setProgress(null);
    const el = field ? form.current?.querySelector<HTMLElement>(`[data-field="${field}"]`) : null;
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.querySelector<HTMLElement>("input, select, textarea")?.focus({ preventScroll: true });
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    data.delete("cover");
    data.delete("pdf");
    if (cover) data.set("cover", cover);
    if (pdf && values.type === "PDF") data.set("pdf", pdf);
    if (!edit) {
      if (!cover) return fail("field", "cover");
      if (values.type === "PDF" && !pdf) return fail("field", "pdf");
    }
    if (cover && cover.size > coverMaxMb * 1024 * 1024) return fail("coverSize", "cover");
    if (pdf && pdf.size > pdfMaxMb * 1024 * 1024) return fail("pdfSize", "pdf");
    data.set("token", token.current);
    data.set("locale", locale);

    // XMLHttpRequest : fetch ne donne pas la progression de l'envoi
    const xhr = new XMLHttpRequest();
    xhr.open(edit ? "PATCH" : "POST", edit ? `/api/soumissions/${edit.id}` : "/api/soumissions");
    xhr.upload.onprogress = (ev) => ev.lengthComputable && setProgress(Math.round((ev.loaded / ev.total) * 100));
    xhr.onerror = () => fail("generic");
    xhr.onload = () => {
      let body: { code?: string; field?: string } = {};
      try { body = JSON.parse(xhr.responseText); } catch { /* réponse de proxy non JSON */ }
      if (xhr.status >= 200 && xhr.status < 300) {
        setProgress(null);
        if (edit) {
          router.push(edit.backHref);
          router.refresh();
        } else {
          setDone(true);
          document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        fail(xhr.status === 413 ? "pdfSize" : body.code ?? "generic", body.field);
      }
    };
    setProgress(0);
    xhr.send(data);
  };

  if (done) {
    return (
      <div className="sb-success" role="status">
        <span className="sb-success-mark" aria-hidden="true">✓</span>
        <h3>{m.successTitle}</h3>
        <p>{m.successText}</p>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setValues({ ...EMPTY, authorName: values.authorName, authorEmail: values.authorEmail });
            setCover(null);
            setPdf(null);
            setDone(false);
            loadToken();
          }}
        >
          {m.another}
        </button>
      </div>
    );
  }

  const field = (name: keyof SubmissionValues | "cover" | "pdf" | "rights", label: string, control: ReactNode, opts: { required?: boolean; hint?: string; wide?: boolean } = {}) => (
    <div className={`sb-field${opts.wide ? " sb-wide" : ""}`} data-field={name} data-invalid={error?.field === name || undefined}>
      <label htmlFor={`sb-${name}`}>
        {label} {opts.required ? <span aria-hidden="true">*</span> : <small>({m.optional})</small>}
      </label>
      {control}
      {opts.hint && <p className="sb-hint">{opts.hint}</p>}
      {error?.field === name && <p className="sb-error">{error.text}</p>}
    </div>
  );

  const input = (name: keyof SubmissionValues, extra: Record<string, unknown> = {}) => (
    <input id={`sb-${name}`} name={name} value={values[name]} onChange={set(name)} dir="auto" {...extra} />
  );

  const fileDrop = (name: "cover" | "pdf", file: File | null, setFile: (f: File | null) => void, accept: string) => (
    <label
      className="sb-drop"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        setFile(e.dataTransfer.files[0] ?? null);
      }}
    >
      <input id={`sb-${name}`} type="file" name={name} accept={accept} onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      {name === "cover" && preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="" />
      ) : (
        <Icon d={I.download} size={26} />
      )}
      <span>{file ? `${file.name} — ${(file.size / 1048576).toFixed(1)} ${locale === "fr" ? "Mo" : "MB"}` : m.drop}</span>
    </label>
  );

  return (
    <form ref={form} className="sb-form" onSubmit={submit}>
      {!edit && (
        <p className="sb-account">
          {user ? (
            m.signedIn
          ) : (
            <>
              {m.accountHint}{" "}
              <button type="button" onClick={() => openAuth()}>{m.signIn}</button>
            </>
          )}
        </p>
      )}

      <fieldset className="sb-group">
        <legend>{m.sectionBook}</legend>
        <div className="sb-wide sb-types" data-field="type" role="radiogroup" aria-label={m.type}>
          {([["PDF", m.typePdf, m.typePdfHint], ["LINK", m.typeLink, m.typeLinkHint]] as const).map(([key, label, hint]) => (
            <label key={key} className="sb-type">
              <input type="radio" name="type" value={key} checked={values.type === key} onChange={set("type")} />
              <span><strong>{label}</strong><small>{hint}</small></span>
            </label>
          ))}
        </div>
        {field("title", m.title, input("title", { required: true, minLength: 2, maxLength: 200 }), { required: true, wide: true })}
        {field("authorName", m.authorName, input("authorName", { required: true, minLength: 2, maxLength: 120 }), { required: true })}
        {field("publisherName", m.publisherName, input("publisherName", { maxLength: 120 }))}
        {field(
          "description",
          m.description,
          <>
            <textarea id="sb-description" name="description" rows={7} value={values.description} onChange={set("description")} required minLength={DESCRIPTION_MIN} maxLength={DESCRIPTION_MAX} dir="auto" />
            <p className="sb-count">{values.description.length} / {DESCRIPTION_MAX}</p>
          </>,
          { required: true, wide: true, hint: m.descriptionHint.replace("{min}", String(DESCRIPTION_MIN)) }
        )}
        {field(
          "categorySlug",
          m.category,
          <select id="sb-categorySlug" name="categorySlug" value={values.categorySlug} onChange={set("categorySlug")} required>
            <option value="">{m.choose}</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
          </select>,
          { required: true }
        )}
        {field(
          "language",
          m.language,
          <select id="sb-language" name="language" value={values.language} onChange={set("language")} required>
            <option value="">{m.choose}</option>
            {languages.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>,
          { required: true }
        )}
        {field("publishedYear", m.publishedYear, input("publishedYear", { inputMode: "numeric", pattern: "\\d{4}", maxLength: 4 }))}
      </fieldset>

      <fieldset className="sb-group">
        <legend>{m.sectionFiles}</legend>
        {field("cover", m.cover, fileDrop("cover", cover, setCover, "image/jpeg,image/png,image/webp"), {
          required: !edit,
          hint: edit ? m.keepFile : m.coverHint.replace("{max}", String(coverMaxMb)),
        })}
        {values.type === "PDF"
          ? field("pdf", m.pdf, fileDrop("pdf", pdf, setPdf, "application/pdf,.pdf"), {
              required: !edit,
              hint: edit ? m.keepFile : m.pdfHint.replace("{max}", String(pdfMaxMb)),
            })
          : field("externalUrl", m.externalUrl, input("externalUrl", { type: "url", required: true, placeholder: "https://" }), { required: true })}
      </fieldset>

      <fieldset className="sb-group">
        <legend>{m.sectionAuthor}</legend>
        {field("authorEmail", m.authorEmail, input("authorEmail", { type: "email", required: true, autoComplete: "email" }), { required: true, hint: m.emailHint })}
        {field("authorWebsite", m.authorWebsite, input("authorWebsite", { type: "url", placeholder: "https://" }))}
        {field("purchaseUrl", m.purchaseUrl, input("purchaseUrl", { type: "url", placeholder: "https://" }), { wide: true })}
      </fieldset>

      {!edit && (
        <fieldset className="sb-group" data-field="rights">
          <legend>{m.sectionRights}</legend>
          <label className="sb-check sb-wide"><input type="checkbox" name="rights" required /> <span>{m.rights} *</span></label>
          <label className="sb-check sb-wide"><input type="checkbox" name="distribution" required /> <span>{m.distribution} *</span></label>
          {/* Piège à robots : invisible et hors navigation clavier */}
          <input type="text" name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sb-trap" />
        </fieldset>
      )}

      {error && <p className="sb-alert" role="alert">{error.text}</p>}
      {progress !== null && (
        <div className="sb-progress" role="status">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
          <p>{progress < 100 ? m.sending.replace("{n}", String(progress)) : m.checking}</p>
        </div>
      )}
      <button type="submit" className="btn btn-primary btn-xl" disabled={progress !== null}>
        {edit ? m.save : m.send}
      </button>
    </form>
  );
}
