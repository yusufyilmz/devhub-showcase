import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Chip } from "./Chip";

const chipVariants = ["neutral", "brand", "danger", "info", "success", "warning"] as const;

const chipSizes = ["s", "m", "l"] as const;

const meta = {
  args: { label: "Design", onClick: () => undefined, selected: true },
  argTypes: {
    focused: { control: "boolean" },
    selected: { control: "boolean" },
    variant: {
      control: "select",
      options: chipVariants,
    },
  },
  component: Chip,
  id: "ui-feedback-chip",
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Chip",
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap gap-s">
      <Chip label="Design" onClick={() => undefined} selected />
      <Chip label="Code" onClick={() => undefined} selected={false} />
      <Chip focused label="Focused" onClick={() => undefined} />
    </div>
  ),
};

export const Shiny: Story = {
  args: { label: "Featured", shiny: true, variant: "brand" },
};

function ChipSelection({
  focused = false,
  initialSelected = false,
  label = "Design",
}: {
  focused?: boolean;
  initialSelected?: boolean;
  label?: string;
}) {
  const [selected, setSelected] = useState(initialSelected);
  return (
    <Chip
      focused={focused}
      label={label}
      onClick={() => setSelected(!selected)}
      selected={selected}
    />
  );
}

export const Selection: Story = {
  play: async ({ canvas, userEvent }) => {
    const chip = canvas.getByRole("button", { name: "Design" });
    await userEvent.tab();
    await expect(chip).toHaveFocus();
    await expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(chip).toHaveAttribute("aria-pressed", "false");
  },
  render: () => <ChipSelection />,
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-sm">
      {chipSizes.map((size) => (
        <Chip {...args} key={size} size={size} />
      ))}
    </div>
  ),
};

export const Types: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-sm">
      {chipVariants.map((variant) => (
        <Chip {...args} key={variant} variant={variant} />
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...chipVariants.map(
          (variant) =>
            [
              `Variant · ${variant}`,
              <Chip key={`Variant · ${variant}`} label="Design" variant={variant} />,
            ] as const,
        ),
        ...chipSizes.map(
          (size) =>
            [`Size · ${size}`, <Chip key={`Size · ${size}`} label="Design" size={size} />] as const,
        ),
        ["Selected", <ChipSelection initialSelected key="Selected" label="Research" />],
        ["Unselected", <ChipSelection key="Unselected" label="Design" />],
        ["Focused", <ChipSelection focused key="Focused" label="Code" />],
        ["Shiny", <Chip key="Shiny" label="Featured" shiny variant="brand" />],
      ]}
    />
  ),
};
