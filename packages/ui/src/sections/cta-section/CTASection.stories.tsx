import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { CTASection } from "./CTASection";

const meta = {
  args: sectionStory("cta"),
  component: CTASection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/CTA Section",
} satisfies Meta<typeof CTASection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("cta", "compact") };
export const Empty: Story = { args: sectionStory("cta", "empty") };
