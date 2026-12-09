// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6890
// source=packages/ui/src/sections/media-and-editorial/social-feed/pinterest-section/PinterestSection.tsx
// component=PinterestSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A poster series about finding patterns in noise.",
      id: "pinterest-1",
      imageUrl: "/examples/signal-cover.svg",
      title: "Signal cover",
      url: "https://www.pinterest.com/pin/123456789012345678/",
    },
  ],
  options: {
    columns: 3,
    description: "A selected reference from the illustration process.",
  },
  renderer: "gallery",
  sectionType: "pinterest",
  title: "Studio inspiration on Pinterest",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-pinterest-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Pinterest section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-pinterest-section",
  imports: ['import { Pinterest } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
