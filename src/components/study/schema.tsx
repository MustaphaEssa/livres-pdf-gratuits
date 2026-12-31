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
export default function Schema({
  schema,
  path,
  pageLink,
}: {
  schema: StudySchema;
  path: StudyPath;
  pageLink: (page: number, label?: string) => ReactNode;
}) {
  const en = path.lang === "en";
  // « ch. IV » pour un roman, « Stave I », « scène II, 5 », ou le titre du poème
  const name = (n: number) => {
    const unit = path.unitNames?.[n - 1];
    if (unit) return /^[IVX]+, \d+$/.test(unit) ? `${path.unit?.one.toLowerCase()} ${unit}` : unit;
    return `${path.unit ? path.unit.one.toLowerCase() : "ch."} ${toRoman(n)}`;
  };
  const chapter = (n: number) => pageLink(path.chapterPages[n - 1], name(n));
  const [a, b, c] = schema.main ?? [];

  return (
    <div className="schema">
      {a && b && c && schema.links && (
        <>
          <h3>{en ? "The characters" : "Les personnages"}</h3>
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
          <h3>{en ? "The story at a glance" : <>L&apos;action en un coup d&apos;œil</>}</h3>
          <ol className="schema-time">
            {schema.timeline.map((x) => (
              <li key={x.title}>
                <strong>{x.title}</strong>
                <span>{x.text}</span>
                <small>
                  {chapter(x.from)}
                  {x.to > x.from && ` ${en ? "to" : "à"} ${path.unitNames?.[x.to - 1] ?? toRoman(x.to)}`}
                </small>
              </li>
            ))}
          </ol>
        </>
      )}

      <h3>{en ? "Themes and scenes" : "Les thèmes et les scènes"}</h3>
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

      <h3>{en ? "Summary, part by part" : "Le résumé partie par partie"}</h3>
    </div>
  );
}
