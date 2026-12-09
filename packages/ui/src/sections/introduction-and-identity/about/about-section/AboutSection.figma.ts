// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5272
// source=packages/ui/src/sections/introduction-and-identity/about/about-section/AboutSection.tsx
// component=AboutSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Field notes": "about-field-notes",
  "Studio profile": "about-editorial",
});

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "I start with interviews and test prototypes with the people who will use them.",
      id: "about-1",
      title: "How I work",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "I’m Alex, an independent designer working on public-interest projects.",
    layout: "about-editorial",
  },
  renderer: "cards",
  sectionType: "about",
  title: "About my practice",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    imageUrl: "/examples/atlas-interface.svg",
    title: instance.getString("Item 1 title"),
    value: instance.getString("Work caption"),
  },
];

const id = `custom-about-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
const section =
  layout === "about-field-notes"
    ? {
        ...fixture,
        id,
        items: [
          {
            body: "Talk with the people who will use the service. Observe where everyday tasks become difficult.",
            id: "listen",
            period: "Listen",
            title: "Start with interviews",
            url: "",
          },
          {
            body: "Turn one early finding into a small, testable design.",
            id: "make",
            period: "Make",
            title: "Prototype the idea",
            url: "",
          },
          {
            body: "Watch someone use the prototype. Let what happens guide the next revision.",
            id: "refine",
            period: "Refine",
            title: "Test in context",
            url: "",
          },
        ],
        options: { ...fixture.options, description: "Field notes / Design practice", layout },
        title: instance.getString("Process headline"),
      }
    : {
        ...fixture,
        id,
        items,
        options: { ...fixture.options, description: instance.getString("Section description") },
        title: instance.getString("Section title"),
      };

export default {
  example: figma.code`<About section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-about-section",
  imports: ['import { About } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
