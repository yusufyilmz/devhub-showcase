import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Checkbox } from "./index";

const meta = {
  args: { "aria-label": "Accept terms and conditions" },
  component: Checkbox,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Checkbox",
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-s">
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Unchecked", <Checkbox aria-label="Accept terms and conditions" key="Unchecked" />],
        ["Checked", <Checkbox aria-label="Email updates" defaultChecked key="Checked" />],
        [
          "Indeterminate",
          <Checkbox
            aria-label="Some projects selected"
            checked="indeterminate"
            key="Indeterminate"
          />,
        ],
        ["Disabled", <Checkbox aria-label="Required updates" disabled key="Disabled" />],
        [
          "Checked and disabled",
          <Checkbox
            aria-label="Security updates"
            defaultChecked
            disabled
            key="Checked and disabled"
          />,
        ],
      ]}
    />
  ),
};
