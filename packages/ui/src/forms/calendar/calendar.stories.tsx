import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ScheduleVariants, WeeklyCalendarExample } from "./Calendar.examples";
import { Calendar } from "./index";

const meta = {
  args: { defaultMonth: new Date(2026, 11, 1), mode: "single" },
  component: Calendar,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Calendar",
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Keep the current-day highlight outside the reference month.
  args: { selected: new Date(2026, 11, 5), today: new Date(2027, 0, 1) },
};

export const Today: Story = {
  args: { selected: new Date(2026, 11, 5), today: new Date(2026, 11, 12) },
};

export const NoSelection: Story = {};

export const Disabled: Story = {
  args: { disabled: { before: new Date(2026, 11, 10) }, selected: new Date(2026, 11, 12) },
};

function ControlledExample() {
  const [selected, setSelected] = useState<Date | undefined>(new Date(2026, 11, 5));
  return (
    <div className="grid gap-s">
      <Calendar
        defaultMonth={meta.args.defaultMonth}
        labels={{ labelNav: () => "Controlled calendar navigation" }}
        mode="single"
        onSelect={setSelected}
        selected={selected}
      />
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
    await waitFor(() => expect(canvas.queryByText("December 2026")).toBeNull());
  },
};

export const OutsideDays: Story = { args: { showOutsideDays: true } };
export const MonthAndYearDropdowns: Story = {
  args: {
    captionLayout: "dropdown",
    endMonth: new Date(2028, 11, 1),
    startMonth: new Date(2024, 0, 1),
  },
  play: async ({ canvas }) => {
    const controls = canvas.getAllByRole("combobox");
    await expect(controls).toHaveLength(2);
    for (const control of controls) {
      const field = control.getBoundingClientRect();
      const icon = control.parentElement?.querySelector("svg")?.getBoundingClientRect();
      if (!icon) throw new Error("Missing calendar dropdown indicator");
      await expect(
        Math.abs(icon.top + icon.height / 2 - field.top - field.height / 2),
      ).toBeLessThan(2);
      await expect(icon.right).toBeLessThanOrEqual(field.right);
    }
  },
};

export const CompactWeek: Story = {
  globals: { brand: "platform", mode: "dark" },
  parameters: { layout: "fullscreen", pageCanvas: true },
  render: () => <WeeklyCalendarExample />,
};

export const CompactWeekInteraction: Story = {
  ...CompactWeek,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("7–13 December")).toBeVisible();
    await expect(canvas.getByText("4 items")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open Design review" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Design review");
    const task = canvas.getByRole("checkbox", { name: "Complete Prepare release" });
    await userEvent.click(task);
    await expect(task).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: /Thursday, 10 December/ }));
    await expect(canvas.getByText("0 items")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "New event" }));
    await expect(canvas.getByText("1 item")).toBeVisible();
    await userEvent.click(canvas.getByRole("radio", { name: "Month" }));
    await expect(canvas.getByText("December 2026")).toBeVisible();
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const month = meta.args.defaultMonth;
    const selected = new Date(2026, 11, 5);
    return (
      <div className="grid min-w-0 grid-cols-1 gap-lg">
        <VariantGallery
          variants={[
            [
              "Selected day",
              <Calendar
                defaultMonth={month}
                key="Selected day"
                labels={{ labelNav: () => "Selected day navigation" }}
                mode="single"
                selected={selected}
              />,
            ],
            [
              "No selection",
              <Calendar
                defaultMonth={month}
                key="No selection"
                labels={{ labelNav: () => "No selection navigation" }}
                mode="single"
              />,
            ],
            [
              "Disabled days",
              <Calendar
                defaultMonth={month}
                disabled={{ before: new Date(2026, 11, 10) }}
                key="Disabled days"
                labels={{ labelNav: () => "Disabled days navigation" }}
                mode="single"
                selected={new Date(2026, 11, 12)}
              />,
            ],
            [
              "Outside days",
              <Calendar
                defaultMonth={month}
                key="Outside days"
                labels={{ labelNav: () => "Outside days navigation" }}
                mode="single"
                showOutsideDays
              />,
            ],
            [
              "Month and year dropdowns",
              <Calendar
                captionLayout="dropdown"
                defaultMonth={month}
                endMonth={new Date(2028, 11, 1)}
                key="Month and year dropdowns"
                labels={{ labelNav: () => "Month and year dropdowns navigation" }}
                mode="single"
                startMonth={new Date(2024, 0, 1)}
              />,
            ],
            ["Controlled selection", <ControlledExample key="Controlled selection" />],
            [
              "Multiple dates",
              <Calendar
                defaultMonth={month}
                key="Multiple dates"
                labels={{ labelNav: () => "Multiple dates navigation" }}
                mode="multiple"
                selected={[selected, new Date(2026, 11, 9)]}
              />,
            ],
            [
              "Date range",
              <Calendar
                defaultMonth={month}
                key="Date range"
                labels={{ labelNav: () => "Date range navigation" }}
                mode="range"
                selected={{ from: selected, to: new Date(2026, 11, 9) }}
              />,
            ],
          ]}
        />
        <ScheduleVariants />
      </div>
    );
  },
};
