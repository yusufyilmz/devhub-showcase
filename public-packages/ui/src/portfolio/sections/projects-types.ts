import type { PortfolioLanguage } from "../languages";
import type { PortfolioProject } from "./types";

export interface ProjectsSectionProps {
  description?: string;
  language?: PortfolioLanguage;
  layout?: "featured" | "index";
  projectActionLabel?: string;
  projects: PortfolioProject[];
  title?: string;
}

export type ProjectItemOptions = {
  language?: PortfolioLanguage;
  project: PortfolioProject;
};
