// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5445
// source=packages/ui/src/sections/structure-and-composition/rich-text/TextSection.tsx
// component=TextSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Pull quote essay": "text-pull-quote",
  "Reading column": "reading",
});
const bodyPassage = instance.getString("Body passage");
const closingPassage = instance.getString("Closing passage");
const pullQuote = layout === "text-pull-quote";

const items = [
  {
    body: pullQuote ? bodyPassage : [bodyPassage, closingPassage].filter(Boolean).join("\n\n"),
    id: "text-1",
    title: instance.getString("Item 1 title"),
    url: "",
  },
];
if (pullQuote && closingPassage) {
  items.push({ body: closingPassage, id: "text-quote", title: "Pull quote", url: "" });
}

const section = {
  id: `custom-text-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: {
    description: instance.getString("Section description"),
    layout: pullQuote ? layout : undefined,
  },
  renderer: "text",
  sectionType: "text",
  title: instance.getString("Section title"),
  visible: true,
};

export default {
  example: figma.code`<Text section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-text-section",
  imports: ['import { Text } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
