import type { ReactNode } from "react";

import type { HeroSurfaceOptions } from "../../../blocks/hero-surface";
import type { PortfolioChromeProps, PortfolioLink } from "../chrome";

type LayoutProps = Pick<PortfolioChromeProps, "links"> & {
  actions?: ReactNode;
  children?: ReactNode;
  labels: PortfolioChromeProps["labels"] & { pauseBackground: string; playBackground: string };
  platform?: ReactNode;
  profile: PortfolioChromeProps["profile"] & { hero?: HeroSurfaceOptions["media"] };
};

export type EngineerLayoutProps = LayoutProps & {
  cta?: PortfolioLink;
  ownerLink?: ReactNode;
  featured?: boolean;
  summary: ReactNode;
  scrollSectionIds?: readonly string[];
  chat?: ReactNode;
};

export type PortfolioLayoutProps = LayoutProps & {
  homeHref: string;
  cvHref: string;
  profile: LayoutProps["profile"] & {
    location: string;
    phone: string;
    summary: string;
    title: string;
    portfolioType?: "consultant" | "creator" | "designer" | "engineer" | "minimal" | "trainer";
  };
  labels: LayoutProps["labels"] & {
    contactHeading: string;
    conversation: string;
    downloadCv: string;
    exploreWork: string;
    skip: string;
    website: string;
  };
};

export type PortfolioWorkProps = {
  title: string;
  eyebrow: string;
  viewProject: string;
  sourceCode: string;
  visual?: boolean;
  projects: readonly {
    id: string;
    name: string;
    company: string;
    coverImage?: string | null;
    description: string;
    skills: readonly string[];
    sourceUrl?: string | null;
    url?: string | null;
  }[];
};

export type PortfolioEducationListProps = {
  title: string;
  education: readonly {
    id: string;
    degree: string;
    field: string;
    institution: string;
    url?: string;
    period: string;
  }[];
};

export type PortfolioExperienceListProps = {
  title: string;
  experiences: readonly {
    id: string;
    position: string;
    period: string;
    company: string;
    companyUrl?: string;
    achievements: readonly string[];
  }[];
};

export type PortfolioLanguagesListProps = {
  title: string;
  languages: readonly { language: string; proficiency: string }[];
};

export type PortfolioProseProps = {
  title: string;
  eyebrow: string;
  paragraphs: readonly string[];
};

export type PortfolioSkillListProps = {
  title: string;
  skills: Readonly<Record<string, readonly string[]>>;
};
