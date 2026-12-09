/// <reference types="@figma/code-connect/figma-types" />
import type { InstanceHandle } from "figma";

export function summarySnippet(summary: InstanceHandle) {
  function label(name: string) {
    const layer = summary.findText(name);
    return layer.type === "TEXT" ? layer.textContent : name;
  }
  const discountInput = summary.findInstance("MyDevStudio / Input");
  const apply = summary.findInstance("MyDevStudio / StudioButton");
  const discountLabel = discountInput.type === "INSTANCE" ? discountInput.getString("Text") : "";
  const props = {
    amounts: [
      { amount: summary.getString("Subtotal"), id: "subtotal", label: label("Subtotal") },
      { amount: summary.getString("Tax"), id: "tax", label: label("Tax") },
    ],
    discount: {
      applyLabel: apply.type === "INSTANCE" ? apply.getString("Label") : "",
      label: discountLabel,
      placeholder: discountLabel,
    },
    title: summary.getString("Heading"),
    total: { amount: summary.getString("Total"), label: label("Total") },
  };
  const item = {
    description: summary.getString("Item details"),
    id: "bag-item",
    price: summary.getString("Item price"),
    title: summary.getString("Item name"),
  };
  return `{ ...${JSON.stringify(props, null, 2)}, items: [{ ...${JSON.stringify(item)}, image: { src: catalogArtwork.cup, alt: "" } }] }`;
}
