import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { FeaturesSection } from "./FeaturesSection";

const meta = {
  args: sectionStory("features"),
  component: FeaturesSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Features Section",
} satisfies Meta<typeof FeaturesSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("features", "compact") };
export const Empty: Story = { args: sectionStory("features", "empty") };

export const BentoGrid: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "features-bento" },
    },
  },
};
