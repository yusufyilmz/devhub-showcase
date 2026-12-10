import type { Meta, StoryObj } from "@storybook/react-vite";

import { Code } from "./Code";

const meta = {
  args: { children: "pnpm check" },
  argTypes: {
    size: { control: "select", options: ["default", "sm", "lg"] },
    type: {
      control: "select",
      options: ["default", "primary", "secondary", "destructive", "success", "warning", "info"],
    },
  },
  component: Code,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Displays/Code",
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Types: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-(--spacing-sm)">
      {(
        ["default", "primary", "secondary", "destructive", "success", "warning", "info"] as const
      ).map((type) => (
        <Code key={type} type={type}>
          pnpm check
        </Code>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-(--spacing-sm)">
      <Code size="sm">pnpm check</Code>
      <Code>pnpm check</Code>
      <Code size="lg">pnpm check</Code>
    </div>
  ),
};
