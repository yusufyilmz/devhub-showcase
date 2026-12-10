import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Textarea } from "./index";

const meta = {
  args: { "aria-label": "Description", placeholder: "Add a short description" },
  component: Textarea,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Forms/Textarea",
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Textarea {...args} />
      <Textarea {...args} defaultValue="Add a short description" />
      <Textarea {...args} aria-invalid defaultValue="Too short" />
      <Textarea {...args} disabled />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Textarea {...args} />
      <Textarea {...args} size="portfolio" />
    </div>
  ),
};

export const Interaction: Story = {
  args: { onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole("textbox", { name: "Description" });
    await userEvent.click(field);
    await expect(field).toHaveFocus();
    await userEvent.type(field, "Short summary");
    await expect(args.onChange).toHaveBeenCalled();
  },
};
