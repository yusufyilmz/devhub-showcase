import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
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
  tags: ["autodocs"],
  title: "UI/Sections/Technical Skills Section",
} satisfies Meta<typeof TechnicalSkillsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("technical-skills", "compact") };
export const Empty: Story = { args: sectionStory("technical-skills", "empty") };
