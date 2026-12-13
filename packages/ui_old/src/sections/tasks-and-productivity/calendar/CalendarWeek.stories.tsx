import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { CalendarWeek, type CalendarWeekProps } from "./CalendarWeek";

const days = [
  { id: "mon", label: "Mon 1", summary: "Staff rota" },
  { id: "tue", label: "Tue 2", muted: true, summary: "No events" },
  { id: "wed", label: "Wed 3", summary: "Supplier call" },
  { id: "thu", label: "Thu 4", muted: true, summary: "No events" },
  { id: "fri", label: "Fri 5", summary: "Tasting" },
  { id: "sat", label: "Sat 6", muted: true, summary: "No events" },
  { id: "sun", label: "Sun 7", muted: true, summary: "No events" },
];

const meta = {
  args: { days, label: "Week of June 1" },
  component: CalendarWeek,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-tasks-and-productivity-calendar-week",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7080",
    },
  },
  title: "UI Old/Sections/Tasks And Productivity/Calendar/Calendar Week",
} satisfies Meta<typeof CalendarWeek>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Week: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(7);
    await expect(canvas.getByText("Supplier call")).toBeVisible();
  },
};

function SelectableWeek(args: CalendarWeekProps) {
  const [selected, setSelected] = useState(args.days[0]?.id);
  return (
    <CalendarWeek
      {...args}
      onSelectDay={(day) => {
        setSelected(day.id);
        args.onSelectDay?.(day);
      }}
      selectedDayId={selected}
    />
  );
}

export const Selectable: Story = {
  args: { onSelectDay: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const day = canvas.getByRole("button", { name: "Fri 5 Tasting" });
    await userEvent.click(day);
    await expect(day).toHaveAttribute("aria-pressed", "true");
    await expect(args.onSelectDay).toHaveBeenCalledWith(days[4]);
  },
  render: (args) => <SelectableWeek {...args} />,
};
