import type { Meta, StoryObj } from "@storybook/react-vite";

import { Progress } from "./Progress";

const meta = {
  args: { label: "Upload progress", value: 50 },
  argTypes: {
    indeterminate: {
      control: "select",
      options: [undefined, "animated", "static"],
    },
    value: { control: { max: 100, min: 0, type: "range" } },
  },
  component: Progress,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Feedback/Progress",
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Values: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {[0, 25, 50, 75, 100].map((value) => (
        <Progress key={value} label={`${value}% complete`} value={value} />
      ))}
      <Progress indeterminate="static" label="Waiting" />
      <Progress indeterminate="animated" label="Syncing" />
    </div>
  ),
};
