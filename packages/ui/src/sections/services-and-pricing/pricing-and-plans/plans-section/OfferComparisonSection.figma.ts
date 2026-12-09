// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2354-1613
// source=packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/OfferComparisonSection.tsx
// component=OfferComparisonSection

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("SectionHeading");
function readText(name: string) {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : "";
}
function offer(option: "A" | "B", layerName: string, href: string) {
  const link = instance.findInstance(layerName);
  const fields = {
    id: option.toLowerCase(),
    price: instance.getBoolean(`Show price ${option}`)
      ? instance.getString(`Price ${option}`)
      : undefined,
    title: instance.getString(`Offer ${option}`),
  };
  if (link.type !== "INSTANCE" || !instance.getBoolean(`Show action ${option}`)) {
    return JSON.stringify(fields, null, 2);
  }
  const action = JSON.stringify({
    label: link.getString("Label"),
    variant: link.getEnum("variant", { link: "link", primary: "primary" }),
  });
  return `{ ...${JSON.stringify(fields, null, 2)}, action: { ...${action}, href: ${href} } }`;
}
const features = ["Best for", "Pages", "Delivery", "Revisions", "Support"].flatMap((name) => {
  const row = instance.findInstance(`Compare · ${name}`);
  return row.type === "INSTANCE"
    ? [
        {
          id: name.toLowerCase().replace(" ", "-"),
          label: row.getString("Feature"),
          values: [row.getString("Option A"), row.getString("Option B")],
        },
      ]
    : [];
});
const props = {
  comparisonGuidance: readText("Comparison guidance"),
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : undefined,
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : undefined,
  features,
  labels: {
    actions: "Choose an offer",
    comparison: heading.type === "INSTANCE" ? heading.getString("title") : "Compare offers",
    excluded: "Not included",
    features: readText("Offers label") || "Compare offers",
    included: "Included",
    missing: "Not specified",
  },
  priceNote: instance.getString("Price note"),
  title: heading.type === "INSTANCE" ? heading.getString("title") : "Compare offers",
};
const offers = `[${offer("A", "Choose Essentials", "offerAHref")}, ${offer("B", "Choose Complete", "offerBHref")}]`;

export default {
  example: figma.code`<OfferComparisonSection {...${JSON.stringify(props, null, 2)}} offers={${offers}} />`,
  id: "mydevstudio-offer-comparison",
  imports: ['import { OfferComparisonSection } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
