// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=828-15851
// source=packages/ui-v2/src/planning/daily-schedule/DailySchedule.tsx
// component=DailySchedule

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { empty: "empty", populated: "populated" });
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });

export default {
  example: figma.code`<DailySchedule${renderProp("title", instance.getString("Title#828:0"))}${renderProp("date", instance.getBoolean("Show date#828:10") ? instance.getString("Date#828:5") : undefined)}${renderProp("layout", layout)} activities={${state === "empty" ? "[]" : "activities"}} />`,
  id: "mydevstudio-v2-daily-schedule",
  imports: ['import { DailySchedule } from "@shared/ui-v2/daily-schedule";'],
  metadata: { nestable: true },
};
