import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusIndicator } from "./StatusIndicator";

const meta = {
  args: { color: "green", label: "Online", mode: "decorative" },
  argTypes: {
    color: { control: "select", options: ["green", "gray", "red", "blue"] },
    mode: { control: "select", options: ["decorative", "semantic"] },
  },
  component: StatusIndicator,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Status Indicator",
} satisfies Meta<typeof StatusIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Colours: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <StatusIndicator color="green" label="Published" />
      <StatusIndicator color="gray" label="Draft" />
      <StatusIndicator color="red" label="Failed" />
      <StatusIndicator color="blue" label="Scheduled" />
    </div>
  ),
};

export const Semantic: Story = { args: { label: "Published", mode: "semantic" } };
export const Pulse: Story = { args: { label: "Syncing", pulse: true } };
