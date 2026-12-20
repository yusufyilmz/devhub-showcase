import { SectionCollection } from "../../sections/core/SectionCollection";
import { Section } from "../../sections/core/section";
import type { SectionItem } from "../../sections/core/types";
import { formatPortfolioPeriod, getPortfolioCopy } from "../languages";
import { configuredSectionInlineStyle1, configuredSectionStyles } from "./configured-styles";
import type { ConfiguredContent, ConfiguredSectionViewProps } from "./configured-types";
import { educationPlaceholders } from "./education-placeholders";
import { Languages } from "./Languages";

function sectionItems(
  profile: ConfiguredContent,
  kind: ConfiguredSectionViewProps["kind"],
  showEducationExample = false,
): SectionItem[] {
  const text = getPortfolioCopy(profile.portfolioLanguage);
  const period = (start: string, end: string | null) =>
    formatPortfolioPeriod(start, end, profile.portfolioLanguage);
  switch (kind) {
    case "about":
      return [
        {
          content: (
            <>
              {(profile.about.length ? profile.about : [profile.summary]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </>
          ),
          id: "about",
          title: profile.name,
        },
      ];
    case "projects":
      return profile.projects.map((item) => ({
        content: (
          <>
            {item.coverImage && (
              // biome-ignore lint/performance/noImgElement: user supplied URL; the browser loads it directly, never the app server.
              <img
                alt={item.name}
                height={600}
                loading="lazy"
                referrerPolicy="no-referrer"
                src={item.coverImage}
                style={configuredSectionInlineStyle1}
                width={800}
              />
            )}
            <p>{item.company}</p>
            <p>{item.description}</p>
            <p>{item.skills.join(" · ")}</p>
            {item.url && (
              <p>
                <a href={item.url}>{text.viewProject} ↗</a>
              </p>
            )}
            {item.sourceUrl && (
              <p>
                <a href={item.sourceUrl}>{text.sourceCode} ↗</a>
              </p>
            )}
          </>
        ),
        id: item.id,
        title: item.name,
      }));
    case "experience":
      return profile.experiences.map((item) => ({
        content: (
          <>
            {item.companyUrl ? <a href={item.companyUrl}>{item.company}</a> : item.company}
            <p>{period(item.start, item.end)}</p>
            <ul>
              {item.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </>
        ),
        id: item.id,
        title: item.position,
      }));
    case "education":
      return profile.education.map((item) => {
        const institution = item.institution.trim();
        const degree =
          item.degree.trim() || (showEducationExample ? educationPlaceholders.degree : "");
        const field =
          item.field.trim() || (showEducationExample ? educationPlaceholders.field : "");
        return {
          content: (
            <>
              {institution && item.url && item.url !== "https://" ? (
                <a href={item.url}>{institution}</a>
              ) : (
                institution ||
                (showEducationExample && (
                  <span className="text-muted-foreground">{educationPlaceholders.institution}</span>
                ))
              )}
              <p>{period(item.start, item.end)}</p>
            </>
          ),
          id: item.id,
          title: [degree, field].filter(Boolean).join(" · "),
        };
      });
    case "skills":
      return Object.entries(profile.skills).map(([group, skills]) => ({
        content: <p>{skills.join(" · ")}</p>,
        id: group,
        title: group,
      }));
    case "languages":
      return profile.languages.map((item) => ({
        content: item.proficiency && <p>{item.proficiency}</p>,
        id: item.id,
        title: item.language,
      }));
  }
}
export function ConfiguredSectionView({
  profile,
  kind,
  view,
  direction,
  openFirst,
  languageCards,
  engineer,
  emptyEducation,
  previewId,
  emptyState,
  renderItemControl,
  showEducationExample,
}: ConfiguredSectionViewProps) {
  const items = sectionItems(profile, kind, showEducationExample).map((item) => ({
    ...item,
    content: renderItemControl ? (
      <>
        {renderItemControl(item.id)}
        {item.content}
      </>
    ) : (
      item.content
    ),
  }));
  if (showEducationExample && kind === "education" && emptyEducation) {
    items.push({
      content: (
        <p>
          {educationPlaceholders.institution}{" "}
          <span className="text-muted-foreground">(example)</span>
        </p>
      ),
      id: "education-example",
      title: `${educationPlaceholders.degree} · ${educationPlaceholders.field}`,
    });
  }
  if (!items.length) return emptyState ?? null;

  const anchors: Partial<Record<ConfiguredSectionViewProps["kind"], string>> = engineer
    ? { about: "about-me", education: "educations", experience: "experiences" }
    : { projects: "work" };
  const anchor = previewId ?? anchors[kind] ?? kind;
  const text = getPortfolioCopy(profile.portfolioLanguage);
  const label = kind === "languages" ? text.spokenLanguages : text[kind];
  if (languageCards) {
    return (
      <Languages
        className={
          !engineer
            ? "folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px]"
            : undefined
        }
        direction={direction}
        id={anchor}
        languages={items.map((item) => ({
          id: item.id,
          language: item.title,
          proficiency: item.content,
        }))}
        title={label}
      />
    );
  }
  return (
    <Section
      className={configuredSectionStyles.element1}
      data-direction={direction}
      id={anchor}
      layout="custom"
    >
      <h2>{label}</h2>
      <SectionCollection
        defaultOpenItemId={openFirst ? items[0]?.id : undefined}
        items={items}
        label={label}
        listClassName={view === "list" ? "section-view-list" : undefined}
        timelineClassName={configuredSectionStyles.element2}
        view={view}
      />
    </Section>
  );
}
