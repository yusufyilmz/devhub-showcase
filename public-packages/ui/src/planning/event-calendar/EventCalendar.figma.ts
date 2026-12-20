// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-16789
// source=public-packages/ui/src/planning/event-calendar/EventCalendar.tsx
// component=EventCalendar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const view = instance.getEnum("view", { day: "day", month: "month", week: "week" });
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const compactMonth = view === "month" && layout === "compact";
const showAgenda = compactMonth && instance.getBoolean("Show agenda");
const footerSummary = compactMonth ? instance.getString("Footer summary") : undefined;

export default {
  example: figma.code`<EventCalendar${renderProp("view", view)}${renderProp("layout", layout)}${compactMonth && !showAgenda ? figma.code` showAgenda={false}` : ""}${renderProp("footerSummary", footerSummary === "2 more items in the day view" ? undefined : footerSummary)} selectedDate={selectedDate} events={events} timezone={timezone} onNavigate={onNavigate} onViewChange={setView} onSelectDate={setSelectedDate} onOpenDay={onOpenDay} onOpenEvent={onOpenEvent} onAddEvent={onAddEvent} />`,
  id: "mydevstudio-v2-event-calendar",
  imports: ['import { EventCalendar } from "@mydevstudio/ui/event-calendar";'],
  metadata: { nestable: true },
};
