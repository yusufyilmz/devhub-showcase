import "./engineer-page.css";

import type { ComponentProps, ReactNode } from "react";

import { getPortfolioCopy, type PortfolioProfile, type SectionRendererId } from "@shared/config";
import type { PageResources } from "@shared/lib/types";
import { Footer, FooterPlatform } from "@shared/ui/footer";
import { Header } from "@shared/ui/header";
import { HeroSurface } from "@shared/ui/layout";
import { ScrollButton } from "@shared/ui/scroll-button";
import {
  AboutMeSection,
  EducationsSection,
  ExperienceSection,
  ProjectsSection,
  ReferralSection,
  SkillSection,
  SummarySection,
} from "@shared/ui/sections";

import {
  type ArrangePortfolioSections,
  RegisteredSections,
} from "@/views/published/RegisteredSections";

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
  profile,
  sourceProfile = profile,
  resources,
  ownerLink,
  referrals = [],
  extras = false,
  featured = false,
  chat,
}: {
  arrange?: ArrangePortfolioSections;
  profile: PortfolioProfile;
  sourceProfile?: PortfolioProfile;
  resources: PageResources;
  ownerLink?: ReactNode;
  referrals?: ComponentProps<typeof ReferralSection>["referrals"];
  extras?: boolean;
  featured?: boolean;
  chat?: ReactNode;
}) {
  const { experiences, projects, skills, educations } = resources;
  const text = getPortfolioCopy(profile.portfolioLanguage);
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
    <>
      <Header profile={profile} />
      {ownerLink}
      <main
        className="portfolio-main [width:100%] [overflow:clip] [&[data-featured]_.section-heading_h2]:[font-weight:650]"
        data-featured={featured || undefined}
        id="main-content"
      >
        <HeroSurface
          labels={{ pause: text.pauseBackground, play: text.playBackground }}
          media={profile.hero}
        >
          <SummarySection featured={featured} profile={profile} />
        </HeroSurface>
        <div className="portfolio-inner">
          <RegisteredSections arrange={arrange} profile={sourceProfile} renderers={renderers} />
          {extras && <ReferralSection language={profile.portfolioLanguage} referrals={referrals} />}
        </div>
      </main>
      {extras && (
        <>
          <ScrollButton sectionIds={engineerSectionIds} />
          {chat}
        </>
      )}
      <Footer
        platform={<FooterPlatform locale={profile.portfolioLanguage === "tr" ? "tr" : "en"} />}
        profile={profile}
      />
    </>
  );
}
