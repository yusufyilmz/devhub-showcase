// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4246
// source=packages/ui/src/sections/tasks-and-productivity/calendar/WeeklyCalendar.tsx
// component=WeeklyCalendar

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
const calendar = instance.findInstance("Shared weekly calendar");
const view =
  calendar.type === "INSTANCE"
    ? calendar.getEnum("view", { day: "day", month: "month", week: "week" })
    : "week";
const viewportLayout = instance.getEnum("Viewport", { "375": "compact", "1440": "wide" });
const layout =
  calendar.type === "INSTANCE"
    ? calendar.getEnum("layout", { compact: "compact", wide: "wide" })
    : viewportLayout;
const zone = calendar.type === "INSTANCE" ? calendar.findText("Timezone") : undefined;
const props = { layout, timezone: zone?.type === "TEXT" ? zone.textContent : undefined, view };

export default {
  example: figma.code`<WeeklyCalendar {...${JSON.stringify(headingProps)}} calendar={{ ...${JSON.stringify(props)}, selectedDate, events, onAddEvent, onNavigate, onSelectDate, onViewChange${layout === "compact" ? ", onOpenEvent, onToggleEvent" : ""} }} />`,
  id: "mydevstudio-sections-weekly-calendar",
  imports: ['import { WeeklyCalendar } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
