import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProductOption } from "./ProductOption";

const meta = {
  args: { label: "Tomato", name: "colour", value: "tomato" },
  component: ProductOption,
  tags: ["autodocs"],
  title: "UI Old/Forms/Product Option Selector/Product Option",
} satisfies Meta<typeof ProductOption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {};
export const SelectedSwatch: Story = { args: { defaultChecked: true, swatch: "tomato" } };
export const Unavailable: Story = { args: { disabled: true } };

export const ApprovedStates: Story = {
  render: () => (
    <div className="grid justify-items-start gap-sm">
      <ProductOption label="Tomato" name="pills" value="tomato" />
      <ProductOption defaultChecked label="Pea" name="pills" value="pea" />
      <ProductOption disabled label="Lemon" name="pills" value="lemon" />
      <ProductOption label="Tomato" name="swatches" swatch="tomato" value="tomato" />
      <ProductOption
        defaultChecked
        label="Pea"
        name="swatches"
        swatch="mediumseagreen"
        value="pea"
      />
      <ProductOption disabled label="Lemon" name="swatches" swatch="gold" value="lemon" />
    </div>
  ),
};
