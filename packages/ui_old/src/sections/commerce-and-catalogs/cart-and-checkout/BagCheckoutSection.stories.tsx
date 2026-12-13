import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Input } from "../../../forms/input";
import { Label } from "../../../forms/label";
import { catalogArtwork } from "../artwork/catalog-artwork";
import { type BagCheckoutItem, BagCheckoutSection } from "./BagCheckoutSection";

const item: BagCheckoutItem = {
  decrementLabel: "Decrease cup quantity",
  description: "Tomato",
  id: "cup",
  image: { alt: "", src: catalogArtwork.cup },
  incrementLabel: "Increase cup quantity",
  maxQuantity: 3,
  price: "€18.00",
  quantity: 1,
  title: "Wobble cup",
};

const meta = {
  component: BagCheckoutSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-commerce-catalogs-cart-checkout",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Commerce And Catalogs/Cart And Checkout/Bag Checkout Section",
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
    total: { amount: "€18.00", label: "Subtotal" },
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: item.decrementLabel })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: item.incrementLabel }));
    await expect(onQuantityChange).toHaveBeenCalledWith("cup", 2);
  },
};

export const BasketAndPayment: Story = {
  args: {
    layout: "basket-payment",
    payLabel: "Pay €18.00",
    paymentFields: (
      <div className="grid gap-sm">
        <Label className="grid gap-1.5" unstyled>
          Email
          <Input disabled placeholder="you@example.com" type="email" />
        </Label>
        <Label className="grid gap-1.5" unstyled>
          Card number
          <Input disabled placeholder="1234  1234  1234  1234" />
        </Label>
        <div className="grid grid-cols-2 gap-sm">
          <Label className="grid gap-1.5" unstyled>
            Expiry
            <Input disabled placeholder="MM / YY" />
          </Label>
          <Label className="grid gap-1.5" unstyled>
            CVC
            <Input disabled placeholder="123" />
          </Label>
        </div>
        <Label className="grid gap-1.5" unstyled>
          Name on card
          <Input disabled placeholder="Name on card" />
        </Label>
      </div>
    ),
    paymentNote: "Demo checkout. No payment is taken.",
    paymentTitle: "Payment",
    summary: {
      amounts: [
        { amount: "€18.00", id: "subtotal", label: "Subtotal" },
        { amount: "Included", id: "tax", label: "Tax" },
      ],
      discount: { applyLabel: "Apply", label: "Discount code", placeholder: "Discount code" },
      items: [item],
      title: "Your bag",
      total: { amount: "€18.00", label: "Total" },
    },
    title: "Checkout",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Pay €18.00" })).toBeDisabled();
    await expect(canvas.getByRole("region", { name: "Your bag" })).toBeVisible();
  },
};

export const InlinePreview: Story = {
  args: {
    checkoutLabel: "Checkout unavailable",
    items: [{ ...item, description: undefined, price: "€18", title: "Wobble cup · Tomato" }],
    layout: "inline-bag",
    showQuantity: false,
    title: "In your bag (1)",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Checkout unavailable" })).toBeDisabled();
    await expect(canvas.queryByRole("button", { name: item.incrementLabel })).toBeNull();
  },
};
