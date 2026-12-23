import type { CvContentPreviewProps } from "./types";

export function CvContentPreview(cv: CvContentPreviewProps) {
  return (
    <article
      aria-label="CV content preview"
      className="editor-cv-content [padding:24px] [background:var(--card)] [border:1px_solid_var(--border)] [border-radius:8px] [&_h3]:[margin-block:20px_12px] [font-size:14px] [font-weight:600] [&_h2]:[font-size:24px] [&_p]:[font-size:12px] [line-height:1.7] [overflow-wrap:anywhere] [&_li]:[font-size:12px] [&_article]:[margin-block:16px] [&_ul]:[padding-left:18px] [list-style:disc]"
    >
      <h2>{cv.name}</h2>
      <p>{cv.title}</p>
      <p>{cv.contact}</p>
      <p>{cv.summary}</p>
      {cv.experiences.length > 0 && <h3>{cv.experienceLabel}</h3>}
      {cv.experiences.map((item) => (
        <article key={item.id}>
          <strong>
            {item.company} · {item.position}
          </strong>
          <p>{item.period}</p>
          <ul>
            {[...new Set(item.achievements)].map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </article>
      ))}
      {cv.projects.map((item) => (
        <article key={item.id}>
          <strong>{item.name}</strong>
          <p>{item.description}</p>
          <p>{item.skills.join(", ")}</p>
        </article>
      ))}
      {cv.education.map((item) => (
        <article key={item.id}>
          <strong>{item.institution}</strong>
          <p>
            {item.degree} · {item.field}
          </p>
          <p>{item.period}</p>
        </article>
      ))}
      {Object.entries(cv.skills).map(([group, skills]) => (
        <p key={group}>
          <strong>{group}</strong> · {skills.join(", ")}
        </p>
      ))}
      {cv.languages.map((item) => (
        <p key={item.id}>
          {item.language} · {item.proficiency}
        </p>
      ))}
    </article>
  );
}
