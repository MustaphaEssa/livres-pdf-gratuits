import type { ReactNode } from "react";
import type { StudyPath, StudyPerson, StudySchema } from "@/content/study-paths";
import { toRoman } from "@/lib/study-plan";

const Person = ({ p, key_ }: { p: StudyPerson; key_?: boolean }) => (
  <div className={`schema-person${key_ ? " is-key" : ""}`}>
    <strong>{p.name}</strong>
    <span>{p.role}</span>
  </div>
);

/** Personnages, action et thèmes d'un livre. Chaque chapitre renvoie à sa page dans le PDF. */
const LABELS = {
  fr: { characters: "Les personnages", timeline: "L'action en un coup d'œil", to: "à", themes: "Les thèmes et les scènes", summary: "Le résumé partie par partie" },
  en: { characters: "The characters", timeline: "The story at a glance", to: "to", themes: "Themes and scenes", summary: "Summary, part by part" },
  pt: { characters: "As personagens", timeline: "A ação num relance", to: "a", themes: "Temas e cenas", summary: "Resumo parte por parte" },
  es: { characters: "Los personajes", timeline: "La acción de un vistazo", to: "a", themes: "Temas y escenas", summary: "Resumen parte por parte" },
  it: { characters: "I personaggi", timeline: "L'azione in un colpo d'occhio", to: "a", themes: "Temi e scene", summary: "Riassunto parte per parte" },
  de: { characters: "Die Figuren", timeline: "Die Handlung auf einen Blick", to: "bis", themes: "Themen und Szenen", summary: "Zusammenfassung Teil für Teil" },
  ar: { characters: "الشخصيات", timeline: "الأحداث في لمحة", to: "إلى", themes: "الموضوعات والمشاهد", summary: "الملخص جزءًا جزءًا" },
};

export default function Schema({
  schema,
  path,
  pageLink,
}: {
  schema: StudySchema;
  path: StudyPath;
  pageLink: (page: number, label?: string) => ReactNode;
}) {
  const t = LABELS[path.lang ?? "fr"];
  const one = path.lang === "de" ? path.unit?.one : path.unit?.one.toLowerCase();
  // « ch. IV » pour un roman, « Stave I », « scène II, 5 », ou le titre du poème
  const name = (n: number) => {
    const unit = path.unitNames?.[n - 1];
    if (unit) return /^[IVX]+, \d+$/.test(unit) ? `${one} ${unit}` : unit;
    return `${one ?? "ch."} ${toRoman(n)}`;
  };
  const chapter = (n: number) => pageLink(path.chapterPages[n - 1], name(n));
  const [a, b, c] = schema.main ?? [];

  return (
    <div className="schema">
      {a && b && c && schema.links && (
        <>
          <h3>{t.characters}</h3>
          <div className="schema-main">
            <Person p={a} />
            <p className="schema-link">{schema.links[0]}</p>
            <Person p={b} key_ />
            <p className="schema-link">{schema.links[1]}</p>
            <Person p={c} key_ />
          </div>
        </>
      )}
      {schema.crime && (
        <p className="schema-crime">
          {schema.crime.text} ({chapter(schema.crime.chapter)})
        </p>
      )}
      {schema.others && (
        <div className="schema-others">
          {schema.others.map((p) => (
            <Person key={p.name} p={p} />
          ))}
        </div>
      )}

      {schema.timeline && (
        <>
          <h3>{t.timeline}</h3>
          <ol className="schema-time">
            {schema.timeline.map((x) => (
              <li key={x.title}>
                <strong>{x.title}</strong>
                <span>{x.text}</span>
                <small>
                  {chapter(x.from)}
                  {x.to > x.from && ` ${t.to} ${path.unitNames?.[x.to - 1] ?? toRoman(x.to)}`}
                </small>
              </li>
            ))}
          </ol>
        </>
      )}

      <h3>{t.themes}</h3>
      <ul className="schema-themes">
        {schema.themes.map((t) => (
          <li key={t.name}>
            <strong>{t.name}</strong>
            <span>
              {t.scenes.map((x, i) => (
                <span key={x.label}>
                  {i > 0 && " · "}
                  {x.label} ({chapter(x.chapter)})
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>

      <h3>{t.summary}</h3>
    </div>
  );
}
