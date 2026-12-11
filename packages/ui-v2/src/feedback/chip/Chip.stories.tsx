import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Chip } from "./Chip";

const meta = {
  args: { label: "Design", onClick: () => undefined, selected: true },
  argTypes: {
    focused: { control: "boolean" },
    selected: { control: "boolean" },
    variant: {
      control: "select",
      options: ["neutral", "brand", "danger", "info", "success", "warning"],
    },
  },
  component: Chip,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Chip",
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip label="Design" onClick={() => undefined} selected />
      <Chip label="Code" onClick={() => undefined} selected={false} />
      <Chip focused label="Focused" onClick={() => undefined} />
    </div>
  ),
};

export const Shiny: Story = {
  args: { label: "Featured", shiny: true, variant: "brand" },
};

function ChipSelection() {
  const [selected, setSelected] = useState(false);
  return <Chip label="Design" onClick={() => setSelected(!selected)} selected={selected} />;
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
