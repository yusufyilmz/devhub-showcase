// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5564
// source=packages/ui/src/sections/help-and-reference/table-of-contents/TableOfContentsSection.tsx
// component=TableOfContentsSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [],
  options: {
    columns: 3,
    description: "Jump to a section of the portfolio.",
  },
  renderer: "list",
  sectionType: "table-of-contents",
  title: "On this page",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-table-of-contents-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

// Supply the actual page anchors when using this section on a published page.
const exampleAnchors = [
  {
    id: "selected-work",
    title: "Selected work",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "services",
    title: "Services",
  },
  {
    id: "contact",
    title: "Contact",
  },
];
const rows = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "Table of Contents / Contents row",
);
const anchors = exampleAnchors.map((anchor, index) => {
  const row = rows[index];
  if (row?.type !== "INSTANCE") return anchor;
  return { ...anchor, title: row.getString("Label") || anchor.title };
});

export default {
  example: figma.code`<TableOfContents section={${JSON.stringify(section, null, 2)}} anchors={${JSON.stringify(anchors)}} />`,
  id: "mydevstudio-table-of-contents-section",
  imports: ['import { TableOfContents } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
