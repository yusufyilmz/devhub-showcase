import type { Meta, StoryObj } from "@storybook/react-vite";

import { getPortfolioResources } from "@shared/pageforge/portfolio";
import { EngineerPage } from "@shared/pageforge/portfolio/ui";
import { pageProfile } from "@shared/test-fixtures/page-profile";
import type { PortfolioProfile } from "@shared/types";
import { PortfolioStoryFrame } from "@shared/ui_old/storybook";

const meta = {
  args: {
    profile: {
      ...pageProfile,
      portfolioType: "engineer",
      sectionSettings: {
        projects: { renderer: "project-cards" },
        skills: { renderer: "skill-list" },
      },
      title: "Storybook App Assistant/Portfolio/Engineer Page/Engineerpage",
    },
    resources: { educations: [], experiences: [], projects: [], referrals: [], skills: {} },
  },
  component: EngineerPage,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "apps-my-dev-studio-views-porfolio-engineer-engineer-page",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Portfolio/Engineer/Engineer Page",
} satisfies Meta<typeof EngineerPage>;

export default meta;
export const Published: StoryObj<typeof meta> = {};
export const Spotlight: StoryObj<typeof meta> = {
  args: { featured: true, profile: { ...meta.args.profile, cvUrl: "/alex-morgan/cv.pdf" } },
};

const layoutProfile: PortfolioProfile = {
  ...pageProfile,
  education: [
    {
      degree: "B.Sc.",
      end: "2020-06-01",
      field: "Computer Science",
      id: "college",
      institution: "Westbridge College",
      start: "2016-09-01",
      url: "https://example.com",
    },
  ],
  experiences: [
    ...pageProfile.experiences,
    {
      achievements: ["Built a catalog to help readers find community publications."],
      company: "Harbor Library",
      companyUrl: "https://example.com",
      end: "2023-01-01",
      id: "harbor",
      position: "Frontend developer",
      start: "2020-08-01",
    },
  ],
  github: "https://example.com/github",
  languages: [
    ...pageProfile.languages,
    { id: "turkish", language: "Turkish", proficiency: "Native" },
    { id: "spanish", language: "Spanish", proficiency: "Intermediate" },
  ],
  linkedin: "https://example.com/linkedin",
  phone: "+1 202 555 0142",
  portfolioType: "engineer",
  skills: { Frontend: ["React", "TypeScript"], Platform: ["Playwright", "Storybook"] },
};

export const SectionLayout: StoryObj<typeof meta> = {
  args: { profile: layoutProfile, resources: getPortfolioResources(layoutProfile) },
};
