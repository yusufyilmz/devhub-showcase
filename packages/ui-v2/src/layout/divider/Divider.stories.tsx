import type { Meta, StoryObj } from "@storybook/react-vite";

import { Divider } from "./Divider";

const meta = {
  args: { decorative: true },
  component: Divider,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Layout/Divider",
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex w-full max-w-60 flex-col gap-lg text-sm text-foreground">
      <p className="m-0">Project overview</p>
      <Divider {...args} />
      <p className="m-0">Publishing options</p>
    </div>
  ),
};

export const Announced: Story = {
  args: { decorative: false },
  render: (args) => (
    <div className="flex w-full max-w-60 flex-col gap-lg text-sm text-foreground">
      <p className="m-0">Draft</p>
      <Divider {...args} />
      <p className="m-0">Published</p>
    </div>
  ),
};
