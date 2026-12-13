import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { type PortfolioProfile, type PortfolioSection, profile } from "@shared/types";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { ConfiguredSection } from "./configured-section";

const sampleProfile: PortfolioProfile = {
  ...profile,
  languages: [
    { id: "turkish", language: "Turkish", proficiency: "Native" },
    { id: "english", language: "English", proficiency: "Fluent" },
    { id: "spanish", language: "Spanish", proficiency: "Intermediate" },
  ],
  portfolioLanguage: "en",
  portfolioType: "engineer",
  sectionSettings: undefined,
  skills: Object.fromEntries([
    ["Interfaces", ["Prototyping", "Interaction design", "Design systems"]],
    ["Research", ["Interviews", "Usability testing", "Synthesis"]],
    ["Frontend", ["TypeScript", "React", "Accessibility"]],
    ["Delivery", ["Documentation", "Quality checks", "Collaboration"]],
  ]),
};

const languageCards = {
  id: "languages",
  kind: "languages",
  renderer: "language-cards",
  settings: { visible: true },
  source: { field: "languages", type: "profile" },
} satisfies PortfolioSection;

const skillCards = {
  id: "skills",
  kind: "skills",
  renderer: "skill-cards",
  settings: { visible: true },
  source: { field: "skills", type: "profile" },
} satisfies PortfolioSection;

const meta = {
  args: { profile: sampleProfile, section: languageCards },
  component: ConfiguredSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[74rem] min-[48rem]:w-[calc(100%-6rem)]">
          <Story />
        </div>
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-studio-configured-section",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Studio/Configured Section",
} satisfies Meta<typeof ConfiguredSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LanguageCards: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Languages" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Spanish" })).toBeVisible();
    await expect(canvas.getByText("Intermediate")).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};

export const LanguageCardsColumn: Story = {
  args: { profile: { ...sampleProfile, sectionSettings: { languages: { direction: "column" } } } },
};

export const SkillsCards: Story = {
  args: { section: skillCards },
};

export const SkillsList: Story = {
  args: { section: { ...skillCards, renderer: "skill-list" } },
};

export const SkillsAccordion: Story = {
  args: { section: { ...skillCards, renderer: "skill-accordion" } },
  play: async ({ canvas, userEvent }) => {
    const interfaces = canvas.getByText("Interfaces", { exact: true });
    const firstSkills = canvas.getByText("Prototyping · Interaction design · Design systems");
    const research = canvas.getByText("Research", { exact: true });
    const secondSkills = canvas.getByText("Interviews · Usability testing · Synthesis");

    await expect(firstSkills).toBeVisible();
    await expect(secondSkills).not.toBeVisible();
    await userEvent.tab();
    await expect(interfaces).toHaveFocus();
    await userEvent.click(interfaces);
    await expect(firstSkills).not.toBeVisible();
    await userEvent.tab();
    await expect(research).toHaveFocus();
    await userEvent.click(research);
    await expect(secondSkills).toBeVisible();
  },
};
