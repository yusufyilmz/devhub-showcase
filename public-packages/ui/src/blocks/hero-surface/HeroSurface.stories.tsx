import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { HeroSurface } from "./HeroSurface";

const meta = {
  args: {
    autoPlay: false,
    children: (
      <div className="grid gap-sm py-16">
        <h2 className="m-0 text-3xl font-semibold">Mira Vale</h2>
        <p className="m-0">Product designer working on calm, useful tools.</p>
      </div>
    ),
    media: {
      kind: "image",
      overlay: "soft",
      position: "center",
      url: new URL("/artwork/motion/tides.png", window.location.origin).href,
    },
  },
  component: HeroSurface,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Blocks/Hero Surface",
} satisfies Meta<typeof HeroSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutMedia: Story = { args: { media: undefined } };

export const StrongOverlay: Story = {
  args: { media: { ...meta.args.media, overlay: "strong" } },
};

export const Cinematic: Story = {
  args: {
    media: {
      kind: "video",
      overlay: "soft",
      position: "center",
      poster: "/artwork/motion/tides.png",
      url: "/artwork/motion/tides.webm",
    },
    variant: "cinematic",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const video = canvasElement.querySelector("video");
    if (!video) throw new Error("Missing player");
    await expect(video.paused).toBe(true);
    await userEvent.click(canvas.getByRole("button", { name: "Play background video" }));
    await waitFor(() => expect(video.currentTime).toBeGreaterThan(0), { timeout: 6000 });
    await userEvent.click(canvas.getByRole("button", { name: "Pause background video" }));
    await waitFor(() => expect(video.paused).toBe(true));
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{ Cinematic, Default, default: meta, StrongOverlay, WithoutMedia }}
      wide
    />
  ),
};
