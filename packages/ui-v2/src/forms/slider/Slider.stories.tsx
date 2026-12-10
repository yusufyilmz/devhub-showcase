import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Slider } from "./index";

const meta = {
  args: { "aria-label": "Volume", defaultValue: [50] },
  component: Slider,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Slider",
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
};

export const Range: Story = {
  args: { "aria-label": "Price", defaultValue: [20, 80] },
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="h-44">
      <Slider {...args} />
    </div>
  ),
};

function ControlledExample() {
  const [value, setValue] = useState([40]);
  return (
    <div className="grid w-64 gap-(--spacing-s)">
      <Slider aria-label="Brightness" onValueChange={setValue} value={value} />
      <p className="text-sm text-muted-foreground">Brightness: {value[0]}</p>
    </div>
  );
}

export const Controlled: Story = { render: () => <ControlledExample /> };

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const thumb = canvas.getByRole("slider", { name: "Volume" });
    await userEvent.click(thumb);
    await userEvent.keyboard("{ArrowRight}");
    await expect(thumb).toHaveAttribute("aria-valuenow", "51");
  },
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
};
