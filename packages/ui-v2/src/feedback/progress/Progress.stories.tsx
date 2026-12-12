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

/** The position in a carousel: the current step is long, the others short. */
export const Segments: Story = {
  args: { active: 1, count: 4, label: undefined, variant: "segments" },
  render: (args) => <Progress {...args} />,
};

export const SegmentCounts: Story = {
  render: () => (
    <div className="grid gap-(--spacing-sm)">
      {([2, 3, 4, 5] as const).map((count) => (
        <div className="flex items-center gap-(--spacing-md)" key={count}>
          <span className="w-16 text-sm text-muted-foreground">{count} slides</span>
          <Progress active={1} count={count} variant="segments" />
        </div>
      ))}
    </div>
  ),
};

export const SegmentsLastSlide: Story = {
  args: { active: 4, count: 4, label: undefined, variant: "segments" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar", { name: "Slide 4 of 4" })).toBeVisible();
  },
  render: (args) => <Progress {...args} />,
};
