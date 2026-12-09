import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Input } from "../../forms/input";
import { type BagCheckoutItem, BagCheckoutSection } from "./BagCheckoutSection";

const item: BagCheckoutItem = {
  decrementLabel: "Decrease vase quantity",
  description: "Tomato",
  id: "vase",
  image: { alt: "", src: "/examples/shop-vase.svg" },
  incrementLabel: "Increase vase quantity",
  maxQuantity: 3,
  price: "€48.00",
  quantity: 1,
  title: "Studio ceramic vase",
};

const meta = {
  component: BagCheckoutSection,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Sections/Bag and Checkout",
} satisfies Meta<typeof BagCheckoutSection>;

export default meta;
type Story = StoryObj<typeof meta>;

const onQuantityChange = fn();

export const InlineBag: Story = {
  args: {
    checkoutLabel: "Checkout",
    items: [item],
    layout: "inline-bag",
    onCheckout: fn(),
    onQuantityChange,
    title: "Your bag",
    total: { amount: "€48.00", label: "Subtotal" },
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: item.decrementLabel })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: item.incrementLabel }));
    await expect(onQuantityChange).toHaveBeenCalledWith("vase", 2);
  },
};

export const BasketAndPayment: Story = {
  args: {
    layout: "basket-payment",
    payLabel: "Pay €55.20",
    paymentFields: (
      <div className="grid gap-sm">
        <label className="grid gap-1.5">
          Email
          <Input disabled type="email" />
        </label>
        <label className="grid gap-1.5">
          Card number
          <Input disabled />
        </label>
        <div className="grid grid-cols-2 gap-sm">
          <label className="grid gap-1.5">
            Expiration
            <Input disabled />
          </label>
          <label className="grid gap-1.5">
            Security code
            <Input disabled />
          </label>
        </div>
      </div>
    ),
    paymentTitle: "Payment",
    summary: {
      amounts: [
        { amount: "€48.00", id: "subtotal", label: "Subtotal" },
        { amount: "€7.20", id: "tax", label: "Tax" },
      ],
      discount: { applyLabel: "Apply", label: "Discount code" },
      items: [item],
      title: "Order summary",
      total: { amount: "€55.20", label: "Total" },
    },
    title: "Checkout",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Pay €55.20" })).toBeDisabled();
    await expect(canvas.getByRole("region", { name: "Order summary" })).toBeVisible();
  },
};
