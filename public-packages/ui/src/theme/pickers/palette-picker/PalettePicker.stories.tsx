import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { themePalette } from "../../appearance/appearance-options/PreferenceField";
import { appearanceLabel, appearanceOptions } from "../../variables";
import { portfolioAccentIds } from "../../variables/portfolio-themes";
import { PalettePicker } from "./PalettePicker";
import { paletteOptions } from "./palette-options";

const brand = paletteOptions(appearanceOptions.brand);
const companion = paletteOptions(appearanceOptions.companion);
const accents = portfolioAccentIds.map((value) => ({
  attributes: { "data-preview-accent": value },
  color: "rgb(var(--portfolio-accent-light))",
  label: appearanceLabel(value),
  value,
}));

const meta = {
  args: { label: "Brand palette", onChange: fn(), options: brand, value: "sand" },
  component: PalettePicker,
  id: "ui-editors-palette-picker",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-6430",
    },
  },
  render: function Editable(args, { globals }) {
    const [value, setValue] = useState(args.value);
    return (
      <PalettePicker
        {...args}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
        options={
          args.variant === "theme"
            ? themePalette(globals.mode === "dark" ? "dark" : "light")
            : args.options
        }
        value={value}
      />
    );
  },
  title: "UI/Theme/Appearance/Pickers/Palette Picker",
} satisfies Meta<typeof PalettePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InterfaceTheme: Story = {
  args: {
    className: "max-w-[32rem]",
    label: "Interface theme",
    options: themePalette("light"),
    value: "",
    variant: "theme",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Interface theme: Studio" }));
    await expect(args.onChange).toHaveBeenCalledWith("studio");
    await userEvent.click(canvas.getByRole("button", { name: "Interface theme: Page default" }));
    await expect(args.onChange).toHaveBeenLastCalledWith("");
  },
};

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
export const PortfolioPreview: Story = {
  args: { label: "Portfolio preview accent", options: accents, value: "cyan", variant: "chip" },
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        Accent,
        Brand,
        Companion,
        default: meta,
        InterfaceTheme,
        PortfolioPreview,
        Swatches,
      }}
    />
  ),
};
