// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-16789
// source=packages/ui/src/forms/calendar/Calendar.tsx
// component=Calendar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const view = instance.getEnum("view", { day: "day", month: "month", week: "week" });
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const picker = instance.getPropertyValue("presentation") === "picker";
const compactMonth = !picker && view === "month" && layout === "compact";
const showAgenda = compactMonth && instance.getBoolean("Show agenda#3428:0");
const footerSummary = compactMonth ? instance.getString("Footer summary#3429:0") : undefined;

export default {
  example: picker
    ? figma.code`<Calendar mode="single" defaultMonth={new Date(2026, 11, 1)} selected={new Date(2026, 11, 5)} />`
    : figma.code`<Calendar presentation="schedule"${renderProp("view", view)}${renderProp("layout", layout)}${renderProp("showAgenda", compactMonth && !showAgenda ? false : undefined)}${renderProp("footerSummary", footerSummary === "2 more items in the day view" ? undefined : footerSummary)} selectedDate={selectedDate} events={events} />`,
  id: "mydevstudio-v2-event-calendar",
  imports: ['import { Calendar } from "@shared/ui/calendar";'],
  metadata: { nestable: true },
};
