import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedVariantGallery } from "../../__mocks__/VariantGallery";
import { SocialIcon } from "../../icons/SocialIcon";
import { AboutMeSection } from "./AboutMeSection";
import { CategoryCard } from "./CategoryCard";
import { ConfiguredSectionView } from "./ConfiguredSectionView";
import { CVSection } from "./CVSection";
import type { ConfiguredContent } from "./configured-types";
import { EducationItem } from "./EducationItem";
import { EducationsSection } from "./EducationSection";
import { ExperienceList } from "./ExperienceList";
import { ExperienceSection } from "./ExperienceSection";
import { LanguageItem } from "./LanguageItem";
import { Languages } from "./Languages";
import { ProjectItem } from "./ProjectItem";
import { ProjectsSection } from "./ProjectsSection";
import { ReferralItem } from "./ReferralItem";
import { ReferralSection } from "./ReferralSection";
import { SkillCategoryItem } from "./SkillCategoryItem";
import { SkillItem } from "./SkillItem";
import { SkillSection } from "./SkillSection";
import { SocialLinks } from "./SocialLinks";
import { SummarySection } from "./SummarySection";

const social = {
  email: "alex@example.com",
  github: "https://github.com/example",
  linkedin: "https://linkedin.com/in/example",
  phone: "+1 555 0100",
};
const skills = [
  { experienceYear: "5", id: "research", name: "Research" },
  { id: "prototyping", name: "Prototyping" },
];
const project = {
  company: { link: "https://example.com", name: "Fieldwork Studio" },
  description: "An accessible events directory for local libraries.",
  id: "directory",
  imageUrl: null,
  link: "https://example.com/directory",
  role: "Product designer",
  skills,
  sourceUrl: "https://github.com/example/directory",
  title: "Event Directory",
};
const experience = {
  achievements: ["Built a lending tool with staff in four libraries."],
  company: { link: "https://example.com", name: "Fieldwork Studio" },
  finishedAt: null,
  id: "designer",
  projects: [{ id: "lending", skills, title: "Lending tool" }],
  role: "Designer",
  startedAt: "2021-01-01",
};
const education = {
  degree: "BA",
  description: "Studied service design.",
  fieldOfStudy: "Design",
  finishedAt: "2019-06-01",
  id: "school",
  institution: "Northline College",
  institutionLink: "https://example.com",
  startedAt: "2015-09-01",
};
const referral = {
  feedback: "Alex made a hard project feel calm.",
  id: "sara",
  name: "Sara Lee",
  recommendation: "I would work with Alex again.",
  relationship: "Managed Alex",
};
const languages = [
  { id: "en", language: "English", proficiency: "Fluent" },
  { id: "es", language: "Spanish", proficiency: "Working" },
];
const content: ConfiguredContent = {
  about: ["I design software for libraries."],
  education: [
    {
      degree: "BA",
      end: "2019-06-01",
      field: "Design",
      id: "school",
      institution: "Northline College",
      start: "2015-09-01",
    },
  ],
  experiences: [
    {
      achievements: experience.achievements,
      company: "Fieldwork Studio",
      end: null,
      id: "designer",
      position: "Designer",
      start: "2021-01-01",
    },
  ],
  languages,
  name: "Alex Morgan",
  projects: [
    {
      company: "Fieldwork Studio",
      description: project.description,
      id: "directory",
      name: project.title,
      skills: ["Research"],
    },
  ],
  skills: { Design: ["Research", "Prototyping"] },
  summary: "Product designer",
};
const summary = {
  cvUrl: "/cv.pdf",
  email: social.email,
  experiences: [{ start: "2021-01-01" }],
  location: "Barcelona",
  name: "Alex Morgan",
  projects: [
    { description: project.description, id: "directory", name: project.title, public: true },
  ],
  summary: "I design software for libraries.",
  title: "Product designer",
};

const meta = {
  component: SummarySection,
  parameters: { layout: "padded" },
  title: "UI/Portfolio/Sections/Portfolio Sections",
} satisfies Meta<typeof SummarySection>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <GroupedVariantGallery
      groups={[
        [
          "Introduction",
          [
            ["Summary", <SummarySection key="plain" profile={summary} />],
            ["Summary featured", <SummarySection featured key="featured" profile={summary} />],
            [
              "About me",
              <AboutMeSection
                key="about"
                profile={{ ...social, about: content.about, name: content.name, title: "Designer" }}
              />,
            ],
            ["CV", <CVSection key="cv" />],
          ],
        ],
        [
          "Work",
          [
            [
              "Projects featured",
              <ProjectsSection key="p1" layout="featured" projects={[project]} />,
            ],
            ["Projects index", <ProjectsSection key="p2" layout="index" projects={[project]} />],
            ["Project", <ProjectItem key="project" project={project} />],
            ["Experience folders", <ExperienceSection experiences={[experience]} key="e1" />],
            [
              "Experience history",
              <ExperienceSection experiences={[experience]} key="e2" layout="career-history" />,
            ],
            ["Experience list", <ExperienceList experiences={[experience]} key="list" />],
            ["Education section", <EducationsSection educations={[education]} key="s" />],
            ["Education item", <EducationItem education={education} key="i" />],
          ],
        ],
        [
          "Skills and languages",
          [
            ["Skill section", <SkillSection key="section" skills={{ design: skills }} />],
            ["Skill category", <SkillCategoryItem key="category" name="design" skills={skills} />],
            ["Category card", <CategoryCard key="card" skills={skills} title="Design" />],
            ["Skill", <SkillItem experienceYear="5" key="skill" name="Research" />],
            ["Languages", <Languages key="all" languages={languages} title="Languages" />],
            ["Language", <LanguageItem key="one" language="English" level="Fluent" />],
          ],
        ],
        [
          "People and contact",
          [
            ["Referrals", <ReferralSection key="all" referrals={[referral]} />],
            ["Referral", <ReferralItem key="one" referral={referral} />],
            ["Social links", <SocialLinks key="links" profile={social} />],
            ["Social icon", <SocialIcon key="icon" kind="github" />],
          ],
        ],
        [
          "Configured views",
          (["about", "projects", "experience", "education", "skills", "languages"] as const).map(
            (kind) => [
              kind,
              <ConfiguredSectionView
                key={kind}
                kind={kind}
                previewId={`configured-${kind}`}
                profile={content}
                view="cards"
              />,
            ],
          ),
        ],
      ]}
      wide
    />
  ),
};
