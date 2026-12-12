import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Feedback/Progress",
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Values: Story = {
  render: () => (
    <div className="flex flex-col gap-md">
      {[0, 25, 50, 75, 100].map((value) => (
        <Progress key={value} label={`${value}% complete`} value={value} />
      ))}
      <Progress indeterminate="static" label="Waiting" />
      <Progress indeterminate="animated" label="Syncing" />
    </div>
  ),
};

export const IndeterminateWithoutAnimation: Story = {
  play: async ({ canvas }) => {
    const waiting = canvas.getByRole("progressbar", { name: "Waiting for the server" });
    const syncing = canvas.getByRole("progressbar", { name: "Syncing portfolio" });
    const staticPattern = waiting.querySelector('[data-slot="progress-static-mark"]');
    const fallback = syncing.querySelector('[data-slot="progress-static-mark"]');
    const stripes = syncing.querySelector('[data-slot="progress-stripes"]');

    await expect(waiting).not.toHaveAttribute("aria-valuenow");
    await expect(syncing).not.toHaveAttribute("aria-valuenow");
    if (!staticPattern || !fallback || !stripes) {
      throw new Error("Missing indeterminate progress artwork");
    }

    const hatch = getComputedStyle(fallback);
    await expect(hatch.backgroundImage).toContain("repeating-linear-gradient");
    await expect(hatch.backgroundImage).toBe(getComputedStyle(staticPattern).backgroundImage);
    await expect(hatch.opacity).toBe("1");
    await expect(getComputedStyle(stripes).animationDuration).toBe("0s");
    await expect(getComputedStyle(stripes).opacity).toBe("0");
  },
  render: () => (
    <div className="flex w-60 max-w-full flex-col gap-md">
      <Progress indeterminate="static" label="Waiting for the server" />
      <Progress data-animation="none" indeterminate="animated" label="Syncing portfolio" />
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
    <div className="grid gap-sm">
      {([2, 3, 4, 5] as const).map((count) => (
        <div className="flex items-center gap-md" key={count}>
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

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ...[0, 25, 50, 75, 100].map(
          (value) =>
            [
              `Bar · ${value}%`,
              <Progress
                key={`Bar · ${value}%`}
                label={`Upload ${value}% complete`}
                value={value}
              />,
            ] as const,
        ),
        [
          "Indeterminate · animated",
          <Progress indeterminate="animated" key="Indeterminate · animated" label="Syncing" />,
        ],
        [
          "Indeterminate · static",
          <Progress indeterminate="static" key="Indeterminate · static" label="Waiting" />,
        ],
        ...([2, 3, 4, 5] as const).map(
          (count) =>
            [
              `Segments · ${count} slides`,
              <Progress
                active={1}
                count={count}
                key={`Segments · ${count} slides`}
                variant="segments"
              />,
            ] as const,
        ),
        [
          "Segments · last slide",
          <Progress active={4} count={4} key="Segments · last slide" variant="segments" />,
        ],
        ["Value change", <ProgressValueChange key="Value change" />],
      ]}
    />
  ),
};
