// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=803-15355
// source=public-packages/ui/src/planning/availability-schedule/AvailabilitySchedule.tsx
// component=AvailabilitySchedule

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });

export default {
  example: figma.code`<AvailabilitySchedule${renderProp("layout", layout)}${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))} days={days} onDayEnabledChange={onDayEnabledChange} onWindowChange={onWindowChange} onAddWindow={onAddWindow} onRemoveWindow={onRemoveWindow} onSave={onSave} />`,
  id: "mydevstudio-v2-availability-schedule",
  imports: ['import { AvailabilitySchedule } from "@mydevstudio/ui/availability-schedule";'],
  metadata: { nestable: true },
};
