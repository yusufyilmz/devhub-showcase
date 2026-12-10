import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContentCarousel } from "./ContentCarousel";

const tile = (tone: string) => <div aria-hidden="true" className={`size-full ${tone}`} />;

const items = [
  { content: tile("bg-muted"), id: "atlas", title: "Atlas interface" },
  { content: tile("bg-secondary"), id: "editorial", title: "Editorial direction" },
  { content: tile("bg-accent"), id: "shared", title: "A shared design language" },
  { content: tile("bg-muted"), id: "quiet", title: "A quieter workspace" },
];

const meta = {
  args: {
    items,
    label: "Selected work",
  },
  component: ContentCarousel,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[1080px]">
      <ContentCarousel {...args} />
    </div>
  ),
  title: "UI v2/Displays/ContentCarousel",
} satisfies Meta<typeof ContentCarousel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutControls: Story = {
  args: { showControls: false },
};

export const Narrow: Story = {
  render: (args) => (
    <div className="max-w-[320px]">
      <ContentCarousel {...args} />
    </div>
  ),
};
