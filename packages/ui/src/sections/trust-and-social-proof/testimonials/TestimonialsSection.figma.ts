// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8643
// source=packages/ui/src/sections/trust-and-social-proof/testimonials/TestimonialsSection.tsx
// component=TestimonialsSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout =
  instance.getEnum("Layout", {
    "Project spotlight": "testimonials-project-spotlight",
    "Quote pair": "testimonials-quote-pair",
  }) ?? "testimonials-quote-pair";
const spotlight = layout === "testimonials-project-spotlight";

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Alex made a complicated archive feel approachable.",
      id: "testimonials-1",
      title: "Sam Rivera",
      url: "",
      value: "Research lead",
    },
    {
      body: "The new identity gave our festival a recognizable presence.",
      id: "testimonials-2",
      title: "Jamie Chen",
      url: "",
      value: "Festival director",
    },
  ],
  options: {
    columns: 3,
    description: "Fictional quotes for the testimonial layout.",
  },
  renderer: "cards",
  sectionType: "testimonials",
  title: "What collaborators say",
  visible: true,
};

const lead = {
  ...fixture.items[0],
  body: instance.getString("Item 1 body"),
  title: instance.getString("Item 1 title"),
  value: instance.getString("Item 1 value"),
};
const items = spotlight
  ? [{ ...lead, imageUrl: "/examples/atlas-interface.svg" }]
  : [
      lead,
      {
        ...fixture.items[1],
        body: instance.getString("Item 2 body"),
        title: instance.getString("Item 2 title"),
        value: instance.getString("Item 2 value"),
      },
    ];

const section = {
  ...fixture,
  id: `custom-testimonials-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: {
    ...fixture.options,
    description: spotlight ? undefined : instance.getString("Section description"),
    layout,
  },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Testimonials section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-testimonials-section",
  imports: ['import { Testimonials } from "@shared/ui/sections/trust-and-social-proof";'],
  metadata: { nestable: true },
};
