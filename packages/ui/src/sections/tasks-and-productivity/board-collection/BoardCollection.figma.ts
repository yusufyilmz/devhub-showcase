// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4717
// source=packages/ui/src/sections/tasks-and-productivity/board-collection/BoardCollectionSection.tsx
// component=BoardCollection

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("Section heading");
const headingProps = {
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : "",
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : "",
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
};
const text = (name: string) => {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
};
const badges = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Badge",
);
const actions = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Button",
);
const boards = [
  ["PageForge launch", "Team board · three columns"],
  ["Personal projects", "Private board · ideas and plans"],
].map(([title, description], index) => {
  const badge = badges[index];
  const action = actions[index];
  return {
    description: text(description),
    id: `board-${index + 1}`,
    openLabel: action?.type === "INSTANCE" ? action.getString("Label") : undefined,
    preview: { columns: ["To do", "Doing", "Done"].map(text), label: text("private board") },
    summary: badge?.type === "INSTANCE" ? badge.getString("Label") : undefined,
    title: text(title),
  };
});

export default {
  example: figma.code`<BoardCollection {...${JSON.stringify(headingProps)}} boards={${JSON.stringify(boards, null, 2)}.map((board, i) => ({ ...board, href: boardUrls[i] }))} emptyLabel={emptyBoardsLabel} openLabel={openBoardLabel} />`,
  id: "mydevstudio-sections-board-collection",
  imports: ['import { BoardCollection } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
