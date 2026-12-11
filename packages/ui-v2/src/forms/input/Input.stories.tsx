import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Input } from "./index";

const meta = {
  args: { "aria-label": "Project name", placeholder: "Project name" },
  component: Input,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Input",
} satisfies Meta<typeof Input>;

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
      <Input {...args} />
      <Input {...args} defaultValue="Project name" />
      <Input {...args} aria-invalid defaultValue="Untitled project" />
      <Input {...args} disabled />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Input {...args} />
      <Input {...args} density="comfortable" />
      <Input {...args} size="portfolio" />
    </div>
  ),
};

export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "Untitled project" },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: { disabled: true },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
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
    const field = canvas.getByRole("textbox", { name: "Project name" });
    await userEvent.click(field);
    await expect(field).toHaveFocus();
    await userEvent.type(field, "DevHub");
    await expect(field).toHaveValue("DevHub");
    await expect(args.onChange).toHaveBeenCalled();
  },
};
