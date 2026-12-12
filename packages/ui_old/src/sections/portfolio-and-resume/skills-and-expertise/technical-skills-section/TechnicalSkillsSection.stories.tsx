import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { TechnicalSkillsSection } from "./TechnicalSkillsSection";

const meta = {
  args: sectionStory("technical-skills"),
  component: TechnicalSkillsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-technical-skills-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Portfolio And Resume/Skills And Expertise/Technical Skills Section",
} satisfies Meta<typeof TechnicalSkillsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("technical-skills", "compact") };
