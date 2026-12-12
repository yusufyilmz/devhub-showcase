import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { YouTubeSection } from "./YouTubeSection";

const meta = {
  args: sectionStory("youtube"),
  component: YouTubeSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-youtube-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Video/YouTube Section",
} satisfies Meta<typeof YouTubeSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole("button", { name: "Load YouTube video: Example film" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Open original: Example film ↗" }),
    ).toHaveAttribute("href", "https://www.youtube.com/watch?v=aqz-KE-bpKQ");
    await expect(canvasElement.querySelector("iframe")).not.toBeInTheDocument();
  },
};
export const Compact: Story = { args: sectionStory("youtube", "compact") };
