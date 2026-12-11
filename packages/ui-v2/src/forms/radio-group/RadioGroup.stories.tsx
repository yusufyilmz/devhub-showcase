import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Label } from "../label/index";
import { RadioGroup, RadioGroupItem } from "./index";

const meta = {
  args: { "aria-label": "Visibility", defaultValue: "public" },
  component: RadioGroup,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Radio Group",
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { disabled: false, label: "Public", value: "public" },
  { disabled: false, label: "Unlisted", value: "unlisted" },
  { disabled: true, label: "Password protected", value: "password" },
];

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      {options.map(({ disabled, label, value }) => (
        <div className="flex items-center gap-(--spacing-s)" key={value}>
          <RadioGroupItem disabled={disabled} id={`${value}-default`} value={value} />
          <Label htmlFor={`${value}-default`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <RadioGroup {...args} disabled>
      {options.map(({ label, value }) => (
        <div className="flex items-center gap-(--spacing-s)" key={value}>
          <RadioGroupItem id={`${value}-disabled`} value={value} />
          <Label htmlFor={`${value}-disabled`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
};

export const Interaction: Story = {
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
  render: (args) => (
    <RadioGroup {...args}>
      {options.map(({ disabled, label, value }) => (
        <div className="flex items-center gap-(--spacing-s)" key={value}>
          <RadioGroupItem disabled={disabled} id={`${value}-interaction`} value={value} />
          <Label htmlFor={`${value}-interaction`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
};
