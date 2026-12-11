import type { Meta, StoryObj } from "@storybook/react-vite";

import { Separator } from "./Separator";

const meta = {
  args: { decorative: true, orientation: "horizontal" },
  component: Separator,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Separator",
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-md text-sm text-foreground">
      <span>Profile</span>
      <Separator {...args} />
      <span>Settings</span>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-lg text-sm text-foreground">
      <div className="flex w-64 flex-col gap-md">
        <span>Horizontal</span>
        <Separator />
      </div>
      <div className="flex h-7 items-stretch gap-md">
        <span>Left</span>
        <Separator orientation="vertical" />
        <span>Right</span>
      </div>
    </div>
  ),
};

export const Announced: Story = {
  args: { decorative: false },
  render: (args) => (
    <div className="flex w-64 flex-col gap-md text-sm text-foreground">
      <span>Draft</span>
      <Separator {...args} />
      <span>Published</span>
    </div>
  ),
};
