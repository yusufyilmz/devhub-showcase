import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { FeaturesSection } from "./FeaturesSection";

const meta = {
  args: sectionStory("features"),
  component: FeaturesSection,
  decorators: [
    (Story) => (
      <div style={{ paddingInline: "clamp(20px, 4.45vw, 64px)" }}>
        <PortfolioStoryFrame fullBleed>
          <Story />
        </PortfolioStoryFrame>
      </div>
    ),
  ],
  id: "ui-old-sections-features-section",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Sections/Services And Pricing/Features/Features Section",
} satisfies Meta<typeof FeaturesSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("features", "compact") };

export const BentoGrid: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "features-bento" },
    },
  },
};

export const Walkthrough: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "features-walkthrough" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Filter reports" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};
