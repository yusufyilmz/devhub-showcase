import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { ProjectsSectionPresentation } from "./ProjectsSection";

const meta = {
  args: sectionStory("projects"),
  component: ProjectsSectionPresentation,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-projects-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Portfolio And Resume/Projects/Projects Section",
} satisfies Meta<typeof ProjectsSectionPresentation>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("projects", "compact") };
