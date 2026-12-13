import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Checkbox } from "./index";

const meta = {
  args: { "aria-label": "Accept terms and conditions" },
  component: Checkbox,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=405-4799",
    },
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "UI Old/Forms/Checkbox",
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLabel: Story = {
  args: { "aria-label": undefined, id: "terms" },
  globals: { brand: "default", mode: "light", theme: "platform" },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms and conditions" });
    await userEvent.tab();
    await expect(checkbox).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox {...args} />
      <label htmlFor="terms">Accept terms and conditions</label>
    </div>
  ),
};

export const KeyboardFocus: Story = { ...WithLabel, play: undefined };

export const MixedKeyboard: Story = {
  ...WithLabel,
  args: { ...WithLabel.args, defaultChecked: "indeterminate" },
};

export const Checked: Story = { args: { checked: true } };
export const Indeterminate: Story = { args: { checked: "indeterminate" } };
export const Disabled: Story = { args: { disabled: true } };
const approvedStates = [
  { checked: false, disabled: false, label: "Unchecked" },
  { checked: true, disabled: false, label: "Checked" },
  { checked: "indeterminate", disabled: false, label: "Mixed" },
  { checked: false, disabled: true, label: "Disabled unchecked" },
  { checked: true, disabled: true, label: "Disabled checked" },
  { checked: "indeterminate", disabled: true, label: "Disabled mixed" },
] as const;

export const ApprovedStates: Story = {
  globals: { brand: "default", mode: "light", theme: "platform" },
  play: async ({ canvas, userEvent }) => {
    for (const { label, checked, disabled } of approvedStates) {
      const checkbox = canvas.getByRole("checkbox", { name: label });
      await expect(checkbox).toHaveAttribute(
        "aria-checked",
        checked === "indeterminate" ? "mixed" : String(checked),
      );
      if (disabled) await expect(checkbox).toBeDisabled();
      else await expect(checkbox).toBeEnabled();
    }

    const unchecked = canvas.getByRole("checkbox", { name: "Unchecked" });
    const checked = canvas.getByRole("checkbox", { name: "Checked" });
    const mixed = canvas.getByRole("checkbox", { name: "Mixed" });
    const disabledMixed = canvas.getByRole("checkbox", { name: "Disabled mixed" });

    await userEvent.tab();
    await expect(unchecked).toHaveFocus();
    await userEvent.tab();
    await expect(checked).toHaveFocus();
    await userEvent.tab();
    await expect(mixed).toHaveFocus();
    await userEvent.tab();
    await expect(mixed).not.toHaveFocus();
    await expect(disabledMixed).toHaveAttribute("aria-checked", "mixed");
  },
  render: () => (
    <div className="grid grid-flow-col grid-rows-3 gap-x-6 gap-y-4 rounded-md bg-background p-4 text-foreground">
      {approvedStates.map(({ label, checked, disabled }) => (
        <label className="flex items-center gap-2 text-sm" key={label}>
          <Checkbox defaultChecked={checked} disabled={disabled} />
          {label}
        </label>
      ))}
    </div>
  ),
};

export const DarkStates: Story = {
  ...ApprovedStates,
  globals: { brand: "default", mode: "dark", theme: "platform" },
};

export const CopperStates: Story = {
  ...ApprovedStates,
  globals: { brand: "copper", mode: "light" },
};

export const Invalid: Story = {
  args: { "aria-describedby": "terms-error", "aria-invalid": true, "aria-label": undefined },
  globals: { brand: "default", mode: "light", theme: "platform" },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms and conditions" });
    await expect(checkbox).toBeInvalid();
    await expect(checkbox).toHaveAccessibleDescription("Accept the terms to continue.");
  },
  render: (args) => (
    <div className="grid gap-1">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox {...args} />
        Accept terms and conditions
      </label>
      <p className="text-sm text-destructive" id="terms-error">
        Accept the terms to continue.
      </p>
    </div>
  ),
};
