import type { Meta, StoryObj } from "@storybook/react-vite";

import type {
  Education as EducationRecord,
  ExperienceWithCompanyProjectAndSkills,
  ProjectWithCompanyAndSkills,
  Skill,
} from "@shared/types";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { TableOfContents } from "../help-and-reference/table-of-contents";
import { AboutMeSection } from "../introduction-and-identity/about/about-me-section";
import { PortfolioAboutSection } from "../introduction-and-identity/about/about-section";
import { SummarySection } from "../introduction-and-identity/summary";
import { JsonBlogPage, Post, Posts } from "../media-and-editorial/blog-post";
import { CVSection } from "../portfolio-and-resume/downloads/cv-section";
import { EducationsSection } from "../portfolio-and-resume/education/education-section";
import { ExperienceSection } from "../portfolio-and-resume/experience/experience-section";
import {
  ProjectForm,
  ProjectList,
  ProjectsSection,
} from "../portfolio-and-resume/projects/project-section";
import { SkillSection } from "../portfolio-and-resume/skills-and-expertise/skills-section";
import { ReferralSection } from "../trust-and-social-proof/referrals";
import { ReviewSection } from "../trust-and-social-proof/reviews";

const timestamp = "2025-06-01T12:00:00Z";
const company = {
  created_at: timestamp,
  id: "example-company",
  link: "https://example.com",
  name: "Atlas Studio",
  updated_at: timestamp,
};
const education = {
  createdAt: timestamp,
  degree: "MA",
  description: "Studied accessible design for public services.",
  fieldOfStudy: "Interaction Design",
  finishedAt: "2022-06-01",
  gpa: null,
  id: "example-education",
  institution: "North Design School",
  institutionLink: "https://example.com/design-school",
  startedAt: "2020-09-01",
  updatedAt: timestamp,
} satisfies EducationRecord;
const project = {
  company,
  description: "A searchable archive for a local design studio.",
  id: "example-project",
  imageUrl: null,
  link: "https://example.com/archive",
  public: true,
  role: "Product designer",
  skills: [],
  title: "The Atlas archive",
} satisfies ProjectWithCompanyAndSkills;
const experience = {
  achievements: ["Made reference material easier to discover and share."],
  company,
  companyId: company.id,
  createdAt: timestamp,
  finishedAt: null,
  id: "example-experience",
  projects: [project],
  role: "Product designer",
  startedAt: "2023-06-01",
  updatedAt: timestamp,
} satisfies ExperienceWithCompanyProjectAndSkills;

const experiences = [
  experience,
  {
    ...experience,
    achievements: ["Set the type for a quarterly field report."],
    company: { ...company, id: "north-press", name: "North Press" },
    companyId: "north-press",
    finishedAt: "2023-05-01",
    id: "north-press-role",
    projects: [],
    role: "Editorial designer",
    startedAt: "2021-02-01",
  },
  {
    ...experience,
    achievements: ["Kept the reading room open through a renovation."],
    company: { ...company, id: "harbor-library", name: "Harbor Library" },
    companyId: "harbor-library",
    finishedAt: "2021-01-01",
    id: "harbor-library-role",
    projects: [],
    role: "Studio assistant",
    startedAt: "2019-04-01",
  },
];

const skill = {
  createdAt: timestamp,
  experienceYear: null,
  id: "example-skill",
  name: "Interaction design",
  projects: [],
  type: "Design",
  updatedAt: timestamp,
} satisfies Skill;

const referral = {
  contactInfo: null,
  createdAt: timestamp,
  feedback: "Alex made the archive easier for our team to use.",
  id: "example-referral",
  name: "Morgan Lee",
  recommendation: "I would work with Alex again.",
  relationship: "Project collaborator",
  sessionId: "example-session",
  updatedAt: timestamp,
};

