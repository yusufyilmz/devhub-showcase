import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Switch } from "./index";

const meta = {
  args: { "aria-label": "Public profile" },
  component: Switch,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Switch",
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-(--spacing-s)">
      <Switch {...args} />
      <Switch {...args} defaultChecked />
      <Switch {...args} disabled />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const Interaction: Story = {
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Public profile" });
    await userEvent.tab();
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(toggle).toBeChecked();
  },
};
