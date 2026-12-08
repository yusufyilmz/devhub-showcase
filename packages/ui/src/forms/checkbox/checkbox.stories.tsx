import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Checkbox } from "./index";

const meta = {
  args: { "aria-label": "Accept terms and conditions" },
  component: Checkbox,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Checkbox",
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLabel: Story = {
  args: { "aria-label": undefined, id: "terms" },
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

export const Checked: Story = { args: { checked: true } };
export const Indeterminate: Story = { args: { checked: "indeterminate" } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { "aria-invalid": true } };

export const ApprovedStates: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Partially selected" })).toHaveAttribute(
      "aria-checked",
      "mixed",
    );
    await userEvent.tab();
    await expect(canvas.getByRole("checkbox", { name: "Unselected" })).toHaveFocus();
  },
  render: () => (
    <div className="grid gap-sm">
      {[
        { checked: false, label: "Unselected" },
        { checked: true, label: "Selected" },
        { checked: "indeterminate", label: "Partially selected" },
      ].flatMap(({ checked, label }) =>
        [false, true].map((disabled) => {
          const id = `${label.replaceAll(" ", "-")}-${disabled}`;
          return (
            <div className="flex items-center gap-2" key={id}>
              <Checkbox
                defaultChecked={checked === "indeterminate" ? checked : checked === true}
                disabled={disabled}
                id={id}
              />
              <label htmlFor={id}>
                {label}
                {disabled ? " (disabled)" : ""}
              </label>
            </div>
          );
        }),
      )}
      <div className="flex items-center gap-2">
        <Checkbox aria-describedby="checkbox-error" aria-invalid id="required-option" />
        <label htmlFor="required-option">Required</label>
        <span className="text-sm text-[color:var(--clr-red-400)]" id="checkbox-error">
          Select this option to continue
        </span>
      </div>
    </div>
  ),
};
