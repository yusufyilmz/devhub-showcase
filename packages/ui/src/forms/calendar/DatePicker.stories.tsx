import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { DatePicker } from "./index";

const meta = {
  args: { defaultMonth: new Date(2026, 11, 1), mode: "single" },
  component: DatePicker,
  id: "ui-forms-calendar",
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Calendar/Date Picker",
} satisfies Meta<typeof DatePicker>;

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
      <DatePicker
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
              <DatePicker
                defaultMonth={month}
                key="Selected day"
                labels={{ labelNav: () => "Selected day navigation" }}
                mode="single"
                selected={selected}
              />,
            ],
            [
              "No selection",
              <DatePicker
                defaultMonth={month}
                key="No selection"
                labels={{ labelNav: () => "No selection navigation" }}
                mode="single"
              />,
            ],
            [
              "Disabled days",
              <DatePicker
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
              <DatePicker
                defaultMonth={month}
                key="Outside days"
                labels={{ labelNav: () => "Outside days navigation" }}
                mode="single"
                showOutsideDays
              />,
            ],
            [
              "Month and year dropdowns",
              <DatePicker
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
              <DatePicker
                defaultMonth={month}
                key="Multiple dates"
                labels={{ labelNav: () => "Multiple dates navigation" }}
                mode="multiple"
                selected={[selected, new Date(2026, 11, 9)]}
              />,
            ],
            [
              "Date range",
              <DatePicker
                defaultMonth={month}
                key="Date range"
                labels={{ labelNav: () => "Date range navigation" }}
                mode="range"
                selected={{ from: selected, to: new Date(2026, 11, 9) }}
              />,
            ],
          ]}
        />
      </div>
    );
  },
};
