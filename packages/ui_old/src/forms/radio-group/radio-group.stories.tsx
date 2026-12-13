import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Label } from "../label/label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

const meta = { component: RadioGroup, title: "UI Old/Forms/Radio Group" } satisfies Meta<
  typeof RadioGroup
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedOptions: Story = {
  play: async ({ canvas }) => {
    const group = canvas.getByRole("radiogroup", { name: "Visibility" });
    await expect(group).toBeInTheDocument();
    const publicOption = canvas.getByRole("radio", { name: "Public" });
    await expect(publicOption).toBeChecked();
    await userEvent.tab();
    await expect(publicOption).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    const unlisted = canvas.getByRole("radio", { name: "Unlisted" });
    await expect(unlisted).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(unlisted).toBeChecked();
    await expect(canvas.getByRole("radio", { name: "Password protected" })).toBeDisabled();
  },
  render: () => (
    <RadioGroup aria-label="Visibility" defaultValue="public">
      {[
        { label: "Public", value: "public" },
        { label: "Unlisted", value: "unlisted" },
        { disabled: true, label: "Password protected", value: "password" },
      ].map(({ disabled, label, value }) => (
        <div className="flex items-center gap-2" key={value}>
          <RadioGroupItem disabled={disabled} id={value} value={value} />
          <Label className={disabled ? "opacity-50" : undefined} htmlFor={value}>
            {label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  ),
};
