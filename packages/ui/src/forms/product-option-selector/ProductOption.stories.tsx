import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProductOption } from "./ProductOption";

const meta = {
  args: { label: "Tomato", name: "colour", value: "tomato" },
  component: ProductOption,
  tags: ["autodocs"],
  title: "UI/Forms/Product Option Selector/Product Option",
} satisfies Meta<typeof ProductOption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {};
export const SelectedSwatch: Story = { args: { defaultChecked: true, swatch: "tomato" } };
export const Unavailable: Story = { args: { disabled: true } };
