import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { ProductOptionSelector } from "./index";

const colours = [
  { label: "Tomato", swatch: "#ea6852", value: "tomato" },
  { label: "Pea", swatch: "#6cad82", value: "pea" },
  { label: "Lemon", swatch: "#e8c654", value: "lemon" },
];

const meta = {
  args: {
    defaultValue: "tomato",
    description: "Choose a variant",
    label: "Colour",
    options: colours,
  },
  component: ProductOptionSelector,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Product Option Selector",
} satisfies Meta<typeof ProductOptionSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pills: Story = {};

export const Swatches: Story = { args: { variant: "swatches" } };

export const UnavailableOption: Story = {
  args: {
    options: [
      ...colours.slice(0, 2),
      { disabled: true, label: "Lemon", swatch: "#e8c654", value: "lemon" },
    ],
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Pea" }));
    await expect(canvas.getByRole("radio", { name: "Pea" })).toBeChecked();
  },
};
