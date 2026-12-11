import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Calendar } from "./index";

const meta = {
  args: { defaultMonth: new Date(2026, 11, 1), mode: "single" },
  component: Calendar,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Calendar",
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { selected: new Date(2026, 11, 5) } };

export const NoSelection: Story = {};

export const Disabled: Story = {
  args: { disabled: { before: new Date(2026, 11, 10) }, selected: new Date(2026, 11, 12) },
};

function ControlledExample() {
  const [selected, setSelected] = useState<Date | undefined>(new Date(2026, 11, 5));
  return (
    <div className="grid gap-(--spacing-s)">
      <Calendar mode="single" onSelect={setSelected} selected={selected} />
      <p className="text-sm text-muted-foreground">
        Selected: {selected ? selected.toLocaleDateString() : "none"}
      </p>
    </div>
  );
}

export const Controlled: Story = { render: () => <ControlledExample /> };

export const Interaction: Story = {
  args: { selected: new Date(2026, 11, 5) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole("button", { name: /next month/i });
    await userEvent.click(next);
    await expect(canvas.getByText("January 2027")).toBeInTheDocument();
  },
};

export const OutsideDays: Story = { args: { showOutsideDays: true } };
export const MonthAndYearDropdowns: Story = { args: { captionLayout: "dropdown" } };
