// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6479
// source=packages/ui/src/sections/media-and-editorial/showcase/ShowcaseSection.tsx
// component=ShowcaseSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A visual identity for a neighborhood arts festival.",
      id: "showcase-1",
      imageUrl: "/examples/orbit-brand.svg",
      title: "Orbit identity",
      url: "",
    },
    {
      body: "A poster series about finding patterns in noise.",
      id: "showcase-2",
      imageUrl: "/examples/signal-cover.svg",
      title: "Signal cover",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "A look at two visual systems in use.",
  },
  renderer: "gallery",
  sectionType: "showcase",
  title: "Identity showcase",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    body: instance.getString("Item 2 body"),
    title: instance.getString("Item 2 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-showcase-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Showcase section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-showcase-section",
  imports: ['import { Showcase } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
