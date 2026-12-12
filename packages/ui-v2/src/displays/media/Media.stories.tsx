import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Media } from "./Media";

const meta = {
  args: { imageUrl: "/examples/atlas-interface.svg", title: "Atlas fixture" },
  component: Media,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <Media {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Media",
} satisfies Meta<typeof Media>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cover: Story = {};

export const WithCaption: Story = {
  args: { caption: "A closer look at the work." },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("A closer look at the work.")).toBeVisible();
    await expect(canvasElement.querySelector("figure")).not.toBeNull();
  },
};

export const ImageError: Story = {
  args: { imageUrl: "/missing-cover-for-storybook.jpg", title: "Ridgeline portfolio" },
};

export const VideoConsent: Story = {
  args: { imageUrl: undefined, title: "Example project video", youtubeId: "dQw4w9WgXcQ" },
};

export const VideoLoaded: Story = {
  args: { imageUrl: undefined, title: "Example project video", youtubeId: "dQw4w9WgXcQ" },
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Load YouTube video: Example project video" }),
    );
    await expect(canvasElement.querySelector("iframe")).not.toBeNull();
  },
};

export const SourceLink: Story = {
  args: {
    caption: "Posted on Instagram.",
    imageUrl: undefined,
    sourceUrl: "https://www.instagram.com/p/ABC123/",
    title: "Ridgeline portfolio",
  },
};

export const Unavailable: Story = {
  args: { imageUrl: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Media unavailable");
  },
};

export const CustomMedia: Story = {
  args: {
    caption: "Any media can sit inside, such as a video player.",
    children: (
      <div className="grid aspect-video place-items-center rounded-2xl border border-border bg-muted text-muted-foreground">
        Custom media
      </div>
    ),
    imageUrl: undefined,
    title: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Custom media")).toBeVisible();
    await expect(canvas.queryByRole("status")).toBeNull();
  },
};
