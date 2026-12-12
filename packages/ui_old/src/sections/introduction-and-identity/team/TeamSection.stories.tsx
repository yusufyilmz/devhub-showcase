import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { TeamSection } from "./TeamSection";

const meta = {
  args: sectionStory("team"),
  component: TeamSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-team-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Introduction And Identity/Team/Team Section",
} satisfies Meta<typeof TeamSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: {
        ...meta.args.section.options,
        description: "Design and research for public-interest projects.",
      },
      title: "The studio behind Atlas",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Alex Morgan" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Sam Rivera" })).toBeVisible();
    await expect(canvas.getByText("Design lead")).toBeVisible();
    await expect(canvas.getByText("Research lead")).toBeVisible();
  },
};
export const Compact: Story = { args: sectionStory("team", "compact") };
