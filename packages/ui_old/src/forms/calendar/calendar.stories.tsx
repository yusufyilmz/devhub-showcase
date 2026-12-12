import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Calendar } from "./calendar";

function DecemberCalendar() {
  const [selected, setSelected] = useState<Date | undefined>(new Date(2026, 11, 5));
  return (
    <Calendar
      className="w-full max-w-[240px] rounded-md border border-border [--cell-size:--spacing(7)]"
      defaultMonth={new Date(2026, 11)}
      disabled={new Date(2026, 11, 10)}
      mode="single"
      onSelect={setSelected}
      selected={selected}
      showOutsideDays={false}
      today={new Date(2026, 11, 6)}
    />
  );
}

const meta = { component: DecemberCalendar, title: "UI Old/Forms/Calendar" } satisfies Meta<
  typeof DecemberCalendar
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedMonth: Story = {
  play: async ({ canvas }) => {
    const current = canvas.getByRole("button", { name: /December 5th/ });
    await expect(current).toHaveAttribute("data-selected-single", "true");
    current.focus();
    await userEvent.keyboard("{ArrowDown}");
    const next = canvas.getByRole("button", { name: /December 12th/ });
    await expect(next).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const selected = await canvas.findByRole("button", { name: /December 12th.*selected/i });
    await expect(selected).toHaveAttribute("data-selected-single", "true");
    await expect(canvas.getByRole("button", { name: /December 10th/ })).toBeDisabled();
  },
};
