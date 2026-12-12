import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  title: "UI/Layout/Paper",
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
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Open settings" });
    const paper = link.closest("[data-slot='paper']");
    if (!paper) throw new Error("Missing Paper surface");

    await userEvent.tab();
    await expect(link).toHaveFocus();
    await waitFor(() => expect(getComputedStyle(paper).filter).toContain("drop-shadow"));
    await expect(getComputedStyle(paper).boxShadow).toContain("0px 2px 4px");
  },
};

const shadowCases = [
  { alpha: 0, shadow: "none" },
  { alpha: 0.08, shadow: "soft" },
  { alpha: 0.16, shadow: "medium" },
  { alpha: 0.24, shadow: "strong" },
] as const;

export const ShadowStrength: Story = {
  play: async ({ canvas }) => {
    for (const { alpha, shadow } of shadowCases) {
      const paper = canvas.getByRole("group", { name: `${shadow} shadow` });
      await expect(getComputedStyle(paper).boxShadow).toContain(
        `rgba(0, 0, 0, ${alpha}) 0px 2px 4px`,
      );
    }
    const flat = canvas.getByRole("group", { name: "Without surface shadow" });
    await expect(getComputedStyle(flat).boxShadow).not.toContain("0px 2px 4px");
  },
  render: (args) => (
    <div className="grid max-w-3xl grid-cols-1 gap-lg sm:grid-cols-2">
      {shadowCases.map(({ shadow }) => (
        <Paper
          {...args}
          aria-label={`${shadow} shadow`}
          data-shadow={shadow}
          key={shadow}
          role="group"
          title={`${shadow.charAt(0).toUpperCase()}${shadow.slice(1)} shadow`}
        />
      ))}
      <Paper
        {...args}
        aria-label="Without surface shadow"
        className="shadow-none"
        role="group"
        title="Without surface shadow"
      />
    </div>
  ),
};

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Default", <Paper key="Default" {...args} />],
        ["Large radius", <Paper key="Large radius" {...args} borderRadius="lg" />],
        ["Extra-large radius", <Paper key="Extra-large radius" {...args} borderRadius="xl" />],
        ["Without accent", <Paper key="Without accent" {...args} showAccent={false} />],
        [
          "Glass",
          <div className="rounded-lg bg-linear-to-br from-primary/25 to-accent/25 p-md" key="Glass">
            <Paper {...args} glass showAccent={false} />
          </div>,
        ],
        ["Enhanced surface", <Paper key="Enhanced surface" {...args} enhancedSurface />],
        ["Without title", <Paper key="Without title" {...args} showTitle={false} />],
        ["With highlight", <Paper key="With highlight" {...args} {...Highlighted.args} />],
      ]}
    />
  ),
};
