// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=374-8889
// source=packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PriceTier.tsx
// component=PriceTier

import figma from "figma";

const instance = figma.selectedInstance;
function readText(name: string) {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : "";
}
const props = {
  features: [
    instance.getString("Feature 1"),
    instance.getBoolean("Show feature 2") ? instance.getString("Feature 2") : "",
    instance.getBoolean("Show feature 3") ? instance.getString("Feature 3") : "",
  ].filter(Boolean),
  price: readText("Price"),
  state: instance.getEnum("State", { Default: "default", Featured: "featured" }),
  summary: readText("Summary"),
  title: readText("Tier"),
};

const button = instance.findInstance("Shared section action");
const actionLabel = button.type === "INSTANCE" ? button.getString("Label") : "";
const action = actionLabel
  ? ` action={{ href: commissionHref, label: ${JSON.stringify(actionLabel)} }}`
  : "";

export default {
  example: figma.code`<PriceTier {...${JSON.stringify(props, null, 2)}}${action} />`,
  id: "mydevstudio-price-tier",
  imports: ['import { PriceTier } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
