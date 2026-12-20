import { Card } from "../../cards/card";
import { PortfolioSection as Section } from "../../sections/core/PortfolioSection";
import { SectionFrame } from "../../sections/core/section-frame";
import { SectionHeading } from "../../sections/core/section-heading";
import { getPortfolioCopy } from "../languages";
import { ExperienceList } from "./ExperienceList";
import { compareExperienceDates } from "./experience-order";
import type { ExperienceSectionOptions } from "./experience-types";

export function ExperienceSection({
  experiences,
  direction = "vertical",
  language = "en",
  layout = "role-dossier",
}: ExperienceSectionOptions) {
  if (layout === "career-history") {
    return <CareerHistory experiences={experiences} language={language} />;
  }
  const text = getPortfolioCopy(language);

  return (
    <Section
      eyebrow={text.experience}
      sectionId="experiences"
      subtitle={text.experienceSubtitle}
      title={text.experience}
    >
      <ExperienceList direction={direction} experiences={experiences} language={language} />
    </Section>
  );
}

function CareerHistory({
  experiences,
  language,
}: Pick<ExperienceSectionOptions, "experiences" | "language">) {
  if (!experiences.length) return null;
  const text = getPortfolioCopy(language);

  return (
    <SectionFrame
      className="mx-auto w-full max-w-[88rem] gap-4 px-4 py-9 md:px-8 md:py-16"
      heading={
        <SectionHeading
          className="[&_[data-heading-variant]]:text-[2.625rem] [&_[data-heading-variant]]:leading-[1.15]"
          description={text.experienceCareerHistorySubtitle}
          id="experiences-heading"
          level={2}
          title={text.navExperience}
        />
      }
      id="experiences"
      layout="career-history"
      sectionType="experience"
    >
      <ol
        aria-labelledby="experiences-heading"
        className="m-0 grid list-none gap-2.5 p-0"
        // biome-ignore lint/a11y/noRedundantRoles: Preserve the list semantics in Safari.
        role="list"
      >
        {[...experiences].sort(compareExperienceDates).map((experience) => (
          <Card
            asChild
            className="grid min-w-0 gap-0.5 rounded-xl bg-card px-4 py-[11px] wrap-anywhere"
            interaction="static"
            key={experience.id}
            layout="plain"
            type="outline"
          >
            <li>
              <h3 className="m-0 text-base leading-6 font-semibold">
                {[experience.company?.name, experience.role].filter(Boolean).join(" · ")}
              </h3>
              {experience.achievements.filter(Boolean).map((achievement) => (
                <p className="m-0 text-sm leading-5 text-muted-foreground" key={achievement}>
                  {achievement}
                </p>
              ))}
            </li>
          </Card>
        ))}
      </ol>
    </SectionFrame>
  );
}
