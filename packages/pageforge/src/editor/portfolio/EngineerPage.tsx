import type { ComponentProps, ReactNode } from "react";

import type { PageResources, PortfolioProfile, SectionRendererId } from "@internal/types";
import { EngineerLayout } from "@mystudio/ui/portfolio-layouts";
import {
  AboutMeSection,
  EducationsSection,
  ExperienceSection,
  ProjectsSection,
  ReferralSection,
  SkillSection,
  SummarySection,
} from "@mystudio/ui/portfolio-sections";

import { getPortfolioChrome } from "./chrome/portfolio-chrome";
import {
  type ArrangePortfolioSections,
  type PortfolioCustomRenderer,
  RegisteredSections,
} from "./RegisteredSections";

export type { ArrangePortfolioSections };

/** Section anchors for the scroll control; ids match the portfolio section ids. */
const engineerSectionIds = [
  "about-me",
  "educations",
  "experiences",
  "projects",
  "referrals",
  "skills",
  "summary",
];

export function EngineerPage({
  arrange,
  customSection,
  profile,
  sourceProfile = profile,
  resources,
  ownerLink,
  referrals = [],
  extras = false,
  featured = false,
  heroVariant,
  chat,
}: {
  arrange?: ArrangePortfolioSections;
  customSection?: PortfolioCustomRenderer;
  profile: PortfolioProfile;
  sourceProfile?: PortfolioProfile;
  resources: PageResources;
  ownerLink?: ReactNode;
  referrals?: ComponentProps<typeof ReferralSection>["referrals"];
  extras?: boolean;
  featured?: boolean;
  heroVariant?: ComponentProps<typeof SummarySection>["variant"];
  chat?: ReactNode;
}) {
  const { experiences, projects, skills, educations } = resources;
  const chrome = getPortfolioChrome(profile);
  const text = chrome.labels;
  const sectionLinks = [
    { href: "#about-me", label: text.about, show: true },
    { href: "#experiences", label: text.experience, show: experiences.length > 0 },
    { href: "#projects", label: text.projects, show: projects.length > 0 },
    { href: "#skills", label: text.skills, show: Object.keys(skills).length > 0 },
  ]
    .filter(({ show }) => show)
    .map(({ href, label }) => ({ href, label }));
  const renderers: Partial<Record<SectionRendererId, ReactNode>> = {
    "about-card": <AboutMeSection profile={profile} />,
    "education-timeline": educations.length > 0 && (
      <EducationsSection educations={educations} language={profile.portfolioLanguage} />
    ),
    "project-cards": projects.length > 0 && (
      <ProjectsSection language={profile.portfolioLanguage} projects={projects} />
    ),
    "skill-groups": Object.keys(skills).length > 0 && (
      <SkillSection language={profile.portfolioLanguage} skills={skills} />
    ),
    timeline: experiences.length > 0 && (
      <ExperienceSection experiences={experiences} language={profile.portfolioLanguage} />
    ),
  };
  return (
    <EngineerLayout
      {...chrome}
      chat={extras ? chat : undefined}
      cta={{ href: "/login", label: text.createCv }}
      featured={featured}
      links={sectionLinks}
      ownerLink={ownerLink}
      profile={profile}
      scrollSectionIds={extras ? engineerSectionIds : undefined}
      summary={<SummarySection featured={featured} profile={profile} variant={heroVariant} />}
    >
      <RegisteredSections
        arrange={arrange}
        customSection={customSection}
        profile={sourceProfile}
        renderers={renderers}
      />
      {extras && <ReferralSection language={profile.portfolioLanguage} referrals={referrals} />}
    </EngineerLayout>
  );
}
