import type { FolderStackDirection } from "../../collections/folder-stack";
import type { PortfolioLanguage } from "../languages";
import type { PortfolioExperience } from "./types";

export type ExperienceDirection = FolderStackDirection;

export type ExperienceProps = {
  experience: PortfolioExperience;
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
  experiences: PortfolioExperience[];
  language?: PortfolioLanguage;
}

export type ExperienceSectionOptions = ExperienceListProps & {
  layout?: "role-dossier" | "career-history";
};
