import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { PricingSection } from "./PricingSection";

const meta = {
  args: sectionStory("pricing"),
  component: PricingSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-pricing-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Services And Pricing/Pricing And Plans/Pricing Section",
} satisfies Meta<typeof PricingSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("pricing", "compact") };

export const PlanComparison: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "pricing-comparison" },
    },
  },
};
