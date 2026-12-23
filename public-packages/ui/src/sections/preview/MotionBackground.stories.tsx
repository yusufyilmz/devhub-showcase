import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { MotionBackground } from "./MotionBackground";

const meta = {
  args: {
    crop: "cover",
    kind: "video",
    labels: { pauseBackgroundMotion: "Pause background", playBackgroundMotion: "Play background" },
    overlay: "strong",
    src: "/artwork/motion/tides.webm",
    still: "/artwork/motion/tides.png",
  },
  component: MotionBackground,
  render: (args) => (
    <div className="relative isolate grid min-h-72 gap-sm bg-background p-md text-foreground">
      <MotionBackground {...args} />
      <h2 className="text-3xl">The tide table</h2>
      <a className="w-fit underline" href="#coast">
        Visit the coast
      </a>
    </div>
  ),
} satisfies Meta<typeof MotionBackground>;
export default meta;
type Story = StoryObj<typeof meta>;

export const KeyboardPlayback: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Play background" });
    button.focus();
    await expect(canvasElement.querySelector("video")).toBeNull();
    await userEvent.keyboard("{Enter}");
    const video = canvasElement.querySelector("video");
    if (!video) throw new Error("Missing player");
    await waitFor(() => expect(video).toBeVisible(), { timeout: 6000 });
    await expect(canvas.getByRole("button", { name: "Pause background" })).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(video).not.toBeVisible();
    await expect(canvas.getByRole("link")).toBeVisible();
  },
};

export const ReducedMotion: Story = {
  globals: { motion: "reduced" },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByRole("button")).toBeNull();
    await expect(canvasElement.querySelector('[data-slot="motion-poster"]')).toBeVisible();
    await expect(canvas.getByRole("link")).toBeVisible();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ default: meta, KeyboardPlayback, ReducedMotion }} />,
};
