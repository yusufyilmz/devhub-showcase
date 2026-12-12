import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { WorkExperienceSection } from "./WorkExperienceSection";

const meta = {
  args: sectionStory("work-experience"),
  component: WorkExperienceSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-work-experience-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Portfolio And Resume/Experience/Work Experience Section",
} satisfies Meta<typeof WorkExperienceSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("work-experience", "compact") };
