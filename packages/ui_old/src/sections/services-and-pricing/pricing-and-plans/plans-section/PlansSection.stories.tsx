import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { PlansSection } from "./PlansSection";

const meta = {
  args: sectionStory("plans"),
  component: PlansSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-plans-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Services And Pricing/Pricing And Plans/Plans Section",
} satisfies Meta<typeof PlansSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("plans", "compact") };

export const PlanComparison: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "pricing-comparison" },
    },
  },
};
