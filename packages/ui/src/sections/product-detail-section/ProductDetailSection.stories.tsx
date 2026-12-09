import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ProductDetailSection } from "./ProductDetailSection";

const meta = {
  args: {
    addLabel: "Add to bag",
    description: "Small objects made to bring a brighter note to everyday spaces.",
    galleryLabel: "Product gallery",
    images: [
      { alt: "Ceramic vase", id: "vase", label: "Show the vase", src: "/examples/shop-vase.svg" },
      {
        alt: "Matching mug",
        id: "mug",
        label: "Show the matching mug",
        src: "/examples/shop-mug.svg",
      },
    ],
    onAdd: fn(),
    optionLabel: "Color",
    options: [
      { id: "tomato", label: "Tomato" },
      { id: "olive", label: "Olive" },
      { id: "cream", label: "Cream" },
    ],
    price: "€48.00",
    title: "Studio ceramic vase",
  },
  component: ProductDetailSection,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Sections/Product Detail",
} satisfies Meta<typeof ProductDetailSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GalleryAndPurchase: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Show the vase" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Show the matching mug" }));
    await expect(canvas.getByRole("img", { name: "Matching mug" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Olive" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add to bag" }));
    await expect(args.onAdd).toHaveBeenCalledWith("olive");
    await userEvent.click(canvas.getByRole("button", { name: "Show the vase" }));
    await userEvent.click(canvas.getByRole("button", { name: "Tomato" }));
  },
};

export const Unavailable: Story = {
  args: { options: [{ disabled: true, id: "tomato", label: "Tomato" }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Add to bag" })).toBeDisabled();
  },
};
