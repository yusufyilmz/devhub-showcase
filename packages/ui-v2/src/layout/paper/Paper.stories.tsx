import type { Meta, StoryObj } from "@storybook/react-vite";

import { Paper } from "./Paper";

const meta = {
  args: {
    children: "Manage your pages and preferences.",
    showTitle: true,
    title: "Workspace settings",
  },
  component: Paper,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Paper",
} satisfies Meta<typeof Paper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-72">
      <Paper {...args} />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-lg">
      <Paper {...args} borderRadius="lg" title="Radius large" />
      <Paper {...args} borderRadius="xl" title="Radius extra large" />
    </div>
  ),
};

export const WithoutTitle: Story = {
  args: { children: "Free-form content without a heading.", title: undefined },
  render: (args) => (
    <div className="w-72">
      <Paper {...args} />
    </div>
  ),
};

export const Highlighted: Story = {
  args: {
    children: (
      <a className="underline" href="#settings">
        Open settings
      </a>
    ),
    highlight: true,
  },
};
