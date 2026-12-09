// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2209-4467
// source=packages/ui/src/sections/commerce-and-catalogs/menu/MenuSection.tsx
// component=MenuSection

import figma from "figma";

const node = figma.selectedInstance;
const layout = node.getEnum("Layout", {
  "Featured menu": "featured",
  "Grouped list": "grouped-list",
});
const section = {
  id: `custom-menu-${node.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { description: node.getString("Section description") },
  renderer: "list",
  sectionType: "menu",
  title: node.getString("Section title"),
  visible: true,
};
const names = [
  "Burnt leek and toasted hazelnut with brown butter, aged sherry vinegar, and preserved lemon",
  "Marinated olives",
  "Market fish",
  "Charred sourdough and cultured butter",
  "Slow-cooked white beans with grilled summer vegetables, wild herbs, and preserved lemon",
];
const itemRows = names.flatMap((name, index) => {
  const row = node.findInstance(name);
  if (row.type !== "INSTANCE") return [];
  const data = {
    body: "",
    details: row.getBoolean("Show dietary note") ? [row.getString("Dietary note")] : [],
    id: `dish-${index + 1}`,
    title: row.getString("Dish name"),
    url: "",
    value: row.getString("Price"),
  };
  return [
    layout === "featured" && index === 0
      ? `{ ...${JSON.stringify(data)},imageUrl:featuredDishImage }`
      : JSON.stringify(data),
  ];
});
const labels = node
  .findLayers((child) => child.type === "TEXT" && child.name === "Category name")
  .flatMap((child) => (child.type === "TEXT" ? [child.textContent] : []));
const categories = labels.map((title, index) => ({
  id: `category-${index + 1}`,
  itemIds: index === 0 ? ["dish-1", "dish-2", "dish-3"] : ["dish-4", "dish-5"],
  title,
}));

export default {
  example: figma.code`<Menu layout="${layout}" categories={${JSON.stringify(categories)}} section={{ ...${JSON.stringify(section, null, 2)},items:[${itemRows.join(",\n")}] }} />`,
  id: "mydevstudio-catalog-2209-4467",
  imports: ['import { Menu } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
