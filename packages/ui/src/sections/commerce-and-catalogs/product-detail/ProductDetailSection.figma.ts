// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1018-5826
// source=packages/ui/src/sections/commerce-and-catalogs/product-detail/ProductDetailSection.tsx
// component=ProductDetailSection

import figma from "figma";

const node = figma.selectedInstance;
function text(name: string) {
  const match = node.findText(name);
  return match.type === "TEXT" ? match.textContent : name;
}
const buttons = node.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / StudioButton",
);
function buttonLabel(index: number) {
  const button = buttons[index];
  return button?.type === "INSTANCE" ? button.getString("Label") : "";
}
const props = {
  addLabel: buttonLabel(3),
  description: text("Stoneware with a deliberate lean. Holds 300 ml and one very good morning."),
  eyebrow: text("Table"),
  facts: [
    ["Care", "Dishwasher safe"],
    ["Size", "9 cm tall"],
    ["Sends in", "3 to 5 days"],
  ].map(([label, value], index) => ({
    id: `fact-${index}`,
    label: text(label),
    value: text(value),
  })),
  galleryLabel: "Product gallery",
  note: text("Sample bag. No order is placed and no payment is taken."),
  optionLabel: text("Colour"),
  options: ["tomato", "pea", "lemon"].map((id, index) => ({ id, label: buttonLabel(index) })),
  price: text("€18"),
  title: text("Wobble cup"),
};
const bagItem = {
  decrementLabel: "",
  id: "cup",
  incrementLabel: "",
  price: text("€18"),
  quantity: 1,
  title: text("Wobble cup · Tomato"),
};
export default {
  example: figma.code`<ProductDetail
  {...${JSON.stringify(props, null, 2)}}
  images={[
    { id: "cup", src: catalogArtwork.cup, alt: "Wobble cup", label: "Show cup" },
    { id: "vase", src: catalogArtwork.vase, alt: "Wave vase", label: "Show vase" },
    { id: "lamp", src: catalogArtwork.lamp, alt: "Sunny lamp", label: "Show lamp" },
  ]}
  onAdd={onAddToBag}
  bag={<BagAndCheckout layout="inline-bag" showQuantity={false}
    title={${JSON.stringify(text("In your bag (1)"))}}
    checkoutLabel={${JSON.stringify(buttonLabel(4))}}
    onCheckout={onCheckout}
    items={[{ ...${JSON.stringify(bagItem)}, image: { src: catalogArtwork.cup, alt: "" } }]}
  />}
/>`,
  id: "mydevstudio-product-detail-section",
  imports: [
    'import { BagAndCheckout, catalogArtwork, ProductDetail } from "@shared/ui/sections/commerce-and-catalogs";',
  ],
  metadata: { nestable: true },
};
