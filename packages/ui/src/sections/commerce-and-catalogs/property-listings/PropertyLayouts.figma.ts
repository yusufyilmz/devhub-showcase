// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-9349
// source=packages/ui/src/sections/commerce-and-catalogs/property-listings/PropertyLayouts.tsx
// component=PropertyLayouts

import figma from "figma";

import { text } from "../../../../scripts/code-connect/shadcn/layers";

const node = figma.selectedInstance;
const listings = node.getEnum("Layout", { "Search hero": false, "Searchable listings": true });
const shared = node.findInstance("Search hero · shared layout");
const hero = listings && shared.type === "INSTANCE" ? shared : node;
const title = text(hero, "Find a place by the facts, not the adjectives.");
const searchLabel = text(hero, "Search");
const fields = [
  ["purpose", "Looking to", "Buy ▾"],
  ["area", "Area", "Any area ▾"],
  ["rooms", "Rooms", "2 or more ▾"],
  ["budget", "Budget", "Any ▾"],
].map(([id, label, value]) => ({
  id,
  label: text(hero, label),
  value: text(hero, value).replace(/\s*▾$/, ""),
}));
const fieldCode = fields
  .map(
    (field) =>
      `{ ...${JSON.stringify(field)}, options: searchOptions[${JSON.stringify(field.id)}] ?? [{ value: ${JSON.stringify(field.value)}, label: ${JSON.stringify(field.value)} }] }`,
  )
  .join(",\n");
const rows = [
  ["Garden house, Uplands", "For sale", "€385,000", "3 bed · 1 bath · 124 m² · 1998"],
  ["Brick block flat, Old Town", "To rent", "€1,150 / month", "2 bed · 1 bath · 78 m² · 3rd floor"],
  ["Low house on the water", "For sale", "€620,000", "4 bed · 2 bath · 190 m² · 2014"],
];
const items = listings
  ? rows.map(([name, kind, price, details], index) => {
      const row = {
        details: text(node, details),
        id: `listing-${index + 1}`,
        kind: text(node, kind),
        price: text(node, price),
        title: text(node, name),
      };
      return `{ ...${JSON.stringify(row)}, image: listingImages[${index}], action:{ label:${JSON.stringify(text(node, "Request viewing"))},href:(viewingUrls[${index}] ?? "") } }`;
    })
  : [];
const results = listings
  ? figma.code` results={{title:${JSON.stringify(text(node, "3 homes"))},order:${JSON.stringify(text(node, "Newest first"))},items:[${items.join(",\n")}]}}`
  : null;

export default {
  example: figma.code`<PropertyLayouts title={${JSON.stringify(title)}} searchLabel={${JSON.stringify(searchLabel)}} fields={[${fieldCode}]} onSearch={onSearch}${results} />`,
  id: "mydevstudio-catalog-1022-9349",
  imports: ['import { PropertyLayouts } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
