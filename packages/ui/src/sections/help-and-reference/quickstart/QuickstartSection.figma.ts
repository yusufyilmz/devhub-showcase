// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5601
// source=packages/ui/src/sections/help-and-reference/quickstart/QuickstartSection.tsx
// component=QuickstartSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "From the checkout, install the locked packages.",
      code: "pnpm install",
      id: "quickstart-1",
      title: "Install dependencies",
      url: "",
    },
    {
      body: "Start the local development server.",
      code: "pnpm dev",
      id: "quickstart-2",
      title: "Run the preview",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Install the dependencies, then start the development server.",
  },
  renderer: "steps",
  sectionType: "quickstart",
  title: "Run the project locally",
  visible: true,
};

const layers = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "Quickstart / Terminal step",
);
const items = fixture.items.map((item, index) => {
  const layer = layers[index];
  return layer?.type === "INSTANCE"
    ? {
        ...item,
        body: layer.getString("Detail") || item.body,
        code: layer.getString("Command") || item.code,
        title: layer.getString("Step") || item.title,
      }
    : item;
});

const section = {
  ...fixture,
  id: `custom-quickstart-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Quickstart section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-quickstart-section",
  imports: ['import { Quickstart } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
