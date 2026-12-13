import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Switch } from "./index";

const meta = {
  args: { "aria-label": "Public profile" },
  component: Switch,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Switch",
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-s">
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Off", <Switch aria-label="Public profile" key="Off" />],
        ["On", <Switch aria-label="Weekly digest" defaultChecked key="On" />],
        [
          "Disabled and off",
          <Switch aria-label="Public comments" disabled key="Disabled and off" />,
        ],
        [
          "Disabled and on",
          <Switch aria-label="Security emails" defaultChecked disabled key="Disabled and on" />,
        ],
      ]}
    />
  ),
};
