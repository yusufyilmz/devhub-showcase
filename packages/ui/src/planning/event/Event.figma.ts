// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-12914
// source=packages/ui/src/planning/event/Event.tsx
// component=Event

import figma from "figma";

const instance = figma.selectedInstance;
const presentation = instance.getEnum("presentation", { block: "block", chip: "chip" });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("presentation", presentation)}`;

export default {
  example: figma.code`<Event${props} title="Design review" />`,
  id: "mydevstudio-scheduling-event",
  imports: ['import { Event } from "@shared/ui/planning";'],
};
