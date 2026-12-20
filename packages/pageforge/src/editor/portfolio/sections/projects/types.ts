import type { PortfolioLanguage } from "@internal/types";
import type { Project, ProjectWithCompanyAndSkills } from "@internal/types/portfolio";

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
  description?: string;
  language?: PortfolioLanguage;
  layout?: "featured" | "index";
  projectActionLabel?: string;
  projects: ProjectWithCompanyAndSkills[];
  title?: string;
}

export type ProjectItemOptions = {
  language?: PortfolioLanguage;
  project: ProjectWithCompanyAndSkills;
};
