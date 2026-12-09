// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6835
// source=packages/ui/src/sections/media-and-editorial/social-feed/instagram-section/InstagramSection.tsx
// component=InstagramSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Experiments in shape, rhythm, and balance.",
      id: "instagram-1",
      imageUrl: "/examples/form-study.svg",
      title: "Form study",
      url: "https://www.instagram.com/p/CX0Example/",
    },
  ],
  options: {
    columns: 3,
    description: "Selected posts from a work-in-progress series.",
  },
  renderer: "gallery",
  sectionType: "instagram",
  title: "Sketchbook on Instagram",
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
  id: `custom-instagram-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Instagram section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-instagram-section",
  imports: ['import { Instagram } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
