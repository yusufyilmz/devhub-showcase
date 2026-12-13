import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { NewsletterSection } from "./NewsletterSection";

const meta = {
  args: sectionStory("newsletter"),
  component: NewsletterSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-newsletter-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/Newsletter/Newsletter Section",
} satisfies Meta<typeof NewsletterSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Studio dispatch" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Subscribe" })).toHaveAttribute(
      "href",
      "https://example.com/newsletter",
    );
  },
};
export const Compact: Story = { args: sectionStory("newsletter", "compact") };
