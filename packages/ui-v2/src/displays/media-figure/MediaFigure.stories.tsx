import type { Meta, StoryObj } from "@storybook/react-vite";

import { WorkMedia } from "../work-media/WorkMedia";
import { MediaFigure } from "./MediaFigure";

const meta = {
  args: {
    caption: "A closer look at the work.",
    children: <WorkMedia imageUrl="/examples/atlas-interface.svg" title="Atlas interface" />,
  },
  component: MediaFigure,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <MediaFigure {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Media Figure",
} satisfies Meta<typeof MediaFigure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutCaption: Story = { args: { caption: undefined } };

export const SourceLink: Story = {
  args: {
    children: (
      <WorkMedia sourceUrl="https://www.instagram.com/p/ABC123/" title="Ridgeline portfolio" />
    ),
  },
};
