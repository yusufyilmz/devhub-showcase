import { getPortfolioCopy } from "@shared/config";

import { Section } from "../section";
import { ExperienceList } from "./ExperienceList";
import type { ExperienceSectionOptions } from "./types";

export function ExperienceSection({
  experiences,
  direction = "vertical",
  language = "en",
}: ExperienceSectionOptions) {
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
