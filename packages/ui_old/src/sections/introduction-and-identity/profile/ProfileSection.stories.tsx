import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { ProfileSection } from "./ProfileSection";

const meta = {
  args: sectionStory("profile"),
  component: ProfileSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-profile-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Introduction And Identity/Profile/Profile Section",
} satisfies Meta<typeof ProfileSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Designer profile" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Alex Morgan" })).toBeVisible();
    await expect(canvas.getByText("Barcelona, Spain")).toBeVisible();
  },
};
export const Compact: Story = { args: sectionStory("profile", "compact") };
