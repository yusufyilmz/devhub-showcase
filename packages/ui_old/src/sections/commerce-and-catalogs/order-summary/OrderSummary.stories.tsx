import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { catalogArtwork } from "../artwork/catalog-artwork";
import { OrderSummary, type OrderSummaryProps } from "./OrderSummary";

const summary = {
  amounts: [
    { amount: "€18.00", id: "subtotal", label: "Subtotal" },
    { amount: "Included", id: "tax", label: "Tax" },
  ],
  discount: { applyLabel: "Apply", label: "Discount code", placeholder: "Discount code" },
  items: [
    {
      description: "Tomato · Qty 1",
      id: "cup",
      image: { alt: "", src: catalogArtwork.cup },
      price: "€18.00",
      title: "Wobble cup",
    },
  ],
  title: "Your bag",
  total: { amount: "€18.00", label: "Total" },
} satisfies OrderSummaryProps;

const meta = {
  args: summary,
  component: OrderSummary,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-commerce-catalogs-order-summary",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Commerce And Catalogs/Order Summary",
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
