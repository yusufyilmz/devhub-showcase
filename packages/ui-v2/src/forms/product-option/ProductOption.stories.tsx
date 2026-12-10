import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { ProductOption } from "./index";

const meta = {
  args: { label: "Tomato", name: "colour", value: "tomato" },
  component: ProductOption,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Product Option",
} satisfies Meta<typeof ProductOption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { defaultChecked: true } };

export const Unavailable: Story = { args: { disabled: true, label: "Lemon", value: "lemon" } };

export const Swatch: Story = { args: { swatch: "#ea6852" } };

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByRole("radio", { name: "Tomato" });
    await userEvent.click(radio);
    await expect(radio).toBeChecked();
  },
};
