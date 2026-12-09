import type React from "react";

import { capitalizeFirstLetter } from "@shared/utils";

import { CategoryCard } from "./CategoryCard";
import type { SkillCategoryItemProps } from "./types";
export const SkillCategoryItem: React.FC<SkillCategoryItemProps> = ({ name, skills }) => (
  <CategoryCard skills={skills} title={capitalizeFirstLetter(name)} />
);
