import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { OrderSummary, type OrderSummaryProps } from "./OrderSummary";

const summary = {
  amounts: [
    { amount: "€48.00", id: "subtotal", label: "Subtotal" },
    { amount: "€7.20", id: "tax", label: "Tax" },
  ],
  discount: { applyLabel: "Apply", label: "Discount code" },
  items: [
    {
      description: "Tomato · 1 item",
      id: "vase",
      image: { alt: "", src: "/examples/shop-vase.svg" },
      price: "€48.00",
      title: "Studio ceramic vase",
    },
  ],
  title: "Order summary",
  total: { amount: "€55.20", label: "Total" },
} satisfies OrderSummaryProps;

const meta = {
  args: summary,
  component: OrderSummary,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Sections/Order Summary",
} satisfies Meta<typeof OrderSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DesktopPanel: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto mt-lg w-[calc(100%-2.5rem)] max-w-[524px]">
        <Story />
      </div>
    ),
  ],
};

export const PhonePanel: Story = {
  args: { discount: { ...summary.discount, onApply: fn() } },
  decorators: [
    (Story) => (
      <div className="mx-auto mt-lg w-[calc(100%-2.5rem)] max-w-[335px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Discount code" }), " SAMPLE ");
    await userEvent.click(canvas.getByRole("button", { name: "Apply" }));
    await expect(args.discount?.onApply).toHaveBeenCalledWith("SAMPLE");
  },
};
