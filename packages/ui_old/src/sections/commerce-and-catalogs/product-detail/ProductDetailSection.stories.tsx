import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { catalogArtwork } from "../artwork/catalog-artwork";
import { BagCheckoutSection } from "../cart-and-checkout/BagCheckoutSection";
import { ProductDetailSection } from "./ProductDetailSection";

const meta = {
  args: {
    addLabel: "Add to bag",
    description: "Stoneware with a deliberate lean. Holds 300 ml and one very good morning.",
    eyebrow: "Table",
    facts: [
      { id: "care", label: "Care", value: "Dishwasher safe" },
      { id: "size", label: "Size", value: "9 cm tall" },
      { id: "shipping", label: "Sends in", value: "3 to 5 days" },
    ],
    galleryLabel: "Product gallery",
    images: [
      { alt: "Wobble cup", id: "cup", label: "Show the cup", src: catalogArtwork.cup },
      {
        alt: "Wave vase",
        id: "vase",
        label: "Show the vase",
        src: catalogArtwork.vase,
      },
      { alt: "Sunny lamp", id: "lamp", label: "Show the lamp", src: catalogArtwork.lamp },
    ],
    note: "Sample bag. No order is placed and no payment is taken.",
    onAdd: fn(),
    optionLabel: "Colour",
    options: [
      { id: "tomato", label: "Tomato" },
      { id: "pea", label: "Pea" },
      { id: "lemon", label: "Lemon" },
    ],
    price: "€18",
    title: "Wobble cup",
  },
  component: ProductDetailSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-commerce-catalogs-product-detail",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Commerce And Catalogs/Product Detail/Product Detail Section",
} satisfies Meta<typeof ProductDetailSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GalleryAndPurchase: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Show the cup" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Show the vase" }));
    await expect(canvas.getByRole("img", { name: "Wave vase" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Pea" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add to bag" }));
    await expect(args.onAdd).toHaveBeenCalledWith("pea");
    await userEvent.click(canvas.getByRole("button", { name: "Show the cup" }));
    await userEvent.click(canvas.getByRole("button", { name: "Tomato" }));
  },
};

export const Unavailable: Story = {
  args: { options: [{ disabled: true, id: "tomato", label: "Tomato" }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Add to bag" })).toBeDisabled();
  },
};

export const BagAfterAdding: Story = {
  args: {
    bag: (
      <BagCheckoutSection
        checkoutLabel="Go to your checkout ↗"
        items={[
          {
            decrementLabel: "",
            id: "cup",
            image: { alt: "", src: catalogArtwork.cup },
            incrementLabel: "",
            price: "€18",
            quantity: 1,
            title: "Wobble cup · Tomato",
          },
        ]}
        layout="inline-bag"
        onCheckout={fn()}
        showQuantity={false}
        title="In your bag (1)"
      />
    ),
  },
};
