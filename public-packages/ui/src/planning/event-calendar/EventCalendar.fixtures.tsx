import { useId, useState } from "react";

import { SectionHeading } from "../../sections/core/section-heading";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Typography } from "../../typography/typography";
import { calendarEvents } from "../story-events";
import { parseDate, toIso } from "./dates";
import {
  type CalendarEvent,
  EventCalendar,
  type EventCalendarProps,
  type EventCalendarView,
} from "./EventCalendar";

export function WeeklyCalendarExample() {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="mx-auto grid w-full max-w-[375px] gap-md py-lg">
      <SectionHeading
        className="[&>p:first-child]:leading-5"
        description="View your connected calendar and scheduled events."
        eyebrow="Private · owner only"
        id={headingId}
        level={2}
        title="Weekly calendar"
        variant="display"
      />
      <CalendarExample
        events={calendarEvents.filter((event) => event.date === "2026-12-09")}
        initialView="week"
        layout="compact"
      />
    </section>
  );
}

export function ScheduleVariants() {
  return (
    <VariantGallery
      variants={[
        ["Month", <CalendarExample initialView="month" key="Month" />],
        ["Week", <CalendarExample initialView="week" key="Week" />],
        ["Day", <CalendarExample initialView="day" key="Day" />],
        [
          "Compact month",
          <CalendarExample initialView="month" key="Compact month" layout="compact" />,
        ],
        [
          "Compact week",
          <CalendarExample initialView="week" key="Compact week" layout="compact" />,
        ],
        ["Compact day", <CalendarExample initialView="day" key="Compact day" layout="compact" />],
        [
          "Compact month without agenda",
          <CalendarExample
            footerSummary="See all scheduled items in the day view"
            initialView="month"
            key="Compact month without agenda"
            layout="compact"
            showAgenda={false}
          />,
        ],
        ["Empty day", <CalendarExample events={[]} initialView="day" key="Empty day" />],
      ]}
      wide
    />
  );
}

export function CalendarExample({
  initialDate = "2026-12-09",
  timezone = "Europe/Madrid",
  today = "2026-12-06",
  events = calendarEvents,
  footerSummary,
  initialView,
  layout = "wide",
  showAgenda,
}: Pick<
  EventCalendarProps,
  "events" | "footerSummary" | "layout" | "showAgenda" | "timezone" | "today"
> & {
  initialView: EventCalendarView;
  initialDate?: string;
}) {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [view, setView] = useState(initialView);
  const [calendarItems, setCalendarItems] = useState<CalendarEvent[]>(events);
  const [openedEvent, setOpenedEvent] = useState("");

  function addEvent() {
    setCalendarItems((items) => [
      ...items,
      { date: selectedDate, id: `new-${items.length}`, title: "Untitled event" },
    ]);
  }

  function toggleEvent(event: CalendarEvent, completed: boolean) {
    setCalendarItems((items) =>
      items.map((item) => (item.id === event.id ? { ...item, completed } : item)),
    );
  }

  function navigate(direction: "next" | "previous" | "today") {
    setOpenedEvent("");
    if (direction === "today") {
      setSelectedDate(today);
      return;
    }

    const step = direction === "next" ? 1 : -1;
    const date = parseDate(selectedDate);
    if (view === "month") {
      date.setUTCDate(1);
      date.setUTCMonth(date.getUTCMonth() + step);
    } else {
      date.setUTCDate(date.getUTCDate() + (view === "week" ? 7 : 1) * step);
    }
    setSelectedDate(toIso(date));
  }

  return (
    <div className={layout === "compact" ? "w-full max-w-[375px]" : "overflow-x-auto"}>
      <EventCalendar
        className={layout === "wide" ? "min-w-[48rem]" : undefined}
        events={calendarItems}
        footerSummary={footerSummary}
        layout={layout}
        onAddEvent={addEvent}
        onNavigate={navigate}
        onOpenDay={() => setView("day")}
        onOpenEvent={(event) => setOpenedEvent(event.title)}
        onSelectDate={(date) => {
          setSelectedDate(date);
          setOpenedEvent("");
        }}
        onToggleEvent={toggleEvent}
        onViewChange={setView}
        selectedDate={selectedDate}
        showAgenda={showAgenda}
        timezone={timezone}
        today={today}
        view={view}
      />
      {openedEvent ? (
        <Typography as="p" className="mt-s text-sm" role="status" variant="inherit">
          Selected event: {openedEvent}
        </Typography>
      ) : null}
    </div>
  );
}
