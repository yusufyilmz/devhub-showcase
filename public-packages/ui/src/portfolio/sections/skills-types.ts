import type { PortfolioLanguage } from "../languages";
import type { PortfolioSkill } from "./types";

export interface SkillItemProps {
  experienceYear?: string;
  name: string;
}
export interface SkillCategoryItemProps {
  name: string;
  skills: PortfolioSkill[];
}
export interface SkillSectionProps {
  language?: PortfolioLanguage;
  skills: Record<string, PortfolioSkill[]>;
}
