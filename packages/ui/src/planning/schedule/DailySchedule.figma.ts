// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=828-15851
// source=packages/ui/src/planning/schedule/Schedule.tsx
// component=DailySchedule

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const empty = instance.getEnum("state", { empty: true, populated: false });
const activities = empty ? "[]" : "activities";
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("layout", layout)}`;

export default {
  example: figma.code`<DailySchedule${props} activities={${activities}} />`,
  id: "mydevstudio-daily-schedule",
  imports: ['import { DailySchedule } from "@shared/ui/planning";'],
};
