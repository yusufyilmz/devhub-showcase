// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-9650
// source=packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingLayouts.tsx
// component=PricingLayouts

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Event tickets": "event-tickets",
  "Service packages": "service-packages",
  "Subscription tiers": "subscription-tiers",
  "Training programmes": "training-programmes",
});

function readText(source: typeof instance, name: string) {
  const layer = source.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
}

function exampleProps() {
  switch (layout) {
    case "service-packages": {
      const library = instance.findInstance("Packages · shared layout");
      const source = library.type === "INSTANCE" ? library : instance;
      return {
        layout,
        packages: [
          [
            "day",
            "The day",
            "Coordination only",
            "from €600",
            "Run sheet Supplier contact One lead on site",
          ],
          [
            "table",
            "The table",
            "Dinner, styled",
            "from €1,400",
            "Flowers and linen Candles and place cards Set up and clear",
          ],
          [
            "whole",
            "The whole thing",
            "Planning to last dance",
            "by proposal",
            "Venue search Styling Two leads on site",
          ],
        ].map(([id, title, body, value, details]) => ({
          body: readText(source, body),
          details: readText(source, details).split("\n"),
          id,
          title: readText(source, title),
          value: readText(source, value),
        })),
        title: readText(source, "Three ways to hand it over"),
      };
    }
    case "subscription-tiers":
      return {
        description: readText(
          instance,
          "Sample plans only. Connect your own signup before publishing.",
        ),
        layout,
        tiers: [
          {
            features: ["✓ One board", "✓ Weekly summary"],
            id: "solo",
            price: "€0",
            summary: "One person",
            title: "Solo",
          },
          {
            features: ["✓ Unlimited boards", "✓ Blocker list", "✓ Exports"],
            id: "team",
            price: "€8",
            state: "featured",
            summary: "Per person, monthly",
            title: "Team",
          },
          {
            features: ["✓ Single sign-on", "✓ Priority help"],
            id: "company",
            price: "Talk",
            summary: "Several teams",
            title: "Company",
          },
        ].map(({ features, price, summary, title, ...tier }) => ({
          ...tier,
          features: features.map((name) => readText(instance, name).replace(/^✓\s*/, "")),
          price: readText(instance, price),
          summary: readText(instance, summary),
          title: readText(instance, title),
        })),
        title: readText(instance, "Sample pricing"),
      };
    case "training-programmes":
      return {
        layout,
        programmes: [
          ["foundation", "Foundation", "Learn the lifts without ego.", "8 weeks · 2× week"],
          ["engine", "Engine", "Conditioning that leaves you functional.", "6 weeks · 3× week"],
          ["return", "Return", "After a long break or an injury sign-off.", "10 weeks · 2× week"],
        ].map(([id, title, description, duration]) => ({
          description: readText(instance, description),
          duration: readText(instance, duration),
          id,
          title: readText(instance, title),
        })),
        title: readText(instance, "PROGRAMMES"),
      };
    default:
      return {
        layout: "event-tickets",
        note: readText(instance, "Registration opens your own ticketing page."),
        title: readText(instance, "Two days, one ticket."),
      };
  }
}

const props = exampleProps();
const ticketAction =
  props.layout === "event-tickets"
    ? ` action={{ href: registrationHref, label: ${JSON.stringify(readText(instance, "Register externally"))} }}`
    : "";
let example = figma.code`<PricingLayouts {...${JSON.stringify(props, null, 2)}}${ticketAction} />`;

if (props.layout === "subscription-tiers") {
  const { tiers, ...layoutProps } = props;
  const buttons = instance.findLayers(
    (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / StudioButton",
  );
  const tierProps = tiers.map((tier, index) => {
    const button = buttons.length === tiers.length ? buttons[index] : undefined;
    if (button?.type !== "INSTANCE") return JSON.stringify(tier, null, 2);
    const label = JSON.stringify(button.getString("Label"));
    return `{ ...${JSON.stringify(tier, null, 2)}, action: { href: tierHrefs[${index}], label: ${label} } }`;
  });
  example = figma.code`<PricingLayouts {...${JSON.stringify(layoutProps, null, 2)}} tiers={[${tierProps.join(", ")}]} />`;
}

export default {
  example,
  id: "mydevstudio-pricing-layouts",
  imports: ['import { PricingLayouts } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
