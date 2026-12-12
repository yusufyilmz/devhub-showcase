import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { PinterestSection } from "./PinterestSection";

const meta = {
  args: sectionStory("pinterest"),
  component: PinterestSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-pinterest-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Social Feed/Pinterest Section",
} satisfies Meta<typeof PinterestSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const original = canvas.getByRole("link", { name: "Open original: Signal cover ↗" });
    await expect(canvas.getByRole("img", { name: "Signal cover" })).toBeVisible();
    await expect(original).toHaveAttribute(
      "href",
      "https://www.pinterest.com/pin/123456789012345678/",
    );
    await expect(original).toHaveAttribute("target", "_blank");
    await expect(canvasElement.querySelector("iframe")).not.toBeInTheDocument();
  },
};
export const Compact: Story = { args: sectionStory("pinterest", "compact") };
