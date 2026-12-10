import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VideoPlayer } from "./VideoPlayer";

const meta = {
  args: {
    caption: "A closer look at the work.",
    source: "native",
    src: "https://example.com/walkthrough.mp4",
    title: "Walkthrough",
    viewport: "wide",
  },
  component: VideoPlayer,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-4xl">
      <VideoPlayer {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/VideoPlayer",
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = { args: { viewport: "narrow" } };

export const Embed: Story = {
  args: {
    caption: "A closer look at the work.",
    source: "embed",
    src: undefined,
    title: "Example project video",
    youtubeId: "dQw4w9WgXcQ",
  },
};

export const EmbedInteraction: Story = {
  args: { ...Embed.args },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Load YouTube video/ }));
    await expect(canvasElement.querySelector("iframe")).not.toBeNull();
  },
};
