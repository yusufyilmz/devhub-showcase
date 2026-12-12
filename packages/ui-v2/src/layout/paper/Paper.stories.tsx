import type { Meta, StoryObj } from "@storybook/react-vite";

import { Paper } from "./Paper";

const meta = {
  args: {
    children: <p className="text-sm text-muted-foreground">Review your recent projects.</p>,
    showTitle: true,
    title: "Workspace overview",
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
    <div className="w-full max-w-[560px]">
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

export const StaticSurface: Story = {
  args: { showAccent: false },
  render: (args) => (
    <div className="w-full max-w-[560px]">
      <Paper {...args} />
    </div>
  ),
};

export const Glass: Story = {
  args: { glass: true, showAccent: false },
  render: (args) => (
    <div className="grid w-full max-w-[560px] place-items-center bg-linear-to-br from-primary/25 to-accent/25 p-xl">
      <Paper {...args} className="w-full" />
    </div>
  ),
};

export const EnhancedSurface: Story = {
  args: { enhancedSurface: true },
  render: (args) => (
    <div className="w-full max-w-[560px]">
      <Paper {...args} />
    </div>
  ),
};

export const Narrow: Story = {
  render: (args) => (
    <div className="w-[320px] max-w-full">
      <Paper {...args} />
    </div>
  ),
};

export const WithoutTitle: Story = {
  args: { children: "Free-form content without a heading.", title: undefined },
  render: (args) => (
    <div className="w-full max-w-[560px]">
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
