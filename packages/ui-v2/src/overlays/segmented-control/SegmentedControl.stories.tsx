import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { SegmentedControl, type SegmentedControlOption } from "./SegmentedControl";

const options: SegmentedControlOption[] = [
  { label: "All", value: "all" },
  { label: "Drafts", value: "drafts" },
  { label: "Published", value: "published" },
];

const meta = {
  args: {
    "aria-label": "Show",
    defaultValue: "all",
    onValueChange: fn(),
    options,
  },
  component: SegmentedControl,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Segmented Control",
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-(--spacing-md)">
      {["all", "drafts", "published"].map((value) => (
        <SegmentedControl {...args} aria-label={`Show ${value}`} defaultValue={value} key={value} />
      ))}
    </div>
  ),
};

export const WithDisabledOption: Story = {
  args: {
    options: [...options.slice(0, 2), { disabled: true, label: "Published", value: "published" }],
  },
};

function Filter() {
  const [value, setValue] = useState("all");
  return (
    <div className="flex flex-col items-start gap-(--spacing-sm)">
      <SegmentedControl
        aria-label="Show"
        onValueChange={setValue}
        options={options}
        value={value}
      />
      <p className="text-muted-foreground text-sm">Showing {value}</p>
    </div>
  );
}

export const InContext: Story = {
  render: () => <Filter />,
};

export const Interaction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Drafts" }));
    expect(args.onValueChange).toHaveBeenCalledWith("drafts");
    expect(canvas.getByRole("radio", { name: "Drafts" })).toHaveAttribute("aria-checked", "true");
  },
};
