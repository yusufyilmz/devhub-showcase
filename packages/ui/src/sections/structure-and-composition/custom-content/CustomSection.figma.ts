// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8760
// source=packages/ui/src/sections/structure-and-composition/custom-content/CustomSection.tsx
// component=CustomSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout =
  instance.getEnum("Layout", {
    Notebook: "custom-notebook",
    "Specimen board": "custom-specimen-board",
  }) ?? "custom-notebook";
const illustrated = layout === "custom-specimen-board";

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A collection of essays about signage in public spaces.",
      id: "custom-1",
      title: "What I’m reading",
      url: "",
    },
    {
      body: "A pocket-sized field guide printed in two inks.",
      id: "custom-2",
      title: "What I’m testing",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "A custom list of notes that don’t fit into the project archive.",
  },
  renderer: "list",
  sectionType: "custom",
  title: "From the studio notebook",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    imageUrl: illustrated ? "/examples/signal-cover.svg" : undefined,
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    body: instance.getString("Item 2 body"),
    imageUrl: illustrated ? "/examples/form-study.svg" : undefined,
    title: instance.getString("Item 2 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-custom-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description"), layout },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Custom section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-custom-section",
  imports: ['import { Custom } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
