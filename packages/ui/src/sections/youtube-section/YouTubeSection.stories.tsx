import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { YouTubeSection } from "./YouTubeSection";

const meta = {
  args: sectionStory("youtube"),
  component: YouTubeSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/YouTube Section",
} satisfies Meta<typeof YouTubeSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("youtube", "compact") };
export const Empty: Story = { args: sectionStory("youtube", "empty") };
