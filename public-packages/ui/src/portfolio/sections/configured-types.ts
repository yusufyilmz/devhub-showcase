import type { ReactNode } from "react";

import type { PortfolioLanguage } from "../languages";

export type ConfiguredContent = {
  portfolioLanguage?: PortfolioLanguage;
  name: string;
  about: string[];
  summary: string;
  projects: {
    id: string;
    name: string;
    company: string;
    skills: string[];
    description: string;
    url?: string | null;
    sourceUrl?: string | null;
    coverImage?: string | null;
  }[];
  experiences: {
    id: string;
    company: string;
    companyUrl?: string | null;
    start: string;
    end: string | null;
    achievements: string[];
    position: string;
  }[];
  education: {
    id: string;
    institution: string;
    degree: string;
    field: string;
    url?: string | null;
    start: string;
    end: string | null;
  }[];
  languages: { id: string; language: string; proficiency?: string }[];
  skills: Record<string, string[]>;
};

type SectionView =
  | "timeline"
  | "accordion"
  | "tabs"
  | "carousel"
  | "cards"
  | "gallery"
  | "list"
  | "paragraphs";
export type ConfiguredSectionViewProps = {
  profile: ConfiguredContent;
  kind: "about" | "education" | "experience" | "languages" | "projects" | "skills";
  view: SectionView;
  openFirst?: boolean;
  languageCards?: boolean;
  emptyEducation?: boolean;
  engineer?: boolean;
  direction?: "row" | "column";
  emptyState?: ReactNode;
  showEducationExample?: boolean;
  renderItemControl?: (id: string) => ReactNode;
  previewId?: string;
};
