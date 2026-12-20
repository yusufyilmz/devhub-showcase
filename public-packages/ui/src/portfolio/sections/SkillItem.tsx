import type React from "react";

import { Tag } from "../../feedback/tag";
import type { SkillItemProps } from "./skills-types";

export const SkillItem: React.FC<SkillItemProps> = ({ name, experienceYear }) => {
  return (
    <Tag
      className="max-w-full min-w-0 shrink whitespace-normal text-start wrap-anywhere"
      label={`${name}${experienceYear ? ` (${experienceYear})` : ""}`}
      shiny
    />
  );
};
