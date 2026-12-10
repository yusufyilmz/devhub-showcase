import type { Meta, StoryObj } from "@storybook/react-vite";

import { WorkMedia } from "../work-media/WorkMedia";
import { MediaFigure } from "./MediaFigure";

const meta = {
  args: {
    caption: "A closer look at the work.",
    children: (
      <WorkMedia
        imageUrl={undefined}
        sourceUrl="https://www.instagram.com/p/ABC123/"
        title="Ridgeline portfolio"
      />
    ),
  },
  component: MediaFigure,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <MediaFigure {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/MediaFigure",
} satisfies Meta<typeof MediaFigure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutCaption: Story = { args: { caption: undefined } };
