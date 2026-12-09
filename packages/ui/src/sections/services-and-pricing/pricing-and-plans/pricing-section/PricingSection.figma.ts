// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=421-5000
// source=packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingSection.tsx
// component=PricingSection

import figma from "figma";

const instance = figma.selectedInstance;
const destinations = new Map([
  ["Spot illustration", "https://example.com/commissions/spot"],
  ["Cover illustration", "https://example.com/commissions/cover"],
]);

function readText(tier: typeof instance, layerName: string) {
  const layer = tier.findText(layerName);
  return layer.type === "TEXT" ? layer.textContent : "";
}

const tiers = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "Pricing / Price tier",
);
const items = tiers.flatMap((layer) => {
  if (layer.type !== "INSTANCE") return [];
  const title = readText(layer, "Tier");
  return [
    {
      body: readText(layer, "Summary"),
      details: [
        layer.getString("Feature 1"),
        layer.getBoolean("Show feature 2") ? layer.getString("Feature 2") : "",
        layer.getBoolean("Show feature 3") ? layer.getString("Feature 3") : "",
      ].filter(Boolean),
      id: layer.id,
      title,
      url: destinations.get(title) ?? "",
      value: readText(layer, "Price"),
    },
  ];
});
const section = {
  id: `custom-pricing-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { description: instance.getString("Section description") },
  renderer: "cards",
  sectionType: "pricing",
  title: instance.getString("Section title"),
  visible: true,
};

export default {
  example: figma.code`<Pricing section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-pricing-section",
  imports: ['import { Pricing } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
