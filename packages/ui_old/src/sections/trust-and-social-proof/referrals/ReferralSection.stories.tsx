import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { ReferralSection } from "./ReferralSection";

const meta = {
  args: {
    referrals: [
      {
        contactInfo: null,
        createdAt: "2026-03-08T12:00:00.000Z",
        feedback: "Alex made the archive easier for our team to use.",
        id: "feature-referral",
        name: "Morgan Lee",
        recommendation: null,
        relationship: "Project collaborator",
        sessionId: "fictional-session",
        updatedAt: "2026-03-08T12:00:00.000Z",
      },
    ],
  },
  component: ReferralSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-referral-section",
  title: "UI Old/Sections/Trust And Social Proof/Referrals/Referral Section",
} satisfies Meta<typeof ReferralSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FeaturedTestimonial: Story = {
  play: async ({ canvas }) => {
    const quote = canvas.getByText("Alex made the archive easier for our team to use.");
    const attribution = canvas.getByText("Morgan Lee");
    await expect(quote.closest("blockquote")).toBeVisible();
    await expect(attribution.closest("figcaption")).toHaveTextContent("Project collaborator");
    await expect(quote.closest("figure")).toBe(attribution.closest("figure"));
  },
};
