import type { PortfolioLanguage } from "../languages";

export type PortfolioSocial = {
  portfolioLanguage?: PortfolioLanguage;
  email?: string;
  phone?: string;
  github?: string;
  linkedin?: string;
};
export type PortfolioBio = PortfolioSocial & {
  name: string;
  title: string;
  about: string[];
  cvUrl?: string;
};
export type PortfolioSummary = {
  name: string;
  title: string;
  location: string;
  summary: string;
  email: string;
  cvUrl?: string;
  portfolioLanguage?: PortfolioLanguage;
  hero?: object;
  experiences: { start: string }[];
  sectionSettings?: { projects?: { visible?: boolean } };
  projects: {
    id: string;
    name: string;
    description: string;
    url?: string | null;
    public: boolean;
  }[];
};
type PortfolioCompany = { name: string; link: string };
export type PortfolioSkill = { id: string; name: string | null; experienceYear?: string | null };
export type PortfolioProject = {
  id: string;
  title: string;
  role: string;
  description: string;
  imageUrl: string | null;
  link: string | null;
  sourceUrl?: string | null;
  company?: PortfolioCompany | null;
  skills: PortfolioSkill[];
};
export type PortfolioExperience = {
  id: string;
  role: string;
  company?: PortfolioCompany | null;
  startedAt: string;
  finishedAt: string | null;
  achievements: string[];
  projects: { id: string; title: string; description?: string; skills: PortfolioSkill[] }[];
};
export type PortfolioEducation = {
  id: string;
  institution: string;
  institutionLink: string;
  description: string | null;
  startedAt: string;
  finishedAt: string | null;
  degree: string;
  fieldOfStudy: string;
};
export type PortfolioReferral = {
  id: string;
  name: string | null;
  feedback: string | null;
  recommendation: string | null;
  relationship: string | null;
};
