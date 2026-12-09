import { cn } from "cn";
import { Languages } from "lucide-react";

import {
  formatPortfolioPeriod,
  getPortfolioCopy,
  type PortfolioProfile,
  type PortfolioSection,
  sectionRendererViews,
  selectPortfolioContent,
} from "@shared/types";

import { Card } from "../../cards";
import {
  Section,
  SectionAccordion,
  SectionCarousel,
  SectionGrid,
  type SectionItem,
  SectionTabs,
} from "../../layout";
import { educationPlaceholders } from "../careers-section/education-placeholders";
import { configuredSectionInlineStyle1, configuredSectionStyles } from "./styles";
import type { ConfiguredSectionOptions, SectionViewOptions } from "./types";

function sectionItems(
  profile: PortfolioProfile,
  kind: PortfolioSection["kind"],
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
export function ConfiguredSection({
  profile,
  section,
  previewId,
  emptyState,
  renderItemControl,
  showEducationExample,
}: ConfiguredSectionOptions) {
  if (!section.settings.visible) return null;
  const items = sectionItems(
    selectPortfolioContent(profile),
    section.kind,
    showEducationExample,
  ).map((item) => ({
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
  const view = sectionRendererViews[section.renderer];
  const direction = ["cards", "gallery", "list"].includes(view)
    ? profile.sectionSettings?.[section.kind]?.direction
    : undefined;
  if (showEducationExample && section.kind === "education" && !profile.education.length) {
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
  const text = getPortfolioCopy(profile.portfolioLanguage);
  const label = section.kind === "languages" ? text.spokenLanguages : text[section.kind];
  const props = { items, label };
  if (section.renderer === "language-cards") {
    return (
      <LanguageCards
        direction={direction}
        id={previewId ?? section.kind}
        portfolioType={profile.portfolioType}
        {...props}
      />
    );
  }
  return (
    <section
      className={configuredSectionStyles.element1}
      data-direction={direction}
      id={
        previewId ??
        (profile.portfolioType === "engineer" || !profile.portfolioType
          ? ({
              about: "about-me",
              education: "educations",
              experience: "experiences",
              languages: "languages",
              projects: "projects",
              skills: "skills",
            }[section.kind] ?? section.kind)
          : section.kind === "projects"
            ? "work"
            : section.kind)
      }
    >
      <h2>{label}</h2>
      <SectionView renderer={section.renderer} {...props} />
    </section>
  );
}

function LanguageCards({
  direction,
  id,
  items,
  label,
  portfolioType = "engineer",
}: Pick<SectionViewOptions, "items" | "label"> & {
  direction?: "row" | "column";
  id: string;
  portfolioType: PortfolioProfile["portfolioType"];
}) {
  return (
    <Section
      className={cn(
        "@container",
        portfolioType !== "engineer" &&
          "folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px]",
      )}
      eyebrow=""
      sectionId={id}
      title={label}
    >
      <ul
        className={cn(
          "m-0 grid min-w-0 list-none gap-md p-0",
          direction !== "column" && "@min-[36rem]:grid-cols-2 @min-[60rem]:grid-cols-3",
        )}
        data-direction={direction}
      >
        {items.map((item) => (
          <Card asChild interaction="static" key={item.id} layout="plain" surface="portfolio">
            <li className="flex min-w-0 flex-row items-center gap-md border-border/75 p-md">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Languages aria-hidden="true" className="size-5" />
              </span>
              <div className="flex min-w-0 flex-col items-start gap-xs">
                <h3 className="m-0 wrap-anywhere text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
                <div className="min-w-0 text-sm text-muted-foreground wrap-anywhere empty:hidden [&_p]:m-0">
                  {item.content}
                </div>
              </div>
            </li>
          </Card>
        ))}
      </ul>
    </Section>
  );
}

function SectionView({ renderer, items, label }: SectionViewOptions) {
  const view = sectionRendererViews[renderer];
  if (view === "timeline")
    return (
      <ol className={configuredSectionStyles.element2}>
        {items.map((item) => (
          <li key={item.id}>
            <h3>{item.title}</h3>
            {item.content}
          </li>
        ))}
      </ol>
    );
  if (view === "accordion")
    return (
      <SectionAccordion
        defaultOpenItemId={renderer === "skill-accordion" ? items[0]?.id : undefined}
        items={items}
        label={label}
      />
    );
  if (view === "tabs") return <SectionTabs items={items} label={label} />;
  if (view === "carousel") return <SectionCarousel items={items} label={label} />;
  if (view === "cards") return <SectionGrid items={items} label={label} />;
  if (view === "gallery") return <SectionGrid items={items} label={label} variant="gallery" />;
  return (
    <div className={view === "list" ? "section-view-list" : undefined}>
      {items.map((item) => (
        <article key={item.id}>
          <h3>{item.title}</h3>
          {item.content}
        </article>
      ))}
    </div>
  );
}
