import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Progress } from "./Progress";
import { ProgressValueChange } from "./Progress.examples";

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
  title: "UI V2/Feedback/Progress",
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

export const ValueChange: Story = {
  play: async ({ canvas, userEvent }) => {
    const progress = canvas.getByRole("progressbar", { name: "Uploading draft" });
    await expect(progress).toHaveAttribute("aria-valuenow", "25");
    await userEvent.click(canvas.getByRole("button", { name: "Advance to 75%" }));
    await expect(progress).toHaveAttribute("aria-valuenow", "75");
    await userEvent.click(canvas.getByRole("button", { name: "Reset to 25%" }));
    await expect(progress).toHaveAttribute("aria-valuenow", "25");
  },
  render: () => <ProgressValueChange />,
};
