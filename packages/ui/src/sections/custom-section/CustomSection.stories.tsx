import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { CustomSection } from "./CustomSection";

const meta = {
  args: sectionStory("custom"),
  component: CustomSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Custom Section",
} satisfies Meta<typeof CustomSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("custom", "compact") };
export const Empty: Story = { args: sectionStory("custom", "empty") };
