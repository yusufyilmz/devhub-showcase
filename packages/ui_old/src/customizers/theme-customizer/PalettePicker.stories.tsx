import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { portfolioAccents } from "@shared/types";

import { Card, CardContent } from "../../cards";
import { PalettePicker } from "./PalettePicker";

const options = [
  { color: "var(--clr-copper-14)", label: "Warm", value: "warm" },
  { color: "var(--clr-emerald-600)", label: "Fresh", value: "fresh" },
  { color: `rgb(${portfolioAccents.cyan.light})`, label: "Calm", value: "calm" },
  { color: "var(--clr-violet-600)", label: "Violet", value: "violet" },
  { color: "var(--clr-gray-100)", label: "Mono", value: "mono" },
];

const meta = {
  args: { label: "Look", onChange: fn(), options, value: "warm" },
  component: PalettePicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-22668",
    },
  },
  render: function Editable(args) {
    const [value, setValue] = useState(args.value);
    return (
      <Card className="w-full max-w-sm">
        <CardContent>
          <PalettePicker
            {...args}
            onChange={(next) => {
              setValue(next);
              args.onChange(next);
            }}
            value={value}
          />
        </CardContent>
      </Card>
    );
  },
  tags: ["autodocs"],
  title: "UI Old/Customizers/Theme Customizer/Palette Picker",
} satisfies Meta<typeof PalettePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Look: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Fresh"));
    await expect(canvas.getByRole("radio", { name: "Fresh" })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith("fresh");
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "Calm" })).toBeChecked();
  },
};

export const Chips: Story = { args: { variant: "chip" } };
