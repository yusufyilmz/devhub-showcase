import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { TextField } from "./index";

const meta = {
  args: {
    helperText: "Choose a unique project name.",
    label: "Project name",
    placeholder: "Enter a name",
  },
  component: TextField,
  decorators: [(Story) => <div className="w-[310px]">{Story()}</div>],
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Text Field",
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  decorators: [(Story) => <div className="grid w-[310px] gap-(--spacing-md)">{Story()}</div>],
  render: (args) => (
    <>
      <TextField {...args} />
      <TextField {...args} defaultValue="Untitled project" />
      <TextField {...args} disabled />
    </>
  ),
};

export const Invalid: Story = {
  args: {
    defaultValue: "Untitled project",
    error: "Project name is already in use.",
  },
};

export const Required: Story = {
  args: { helperText: undefined, required: true },
};

export const Interaction: Story = {
  args: { error: undefined, onChange: fn() },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole("textbox", { name: "Project name" });
    await userEvent.click(field);
    await expect(field).toHaveFocus();
    await userEvent.type(field, "DevHub");
    await expect(args.onChange).toHaveBeenCalled();
    await expect(field).toHaveAttribute("aria-describedby");
  },
};
