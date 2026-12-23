import type { ReactNode } from "react";

import {
  formatPortfolioPeriod,
  getPortfolioCopy,
  type PortfolioProfile,
  type SectionRendererId,
} from "@internal/types";
import {
  PortfolioEducationList,
  PortfolioExperienceList,
  PortfolioLanguagesList,
  PortfolioProse,
  PortfolioSkillList,
  PortfolioWork,
} from "@mystudio/ui/portfolio-layouts";

export function portfolioRenderers(profile: PortfolioProfile) {
  const text = getPortfolioCopy(profile.portfolioLanguage);
  const designer = profile.portfolioType === "designer" || profile.portfolioType === "creator";
  const projects = profile.projects.filter((project) => project.public);
  const work = {
    eyebrow: text.workSelection,
    projects,
    sourceCode: text.sourceCode,
    viewProject: text.viewProject,
  };
  function withPeriod<T extends { start: string; end: string | null }>(entry: T) {
    return {
      ...entry,
      period: formatPortfolioPeriod(entry.start, entry.end, profile.portfolioLanguage),
    };
  }
  return {
    "education-list": profile.education.length > 0 && (
      <PortfolioEducationList
        education={profile.education.map(withPeriod)}
        title={text.education}
      />
    ),
    "experience-list": profile.experiences.length > 0 && (
      <PortfolioExperienceList
        experiences={profile.experiences.map(withPeriod)}
        title={text.experience}
      />
    ),
    "language-list": profile.languages.length > 0 && (
      <PortfolioLanguagesList languages={profile.languages} title={text.spokenLanguages} />
    ),
    "project-gallery": projects.length > 0 && (
      <PortfolioWork {...work} title={text.selectedWork} visual />
    ),
    "project-list": projects.length > 0 && <PortfolioWork {...work} title={text.clientWork} />,
    prose: (
      <PortfolioProse
        eyebrow={text.personBehind}
        paragraphs={profile.about.length > 0 ? profile.about : [profile.summary]}
        title={text.about}
      />
    ),
    "skill-list": Object.keys(profile.skills).length > 0 && (
      <PortfolioSkillList
        skills={profile.skills}
        title={designer ? text.creativeToolkit : text.expertise}
      />
    ),
  } satisfies Partial<Record<SectionRendererId, ReactNode>>;
}
