import type { PortfolioLanguage } from "@shared/types";
import type { Project, ProjectWithCompanyAndSkills } from "@shared/types/db";

export interface ProjectFormProps {
  action: string;
  initialData?: Project;
  isSubmitting: boolean;
  onSubmit: (_e: unknown) => void;
}

export type ProjectListProps = {
  projects: { id: string; title: string; description?: string }[];
};

export interface ProjectsSectionProps {
  language?: PortfolioLanguage;
  projects: ProjectWithCompanyAndSkills[];
}

export type ProjectItemOptions = {
  language?: PortfolioLanguage;
  project: ProjectWithCompanyAndSkills;
};
