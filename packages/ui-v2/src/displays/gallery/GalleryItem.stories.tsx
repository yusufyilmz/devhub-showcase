import type { Meta, StoryObj } from "@storybook/react-vite";

import { GalleryItem } from "./GalleryItem";

const meta = {
  args: {
    index: "01 / 04",
    size: "tile",
    title: "Atlas interface",
  },
  argTypes: {
    size: { control: "select", options: ["feature", "wide", "tile", "phone"] },
  },
  component: GalleryItem,
  decorators: [
    (Story) => (
      <div className="w-[min(100%,488px)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  render: (args) => (
    <GalleryItem {...args}>
      <div className="flex size-full items-center justify-center bg-muted text-sm text-muted-foreground">
        Media
      </div>
    </GalleryItem>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/GalleryItem",
} satisfies Meta<typeof GalleryItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Wide: Story = { args: { size: "wide" } };
export const Linked: Story = { args: { href: "#atlas" } };
