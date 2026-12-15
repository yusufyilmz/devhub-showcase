import type React from "react";

import { CategoryCard } from "./CategoryCard";
import type { SkillCategoryItemProps } from "./types";
export const SkillCategoryItem: React.FC<SkillCategoryItemProps> = ({ name, skills }) => (
  <CategoryCard
    skills={skills}
    title={name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()}
  />
);
