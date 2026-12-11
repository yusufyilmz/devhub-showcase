import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { themeOptions } from "@shared/config/theme";
import { portfolioAccents } from "@shared/types";

import { appearanceLabel } from "../../effects/appearance-options/styles";
import { PalettePicker } from "./PalettePicker";

const paletteOptions = (values: readonly string[]) =>
  values.map((value) => ({
    color:
      value === "white"
        ? "var(--clr-white)"
        : `var(--palette-${value}-primary, var(--clr-${value}-600, var(--primary)))`,
    label: appearanceLabel(value),
    value,
  }));
const brand = paletteOptions(themeOptions.brand);
const companion = paletteOptions(themeOptions.companion);
const accents = Object.entries(portfolioAccents).map(([value, color]) => ({
  color: `rgb(${color.light})`,
  label: appearanceLabel(value),
  value,
}));

const meta = {
  args: { label: "Brand palette", onChange: fn(), options: brand, value: "sand" },
  component: PalettePicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-6430",
    },
  },
  render: function Editable(args) {
    const [value, setValue] = useState(args.value);
    return (
      <PalettePicker
        {...args}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
        value={value}
      />
    );
  },
  title: "UI V2/Editors/Palette Picker",
} satisfies Meta<typeof PalettePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Violet"));
    await expect(canvas.getByRole("radio", { name: "Violet" })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith("violet");
  },
};
export const Companion: Story = {
  args: { label: "Companion color", options: companion, value: "violet" },
};
/** Round swatches with a check, for compact pickers. */
export const Swatches: Story = {
  args: { variant: "swatch" },
};
export const Accent: Story = {
  args: { label: "Accent preference", options: accents, value: "cyan", variant: "chip" },
};
export const PortfolioDemo: Story = {
  args: { label: "Portfolio preview accent", options: accents, value: "cyan", variant: "chip" },
};
