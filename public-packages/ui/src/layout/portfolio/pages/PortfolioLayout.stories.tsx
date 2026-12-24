import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { getPortfolioCopy } from "../../../portfolio/languages";
import { FooterPlatform } from "../../footer";
import {
  PortfolioEducationList,
  PortfolioExperienceList,
  PortfolioLanguagesList,
  PortfolioProse,
  PortfolioSkillList,
  PortfolioWork,
} from "./PortfolioContent";
import { PortfolioLayout } from "./PortfolioLayout";

const labels = getPortfolioCopy();
const profile = {
  email: "alex@example.test",
  github: "",
  linkedin: "",
  location: "Barcelona",
  name: "Alex Morgan",
  phone: "",
  summary: "I design software for libraries.",
  title: "Product designer",
  website: "",
};
const work = {
  eyebrow: labels.workSelection,
  projects: [
    {
      company: "Fieldwork Studio",
      description: "An accessible directory of community events.",
      id: "events",
      name: "Event Directory",
      skills: ["Research", "Design systems"],
      url: "https://example.test/events",
    },
  ],
  sourceCode: labels.sourceCode,
  viewProject: labels.viewProject,
};
const meta = {
  args: {
    children: <PortfolioWork {...work} title={labels.selectedWork} visual />,
    cvHref: "/alex-morgan/cv.pdf",
    homeHref: "/alex-morgan",
    labels,
    links: [
      { href: "#work", label: labels.work },
      { href: "#contact", label: labels.contact },
    ],
    platform: <FooterPlatform actionHref="/login" />,
    profile: { ...profile, portfolioType: "designer" },
  },
  component: PortfolioLayout,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Layout/Portfolio/Pages/Portfolio Layout",
} satisfies Meta<typeof PortfolioLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Download CV/ })).toHaveAttribute(
      "href",
      "/alex-morgan/cv.pdf",
    );
    await expect(canvas.getByRole("link", { name: /AM.*Alex Morgan/ })).toHaveAttribute(
      "href",
      "#main-content",
    );
  },
};
export const Consultant: Story = {
  args: {
    children: (
      <>
        <PortfolioWork {...work} title={labels.clientWork} />
        <PortfolioExperienceList
          experiences={[
            {
              achievements: ["Built a lending tool with staff in four libraries."],
              company: "Fieldwork Studio",
              id: "design",
              period: "2021–2025",
              position: "Designer",
            },
          ]}
          title={labels.experience}
        />
        <PortfolioSkillList
          skills={{ Design: ["Research", "Prototyping"] }}
          title={labels.expertise}
        />
      </>
    ),
    profile: { ...profile, portfolioType: "consultant" },
  },
};
export const Minimal: Story = {
  args: {
    children: (
      <>
        <PortfolioProse
          eyebrow={labels.personBehind}
          paragraphs={["I started as a volunteer at my local library."]}
          title={labels.about}
        />
        <PortfolioEducationList
          education={[
            {
              degree: "BA",
              field: "Illustration",
              id: "college",
              institution: "City School of Art",
              period: "2016–2019",
            },
          ]}
          title={labels.education}
        />
        <PortfolioLanguagesList
          languages={[{ language: "English", proficiency: "Fluent" }]}
          title={labels.spokenLanguages}
        />
      </>
    ),
    links: [
      { href: "#about", label: labels.about },
      { href: "#contact", label: labels.contact },
    ],
    profile: { ...profile, portfolioType: "minimal" },
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ Consultant, Default, default: meta, Minimal }} wide />,
};
