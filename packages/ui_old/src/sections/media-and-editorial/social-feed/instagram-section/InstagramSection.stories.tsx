import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { InstagramSection } from "./InstagramSection";

const meta = {
  args: sectionStory("instagram"),
  component: InstagramSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-instagram-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Social Feed/Instagram Section",
} satisfies Meta<typeof InstagramSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const original = canvas.getByRole("link", { name: "Open original: Form study ↗" });
    await expect(canvas.getByRole("img", { name: "Form study" })).toBeVisible();
    await expect(original).toHaveAttribute("href", "https://www.instagram.com/p/CX0Example/");
    await expect(original).toHaveAttribute("target", "_blank");
    await expect(canvasElement.querySelector("iframe")).not.toBeInTheDocument();
  },
};
export const Compact: Story = { args: sectionStory("instagram", "compact") };
