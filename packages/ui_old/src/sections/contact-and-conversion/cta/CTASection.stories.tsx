import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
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
  id: "ui-old-sections-cta-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/CTA/CTA Section",
} satisfies Meta<typeof CTASection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Send a project brief" })).toHaveAttribute(
      "href",
      "https://example.com/contact",
    );
    await expect(
      canvas.getByText("Include your timeline and what you need help with."),
    ).toBeVisible();
  },
};
export const Compact: Story = { args: sectionStory("cta", "compact") };
