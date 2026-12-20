import type React from "react";

import { getPortfolioCopy } from "@internal/types";

import { Section } from "../frame/Section";
import { SkillCategoryItem } from "./SkillCategoryItem";
import type { SkillSectionProps } from "./types";

export const SkillSection: React.FC<SkillSectionProps> = ({ skills = {}, language = "en" }) => {
  const text = getPortfolioCopy(language);
  return (
    <Section
      className="@container"
      eyebrow=""
      sectionId="skills"
      subtitle={text.skillsSubtitle}
      title={text.skills}
    >
      <ul className="m-0 grid min-w-0 list-none gap-md p-0 @lg:grid-cols-2">
        {Object.entries(skills).map(([category, skills]) => (
          <li className="min-w-0" key={category}>
            <SkillCategoryItem name={category} skills={skills} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
