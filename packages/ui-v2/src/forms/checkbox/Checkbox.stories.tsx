import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Checkbox } from "./index";

const meta = {
  args: { "aria-label": "Accept terms and conditions" },
  component: Checkbox,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Forms/Checkbox",
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-(--spacing-s)">
      <Checkbox {...args} />
      <Checkbox {...args} defaultChecked />
      <Checkbox {...args} checked="indeterminate" />
      <Checkbox {...args} disabled />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const Interaction: Story = {
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "Accept terms and conditions" });
    await userEvent.tab();
    await expect(box).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(box).toBeChecked();
  },
};
