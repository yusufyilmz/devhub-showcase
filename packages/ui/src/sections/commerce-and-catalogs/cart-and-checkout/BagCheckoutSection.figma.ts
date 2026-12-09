// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1993-946
// source=packages/ui/src/sections/commerce-and-catalogs/cart-and-checkout/BagCheckoutSection.tsx
// component=BagCheckoutSection

import figma from "figma";

import { summarySnippet } from "../order-summary/summary-snippet";

const node = figma.selectedInstance;
const isInline = node.getEnum("Layout", { "Basket and payment": false, "Inline bag": true });
function text(name: string) {
  const match = node.findText(name);
  return match.type === "TEXT" ? match.textContent : name;
}
const buttons = node.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / StudioButton",
);
const button = buttons[buttons.length - 1];
const buttonLabel = button?.type === "INSTANCE" ? button.getString("Label") : "";
const heading = node.findInstance("MyDevStudio / SectionHeading");
const summary = node.findInstance("Shared Order Summary");
const fields = node.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Input",
);
const fieldLabels = ["Email", "Card number", "Expiry", "CVC", "Name on card"];
function field(index: number) {
  const input = fields[index];
  const placeholder = input?.type === "INSTANCE" ? input.getString("Text") : "";
  return `<Label unstyled className="grid gap-1.5">{${JSON.stringify(text(fieldLabels[index]))}}<Input disabled placeholder={${JSON.stringify(placeholder)}} /></Label>`;
}
const item = {
  decrementLabel: "",
  id: "bag-item",
  incrementLabel: "",
  price: text("€18"),
  quantity: 1,
  title: text("Wobble cup · Tomato"),
};
const example = isInline
  ? figma.code`<BagAndCheckout
  layout="inline-bag"
  title={${JSON.stringify(text("In your bag (1)"))}}
  items={[{ ...${JSON.stringify(item)}, image: { src: catalogArtwork.cup, alt: "" } }]}
  showQuantity={false}
  checkoutLabel={${JSON.stringify(buttonLabel)}}
/>`
  : figma.code`<BagAndCheckout
  layout="basket-payment"
  title={${JSON.stringify(heading.type === "INSTANCE" ? heading.getString("title") : "")}}
  summary={${summary.type === "INSTANCE" ? summarySnippet(summary) : "orderSummary"}}
  paymentTitle={${JSON.stringify(text("Payment"))}}
  payLabel={${JSON.stringify(buttonLabel)}}
  paymentNote={${JSON.stringify(text("Demo checkout. No payment is taken."))}}
  paymentFields={<div className="grid gap-sm">
    ${field(0)}
    ${field(1)}
    <div className="grid grid-cols-2 gap-sm">${field(2)}${field(3)}</div>
    ${field(4)}
  </div>}
/>`;
export default {
  example,
  id: "mydevstudio-bag-checkout-section",
  imports: [
    'import { BagAndCheckout, catalogArtwork } from "@shared/ui/sections/commerce-and-catalogs";',
    ...(isInline
      ? []
      : [
          'import { Input } from "@shared/ui/core/input";',
          'import { Label } from "@shared/ui/core/label";',
        ]),
  ],
  metadata: { nestable: true },
};
