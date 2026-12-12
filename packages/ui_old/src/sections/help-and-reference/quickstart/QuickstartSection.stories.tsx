import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, spyOn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { QuickstartSection } from "./QuickstartSection";

const meta = {
  args: {
    section: {
      ...sectionStory("quickstart").section,
      options: { description: "Install the dependencies, then start the development server." },
      title: "Run the project locally",
    },
  },
  component: QuickstartSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-quickstart-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Help And Reference/Quickstart/Quickstart Section",
} satisfies Meta<typeof QuickstartSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, "writeText")
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Clipboard denied"));
    try {
      await userEvent.click(
        canvas.getByRole("button", { name: "Copy command: Install dependencies" }),
      );
      await expect(write).toHaveBeenNthCalledWith(1, "pnpm install");
      await expect(canvas.getByText("Copied", { exact: true })).toBeVisible();
      await userEvent.click(canvas.getByRole("button", { name: "Copy command: Run the preview" }));
      await expect(write).toHaveBeenNthCalledWith(2, "pnpm dev");
      await expect(canvas.getByText("Could not copy")).toBeVisible();
    } finally {
      write.mockRestore();
    }
  },
};
export const Compact: Story = { args: sectionStory("quickstart", "compact") };
