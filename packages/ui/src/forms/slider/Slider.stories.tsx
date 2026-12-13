import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Slider } from "./index";

const meta = {
  args: { "aria-label": "Volume", defaultValue: [50] },
  component: Slider,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Slider",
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
    <div className="grid w-64 max-w-full gap-s">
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Single value", <Slider aria-label="Volume" defaultValue={[50]} key="Single value" />],
        ["Range", <Slider aria-label="Price" defaultValue={[20, 80]} key="Range" />],
        [
          "Vertical",
          <div className="h-44 px-2" key="Vertical">
            <Slider aria-label="Vertical volume" defaultValue={[50]} orientation="vertical" />
          </div>,
        ],
        ["Controlled", <ControlledExample key="Controlled" />],
        [
          "Disabled",
          <Slider aria-label="Disabled volume" defaultValue={[50]} disabled key="Disabled" />,
        ],
      ]}
    />
  ),
};
