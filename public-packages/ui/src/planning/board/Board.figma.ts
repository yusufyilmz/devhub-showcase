// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3890-7612
// source=public-packages/ui/src/planning/board/Board.tsx
// component=Board

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("SectionHeading");
// The visible tag overrides the legacy title on each slotted column.
const { renderProp } = figma.helpers.react;
const columns = instance.getSlot("Columns")?.connectedInstances?.map((column, index) => {
  const tag = column.findInstance("Status tag");
  const title = tag.type === "INSTANCE" ? tag.getString("Label") : column.name;
  const status = tag.type === "INSTANCE" ? tag.getPropertyValue("Type") : undefined;
  const layout = column.getPropertyValue("layout");
  const state = column.getPropertyValue("state");
  return figma.code`<BoardColumn {...columns[${index}]}${renderProp("title", title)}${renderProp("status", typeof status === "string" ? status : undefined)}${renderProp("layout", typeof layout === "string" ? layout : undefined)}${renderProp("state", typeof state === "string" ? state : undefined)} />`;
});
const title = heading.type === "INSTANCE" ? heading.getString("title") : "Project board";
const description =
  heading.type === "INSTANCE" && heading.getBoolean("Show description")
    ? heading.getString("description")
    : undefined;
const level =
  heading.type === "INSTANCE" ? heading.getEnum("level", { "1": 1, "2": 2, "3": 3 }) : 2;
const header = instance.getBoolean("Show heading")
  ? figma.code` heading={${JSON.stringify({ description, level, title })}}`
  : "";

export default {
  example: figma.code`<Board${header}>${columns?.length ? columns : figma.code`{columns.map(column => <BoardColumn key={column.id} {...column} />)}`}</Board>`,
  id: "mydevstudio-v2-board",
  imports: ['import { Board, BoardColumn } from "@mydevstudio/ui/board";'],
  metadata: { nestable: true },
};
