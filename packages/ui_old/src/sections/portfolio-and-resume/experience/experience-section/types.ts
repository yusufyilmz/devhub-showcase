import type { ExperienceWithCompanyProjectAndSkills, PortfolioLanguage } from "@shared/types";

import type { FolderStackDirection } from "../../../../display/folder-stack";

export type ExperienceDirection = FolderStackDirection;

export type ExperienceProps = {
  experience: ExperienceWithCompanyProjectAndSkills;
  /** Whether this folder is the one currently brought to the front. */
  active?: boolean;
  direction?: ExperienceDirection;
  index?: number;
  total?: number;
  language?: PortfolioLanguage;
  onActivate?: () => void;
};

export interface ExperienceListProps {
  direction?: ExperienceDirection;
  experiences: ExperienceWithCompanyProjectAndSkills[];
  language?: PortfolioLanguage;
}

export type ExperienceSectionOptions = ExperienceListProps & {
  layout?: "role-dossier" | "career-history";
};
