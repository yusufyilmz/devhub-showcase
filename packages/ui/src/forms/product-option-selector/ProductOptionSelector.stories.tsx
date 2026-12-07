import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProductOptionSelector } from "./ProductOptionSelector";

const meta = {
  args: {
    defaultValue: "tomato",
    description: "Choose a variant",
    label: "Colour",
    options: [
      { label: "Tomato", swatch: "tomato", value: "tomato" },
      { label: "Pea", swatch: "mediumseagreen", value: "pea" },
      { disabled: true, label: "Lemon", swatch: "gold", value: "lemon" },
    ],
  },
  component: ProductOptionSelector,
  tags: ["autodocs"],
  title: "UI/Forms/Product Option Selector",
} satisfies Meta<typeof ProductOptionSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pills: Story = {};
export const Swatches: Story = { args: { variant: "swatches" } };
export const Narrow: Story = {
  args: { variant: "swatches" },
  decorators: [
    (Story) => (
      <div className="max-w-72">
        <Story />
      </div>
    ),
  ],
};
