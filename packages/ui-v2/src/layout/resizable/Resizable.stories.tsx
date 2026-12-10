import type { Meta, StoryObj } from "@storybook/react-vite";

import { Resizable } from "./Resizable";

const panel = (label: string) => <p className="p-4 text-sm font-medium">{label}</p>;

const meta = {
  args: {
    className: "h-64 w-full max-w-2xl rounded-lg border border-border bg-card",
    first: panel("Navigation"),
    handleLabel: "Resize navigation",
    second: panel("Preview"),
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    split: { control: "inline-radio", options: ["default", "resized"] },
    withHandle: { control: "boolean" },
  },
  component: Resizable,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Layout/Resizable",
} satisfies Meta<typeof Resizable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = {
  args: {
    className: "h-80 w-full max-w-md rounded-lg border border-border bg-card",
    first: panel("Navigation"),
    orientation: "vertical",
    second: panel("Preview"),
  },
};

export const Resized: Story = { args: { split: "resized" } };

export const WithoutHandle: Story = { args: { withHandle: false } };

export const Disabled: Story = { args: { disabled: true } };
