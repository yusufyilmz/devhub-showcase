import type { PortfolioProfile } from "@shared/types";

export type SkillGroupOptions = {
  name: string;
  skills: string[];
  rename: (name: string) => void;
  change: (skills: string[]) => void;
  remove: () => void;
};

export type SkillsEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};

import type { PortfolioLanguage, Skill } from "@shared/types";

export interface SkillItemProps {
  experienceYear?: string;
  name: string;
}
export interface SkillCategoryItemProps {
  name: string;
  skills: Skill[];
}
export interface SkillSectionProps {
  language?: PortfolioLanguage;
  skills: Record<string, Skill[]>;
}
