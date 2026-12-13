import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { SocialLinksSection } from "./SocialLinksSection";

const meta = {
  args: sectionStory("social-links"),
  component: SocialLinksSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-social-links-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/Social Links/Social Links Section",
} satisfies Meta<typeof SocialLinksSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("social-links", "compact") };

export const PortfolioAndJournal: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Find me online" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: /Portfolio/ })).toHaveAttribute(
      "href",
      "https://example.com/portfolio",
    );
    await expect(canvas.getByRole("link", { name: /Journal/ })).toHaveAttribute(
      "href",
      "https://example.com/journal",
    );
  },
};
