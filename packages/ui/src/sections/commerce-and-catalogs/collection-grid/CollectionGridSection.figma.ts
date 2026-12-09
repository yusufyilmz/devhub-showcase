// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1018-6017
// source=packages/ui/src/sections/commerce-and-catalogs/collection-grid/CollectionGridSection.tsx
// component=CollectionGridSection

import figma from "figma";

const node = figma.selectedInstance;
const isFiltered = node.getEnum("Layout", {
  "Editorial collections": false,
  "Filtered shop grid": true,
});
function text(name: string) {
  const match = node.findText(name);
  return match.type === "TEXT" ? match.textContent : name;
}
const heading = node.findInstance("MyDevStudio / SectionHeading");
const chips = node.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Chip",
);
const chipLabels = chips.map((chip) => (chip.type === "INSTANCE" ? chip.getString("Label") : ""));
const filters = {
  allLabel: chipLabels[0],
  label: "Shop collections",
  options: ["table", "light", "desk"].map((id, index) => ({ id, label: chipLabels[index + 1] })),
};
const products = [
  ["cup", "Wobble cup", "€18", "table", "View item"],
  ["lamp", "Sunny lamp", "€64", "light", "Sample item"],
  ["tray", "Loop tray", "€24", "desk", "Sample item"],
  ["vase", "Wave vase", "€32", "table", "Sample item"],
];
const collections = [
  ["chair", "Seating", "Ember chair and two stools"],
  ["lamp", "Light", "Dome and floor lamps"],
  ["object", "Objects", "Brass and glass studies"],
];
const items = isFiltered
  ? products.map(([art, title, price, category, action], index) => {
      const row = {
        actionLabel: text(action),
        category,
        id: art,
        price: text(price),
        title: text(title),
      };
      return `{ ...${JSON.stringify(row)}, image: { src: catalogArtwork.${art}, alt: "" }${index === 0 ? ", href: productHref" : ""} }`;
    })
  : collections.map(([art, title, description]) => {
      const row = { description: text(description), id: art, title: text(title) };
      return `{ ...${JSON.stringify(row)}, image: { src: catalogArtwork.${art}, alt: "" } }`;
    });
const header =
  isFiltered && heading.type === "INSTANCE"
    ? figma.code`
  title={${JSON.stringify(heading.getString("title"))}}
  filters={${JSON.stringify(filters, null, 2)}}`
    : null;
export default {
  example: figma.code`<CollectionGrid
  layout="${isFiltered ? "filtered" : "editorial"}"${header}
  items={[${items.join(",\n    ")}]}
/>`,
  id: "mydevstudio-collection-grid-section",
  imports: [
    'import { catalogArtwork, CollectionGrid } from "@shared/ui/sections/commerce-and-catalogs";',
  ],
  metadata: { nestable: true },
};
