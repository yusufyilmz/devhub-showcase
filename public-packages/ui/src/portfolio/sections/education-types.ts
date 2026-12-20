import type { PortfolioLanguage } from "../languages";
import type { PortfolioEducation } from "./types";

export interface EducationsSectionProps {
  educations: PortfolioEducation[];
  language?: PortfolioLanguage;
}

export type EducationItemOptions = {
  education: PortfolioEducation;
  language?: PortfolioLanguage;
};
