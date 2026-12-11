import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { WorkMedia } from "./WorkMedia";

const meta = {
  args: { imageUrl: "/examples/atlas-interface.svg", title: "Atlas fixture" },
  component: WorkMedia,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <WorkMedia {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Work Media",
} satisfies Meta<typeof WorkMedia>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cover: Story = {};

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
