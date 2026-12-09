// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4830
// source=packages/ui/src/sections/tasks-and-productivity/kanban-board/KanbanBoardSection.tsx
// component=KanbanBoard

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
const columnNames = ["To do", "In progress", "Done"];
const columns = columnNames.flatMap((name, index) => {
  const column = instance.findInstance(name);
  if (column.type !== "INSTANCE") return [];
  const heading = column.findText("Doing");
  const title = heading.type === "TEXT" ? heading.textContent : name;
  const state = column.getEnum("state", { empty: "empty", filled: "filled", loading: "loading" });
  const cards = state === "filled" ? `cards: boardColumns[${index}].cards,` : "";
  return [
    `{ id: ${JSON.stringify(column.id)}, title: ${JSON.stringify(title)}, ${cards} loading: ${state === "loading"}, onAddCard: () => handleAddCard(${index}) }`,
  ];
});

export default {
  example: figma.code`<KanbanBoard {...${JSON.stringify(headingProps)}} columns={[${columns.join(",\n")}]} />`,
  id: "mydevstudio-sections-kanban-board",
  imports: ['import { KanbanBoard } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