const meta = {
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  title: "UI Old/Sections/Portfolio Sections",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Summary: Story = { render: () => <SummarySection featured /> };
export const AboutMe: Story = { render: () => <AboutMeSection /> };
export const Education: Story = {
  render: () => <EducationsSection educations={[education]} />,
};
export const Experience: Story = {
  render: () => <ExperienceSection experiences={experiences} />,
};
export const ExperienceHorizontal: Story = {
  render: () => <ExperienceSection direction="horizontal" experiences={experiences} />,
};
export const Projects: Story = {
  render: () => (
    <ProjectsSection
      projects={[
        { ...project, imageUrl: "/examples/atlas-interface.svg", skills: [skill] },
        {
          ...project,
          description: "A visual identity that helped a neighborhood arts festival feel welcoming.",
          id: "orbit-project",
          imageUrl: "/examples/orbit-brand.svg",
          title: "Orbit festival identity",
        },
      ]}
    />
  ),
};
export const Skills: Story = {
  render: () => (
    <SkillSection
      skills={{
        Design: [skill, { ...skill, id: "prototyping", name: "Prototyping" }],
        Research: [
          { ...skill, id: "interviews", name: "User interviews" },
          { ...skill, id: "accessibility", name: "Accessibility audits" },
        ],
      }}
    />
  ),
};
export const CurriculumVitae: Story = { render: () => <CVSection /> };
export const Referrals: Story = {
  render: () => (
    <ReferralSection
      referrals={[
        referral,
        {
          ...referral,
          feedback: "Alex helped us test a complicated idea with a simple prototype.",
          id: "second-referral",
          name: "Jamie Rivera",
          recommendation: null,
          relationship: "Product lead",
        },
      ]}
    />
  ),
};
export const ReviewQueue: Story = {
  render: () => (
    <ReviewSection
      handleReview={async () => "saved"}
      reviews={[
        {
          comment: null,
          createdAt: timestamp,
          id: "example-review",
          referral,
          referralId: referral.id,
          state: "PENDING",
          updatedAt: timestamp,
        },
      ]}
    />
  ),
};
export const ReviewError: Story = {
  render: () => <ReviewSection handleReview={async () => "error"} reviews={null} />,
};

export const ProjectEditor: Story = {
  render: () => (
    <ProjectForm action="Save project" isSubmitting={false} onSubmit={() => undefined} />
  ),
};
export const ProjectEditorSaving: Story = {
  render: () => <ProjectForm action="Saving project" isSubmitting onSubmit={() => undefined} />,
};

export const AboutProject: Story = { render: () => <PortfolioAboutSection /> };
export const ProjectLinks: Story = { render: () => <ProjectList projects={[project]} /> };
export const Blog: Story = { render: () => <JsonBlogPage {...sectionStory("blog-page")} /> };
export const PostList: Story = { render: () => <Posts {...sectionStory("posts-grid")} /> };
export const Article: Story = {
  render: () => (
    <Post
      item={{
        body: "When we first met the archive team, finding a report meant knowing who had written it. The first prototype gave readers another way in by letting them browse by subject.\n\nWe tested that approach with people who had never used the archive. Their questions helped us choose clearer labels and decide what information belonged in each search result.",
        details: [
          "Show a short description on each result.",
          "Use subject labels readers already know.",
        ],
        id: "example-post",
        imageUrl: "/examples/atlas-interface.svg",
        period: "June 2026",
        title: "Designing for discovery",
        url: "",
        value: "Design practice",
      }}
    />
  ),
};
export const Contents: Story = {
  render: () => (
    <div className="grid items-start gap-lg md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <TableOfContents
        {...sectionStory("table-of-contents")}
        anchors={[
          { id: "introduction", title: "Introduction" },
          { id: "work", title: "Selected work" },
        ]}
      />
      <div className="grid gap-xl">
        <section className="scroll-mt-6" id="introduction">
          <h2 className="mb-s text-2xl font-semibold">Introduction</h2>
          <p className="max-w-prose text-muted-foreground">
            This portfolio covers the research, prototypes, and final work behind two studio
            projects.
          </p>
        </section>
        <section className="scroll-mt-6" id="work">
          <h2 className="mb-s text-2xl font-semibold">Selected work</h2>
          <p className="max-w-prose text-muted-foreground">
            The Atlas archive and Orbit festival identity each started with interviews and a small
            prototype.
          </p>
        </section>
      </div>
    </div>
  ),
};
