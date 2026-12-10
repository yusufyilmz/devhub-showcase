import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Label } from "./index";

const meta = {
  args: { children: "Project name" },
  component: Label,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Forms/Label",
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { htmlFor: "project-name" },
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-xs)">
      <Label {...args} />
      <input
        className="h-9 rounded-md border border-muted-foreground bg-transparent px-3"
        id="project-name"
      />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-(--spacing-s)">
      <Label {...args}>Optional</Label>
      <Label {...args} required>
        Required
      </Label>
    </div>
  ),
};

export const Required: Story = {
  args: { required: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Project name")).toBeInTheDocument();
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="group grid gap-(--spacing-xs)" data-disabled="true">
      <Label {...args} />
    </div>
  ),
};
