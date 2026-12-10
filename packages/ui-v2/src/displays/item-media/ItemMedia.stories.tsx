import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ItemMedia } from "./ItemMedia";

const meta = {
  args: { title: "Atlas fixture", type: "image" },
  component: ItemMedia,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <ItemMedia {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/ItemMedia",
} satisfies Meta<typeof ItemMedia>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: {
    imageUrl:
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#888"/></svg>',
      ),
  },
};

export const Video: Story = {
  args: {
    title: "Example project video",
    type: "video",
    youtubeId: "dQw4w9WgXcQ",
  },
  play: async ({ canvas, userEvent }) => {
    const load = canvas.getByRole("button", { name: /Load YouTube video/ });
    await userEvent.click(load);
    await expect(canvas.getByRole("link", { name: /Open original/ })).toBeTruthy();
  },
};

export const NativeVideo: Story = {
  args: {
    title: "Walkthrough",
    type: "video",
    videoUrl: "https://example.com/walkthrough.mp4",
  },
};

export const Social: Story = {
  args: {
    sourceUrl: "https://www.instagram.com/p/ABC123/",
    title: "Ridgeline portfolio",
    type: "social",
  },
};
