import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { AwardsSection } from "./AwardsSection";

const meta = {
  args: sectionStory("awards"),
  component: AwardsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Awards Section",
} satisfies Meta<typeof AwardsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("awards", "compact") };
export const Empty: Story = { args: sectionStory("awards", "empty") };
