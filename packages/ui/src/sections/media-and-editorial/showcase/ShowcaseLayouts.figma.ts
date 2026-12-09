// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-7473
// source=packages/ui/src/sections/media-and-editorial/showcase/ShowcaseSection.tsx
// component=ShowcaseSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  Gallery: "template-gallery",
  "Homepage feature list": "homepage-feature-list",
});
// Viewport is represented by each renderer's responsive layout.
const heading = instance.findInstance("MyDevStudio / SectionHeading");
const items = [
  {
    body: "Seasonal dishes and the people behind the menu.",
    id: "olive-and-ember",
    imageUrl: "/examples/restaurant-dish.svg",
    title: "Olive & Ember",
    url: "https://example.com/olive-and-ember",
    value: "Restaurant",
  },
  {
    body: "An independent designer’s identities and selected projects.",
    id: "orbit-studio",
    imageUrl: "/examples/orbit-brand.svg",
    title: "Orbit Studio",
    url: "https://example.com/orbit-studio",
    value: "Portfolio",
  },
  {
    body: "Long reads on design, culture and everyday life.",
    id: "signal-journal",
    imageUrl: "/examples/signal-cover.svg",
    title: "Signal Journal",
    url: "https://example.com/signal-journal",
    value: "Blog",
  },
];
const props = {
  eyebrow: heading.type === "INSTANCE" ? heading.getString("eyebrow") : undefined,
  layout: "template-gallery",
  section: {
    id: `showcase-layouts-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
    items,
    options: {
      description: heading.type === "INSTANCE" ? heading.getString("description") : undefined,
    },
    sectionType: "showcase",
    title: heading.type === "INSTANCE" ? heading.getString("title") : "Three worlds to explore",
    visible: true,
  },
  templateActions: {
    "olive-and-ember": {
      start: { href: "/studio/templates/restaurant-menu", label: "Start from this" },
    },
    "orbit-studio": { previewLabel: "View a portfolio" },
  },
};

export default {
  example:
    layout === "homepage-feature-list"
      ? figma.code`<HomeStudioSection hrefs={{}} />`
      : figma.code`<Showcase {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-showcase-layouts",
  imports:
    layout === "homepage-feature-list"
      ? ['import { HomeStudioSection } from "@shared/ui/home-section";']
      : ['import { Showcase } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
