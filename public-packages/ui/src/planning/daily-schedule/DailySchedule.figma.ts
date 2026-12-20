// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=828-15851
// source=public-packages/ui/src/planning/daily-schedule/DailySchedule.tsx
// component=DailySchedule

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { empty: "empty", populated: "populated" });
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });

export default {
  example: figma.code`<DailySchedule${renderProp("title", instance.getString("Title"))}${renderProp("date", instance.getBoolean("Show date") ? instance.getString("Date") : undefined)}${renderProp("layout", layout)} activities={${state === "empty" ? "[]" : "activities"}} onAddActivity={onAddActivity} onOpenActivity={onOpenActivity} onToggleActivity={onToggleActivity} />`,
  id: "mydevstudio-v2-daily-schedule",
  imports: ['import { DailySchedule } from "@mydevstudio/ui/daily-schedule";'],
  metadata: { nestable: true },
};
