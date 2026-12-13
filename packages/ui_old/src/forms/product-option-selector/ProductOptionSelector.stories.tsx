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
  title: "UI Old/Forms/Product Option Selector",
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

export const ApprovedWidths: Story = {
  args: {
    description: "Kullanılabilir renklerden birini seçin.",
    label: "Ürün rengi",
    options: [
      { label: "Güneşte kurutulmuş domates", swatch: "tomato", value: "tomato" },
      { label: "Pea", swatch: "mediumseagreen", value: "pea" },
      { disabled: true, label: "Lemon", swatch: "gold", value: "lemon" },
    ],
  },
  render: (args) => (
    <div className="grid gap-md" lang="tr">
      {[308, 440].flatMap((width) =>
        (["pills", "swatches"] as const).map((variant) => (
          <div className="w-full" key={`${width}-${variant}`} style={{ maxWidth: width }}>
            <ProductOptionSelector {...args} name={`${width}-${variant}`} variant={variant} />
          </div>
        )),
      )}
    </div>
  ),
};
