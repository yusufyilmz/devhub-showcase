import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { TimelineSection } from "./TimelineSection";

const meta = {
  args: sectionStory("timeline"),
  component: TimelineSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Timeline Section",
} satisfies Meta<typeof TimelineSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("timeline", "compact") };
export const Empty: Story = { args: sectionStory("timeline", "empty") };
