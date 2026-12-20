import type { Education, PortfolioLanguage } from "@internal/types";

export interface EducationsSectionProps {
  educations: Education[];
  language?: PortfolioLanguage;
}

export type EducationItemOptions = {
  education: Education;
  language?: PortfolioLanguage;
};
