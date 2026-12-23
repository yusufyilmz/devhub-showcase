import { Card } from "../../../cards/card";
import { layoutStyles } from "./styles";
import type {
  PortfolioEducationListProps,
  PortfolioExperienceListProps,
  PortfolioLanguagesListProps,
  PortfolioProseProps,
  PortfolioSkillListProps,
  PortfolioWorkProps,
} from "./types";

export function PortfolioWork({
  projects,
  title,
  eyebrow,
  viewProject,
  sourceCode,
  visual = false,
}: PortfolioWorkProps) {
  return (
    <section className={layoutStyles.section} id="work">
      <p className={layoutStyles.eyebrow}>{eyebrow}</p>
      <h2>{title}</h2>
      <div
        className={
          visual
            ? "folio-gallery grid grid-cols-2 gap-x-8 gap-y-[50px] max-[600px]:grid-cols-1 max-[600px]:[&_.folio-project:first-child]:col-auto [&_.folio-project:first-child]:col-span-full [&_.folio-project:first-child_.folio-cover]:aspect-video"
            : "folio-project-list [&_.folio-project]:border-b [&_.folio-project]:border-[color-mix(in_srgb,var(--border)_50%,transparent)] [&_.folio-project]:py-7"
        }
      >
        {projects.map((project, index) => (
          <Card asChild interaction="lift" key={project.id} layout="plain">
            <article className="folio-project">
              {visual && (
                <div className="folio-cover mb-6 grid aspect-[4/3] place-items-center overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] border border-border bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary)_10%,transparent),var(--card))] [&_img]:size-full [&_img]:object-cover [&_span]:font-[300_clamp(60px,12vw,180px)_var(--font-geist-mono),monospace] [&_span]:text-[color-mix(in_srgb,var(--primary)_25%,transparent)]">
                  {project.coverImage ? (
                    // Public user supplied images are loaded directly by the visitor;
                    // the app server never fetches arbitrary remote image URLs.
                    // biome-ignore lint/performance/noImgElement: user supplied URL; the browser loads it directly, never the app server.
                    <img
                      alt={project.name}
                      height={600}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      src={project.coverImage}
                      width={800}
                    />
                  ) : (
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  )}
                </div>
              )}
              <div className="folio-project-copy max-w-[800px] [&_.folio-eyebrow]:mb-2">
                <p className={layoutStyles.eyebrow}>{project.company}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.skills.length > 0 && (
                  <p className="folio-tags text-[11px] text-primary">
                    {project.skills.join(" · ")}
                  </p>
                )}
                <div className={layoutStyles.actions}>
                  {project.url && <a href={project.url}>{viewProject} ↗</a>}
                  {project.sourceUrl && <a href={project.sourceUrl}>{sourceCode} ↗</a>}
                </div>
              </div>
            </article>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function PortfolioEducationList({ education: entries, title }: PortfolioEducationListProps) {
  return (
    <section className={layoutStyles.section}>
      <h2>{title}</h2>
      {entries.map((education) => (
        <article className={layoutStyles.experience} key={education.id}>
          <h3>
            {education.degree} · {education.field}
          </h3>
          <p>
            {education.url ? (
              <a href={education.url}>{education.institution}</a>
            ) : (
              education.institution
            )}{" "}
            · {education.period}
          </p>
        </article>
      ))}
    </section>
  );
}

export function PortfolioExperienceList({ experiences, title }: PortfolioExperienceListProps) {
  return (
    <section aria-labelledby="folio-experience" className={layoutStyles.section}>
      <h2 id="folio-experience">{title}</h2>
      {experiences.map((experience) => (
        <article className={layoutStyles.experience} key={experience.id}>
          <div className="folio-row flex justify-between gap-6 max-[600px]:mb-[15px] max-[600px]:flex-col max-[600px]:gap-0 [&_span]:shrink-0 [&_span]:pt-1.5 [&_span]:text-xs [&_span]:text-muted-foreground">
            <h3>{experience.position}</h3>
            <span>{experience.period}</span>
          </div>
          {experience.companyUrl ? (
            <a href={experience.companyUrl} rel="noopener noreferrer">
              {experience.company}
            </a>
          ) : (
            experience.company
          )}
          {experience.achievements.length > 0 && (
            <ul>
              {experience.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  );
}

export function PortfolioLanguagesList({ languages, title }: PortfolioLanguagesListProps) {
  return (
    <section className={layoutStyles.section}>
      <h2>{title}</h2>
      <p>
        {languages.map((language) => `${language.language} (${language.proficiency})`).join(" · ")}
      </p>
    </section>
  );
}

export function PortfolioProse({ paragraphs, title, eyebrow }: PortfolioProseProps) {
  return (
    <section className={layoutStyles.section} id="about">
      <p className={layoutStyles.eyebrow}>{eyebrow}</p>
      <h2>{title}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  );
}

export function PortfolioSkillList({ skills: groups, title }: PortfolioSkillListProps) {
  return (
    <section className={layoutStyles.section}>
      <h2>{title}</h2>
      <dl className="folio-skills grid grid-cols-2 gap-7 max-[600px]:grid-cols-1 [&_dt]:mb-2.5 [&_dt]:text-sm [&_dt]:font-semibold [&_dd]:m-0">
        {Object.entries(groups).map(([group, skills]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{skills.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
