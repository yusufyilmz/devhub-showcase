import "./engineer-page.css";

import type { ComponentProps, ReactNode } from "react";

import type { PageResources } from "@internal/types";
import { getPortfolioCopy, type PortfolioProfile, type SectionRendererId } from "@internal/types";
import { ScrollButton } from "@mydevstudio/ui/scroll-button";

import { HeroSurface } from "./chrome/hero/hero-surface";
import { PortfolioFooter, PortfolioFooterPlatform } from "./chrome/PortfolioFooter";
import { PortfolioHeader } from "./chrome/PortfolioHeader";
import { PortfolioThemeToggle } from "./chrome/PortfolioThemeToggle";
import {
  type ArrangePortfolioSections,
  type PortfolioCustomRenderer,
  RegisteredSections,
} from "./RegisteredSections";
import { AboutMeSection } from "./sections/about/AboutMeSection";
import { EducationsSection } from "./sections/education/EducationSection";
import { ExperienceSection } from "./sections/experience/ExperienceSection";
import { ProjectsSection } from "./sections/projects/ProjectsSection";
import { ReferralSection } from "./sections/referrals/ReferralSection";
import { SkillSection } from "./sections/skills/SkillSection";
import { SummarySection } from "./sections/summary/SummarySection";

export type { ArrangePortfolioSections };

/** Same column as .portfolio-inner so the header and footer edges line up with the sections. */
const sectionColumn = "w-full max-w-[1200px] px-[22px] md:px-10";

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
  const text = getPortfolioCopy(profile.portfolioLanguage);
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
    <>
      <PortfolioHeader
        actions={
          <PortfolioThemeToggle labels={{ dark: text.switchDark, light: text.switchLight }} />
        }
        contentClassName={sectionColumn}
        cta={{ href: "/login", label: text.createCv }}
        homeHref="#summary"
        links={sectionLinks}
        menuLabel={text.menu}
        navigationLabel={text.sections}
        profile={profile}
        variant="user"
      />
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
          <SummarySection featured={featured} profile={profile} variant={heroVariant} />
        </HeroSurface>
        <div className="portfolio-inner">
          <RegisteredSections
            arrange={arrange}
            customSection={customSection}
            profile={sourceProfile}
            renderers={renderers}
          />
          {extras && <ReferralSection language={profile.portfolioLanguage} referrals={referrals} />}
        </div>
      </main>
      {extras && (
        <>
          <ScrollButton sectionIds={engineerSectionIds} />
          {chat}
        </>
      )}
      <PortfolioFooter
        contentClassName={sectionColumn}
        explore={sectionLinks}
        platform={
          <PortfolioFooterPlatform locale={profile.portfolioLanguage === "tr" ? "tr" : "en"} />
        }
        profile={profile}
      />
    </>
  );
}
