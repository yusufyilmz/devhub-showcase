// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-8382
// source=packages/ui/src/sections/contact-and-conversion/social-links/SocialLinksLayouts.tsx
// component=SocialLinksLayouts

import figma from "figma";

const instance = figma.selectedInstance;
const layout =
  instance.getEnum("Layout", {
    Business: "business",
    Creator: "creator",
    Musician: "musician",
  }) ?? "creator";

const examples = {
  business: {
    description: "Neighbourhood bakery · open from 07:00.",
    feature: ["This week’s bake", "Cardamom knots, rye with seeds"],
    links: ["Order for Saturday", "Find the shop", "Opening hours", "Say hello"],
    title: "Fern & Flour",
  },
  creator: {
    description: "Illustrator. New zine every second month.",
    feature: ["Issue 4 is out", "Read the preview"],
    links: ["Shop the zines", "Commission notes", "Newsletter", "Instagram"],
    title: "Noa Peretz",
  },
  musician: {
    description: "Four friends, one rehearsal room.",
    feature: ["“Late Ferry” single", "Listen on your service"],
    links: ["Listen now", "Tour dates", "Merch table", "Mailing list"],
    title: "Low Tide Club",
  },
};
const authored = examples[layout];
function text(name: string) {
  const layer = instance.findText(name);
  return layer?.type === "TEXT" ? layer.textContent : name;
}

// Viewport follows available width, while destinations and artwork URLs come from the caller.
const props = {
  caption: text("Sample content"),
  description: text(authored.description),
  feature: {
    description: text(authored.feature[1]),
    title: text(authored.feature[0]),
  },
  id: `social-links-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  layout,
  links: authored.links.map((label, index) => ({
    emphasis: index === 0 || undefined,
    href: `https://example.com/links/${index + 1}`,
    label: text(label),
  })),
  title: text(authored.title),
};

export default {
  example: figma.code`<SocialLinksLayouts {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-social-links-layouts",
  imports: ['import { SocialLinksLayouts } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
