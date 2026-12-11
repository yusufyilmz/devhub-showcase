import { useState } from "react";

import { Droplet, Plus } from "lucide-react";

import { Button } from "../actions/button";
import { StudioButton } from "../actions/studio-button";
import { Card } from "../cards/card";
import { Progress } from "../feedback/progress";
import { Agenda, type AgendaEntry } from "./agenda";
import { BoardCard } from "./board-card";
import { BoardColumn } from "./board-column";
import { type CalendarEvent, EventCalendar, type EventCalendarView } from "./event-calendar";
import { formatDate, longDay, parseDate, toIso } from "./event-calendar/dates";
import { SchedulingAvailabilityDay } from "./scheduling-availability-day";
import { SchedulingTimeWindow } from "./scheduling-time-window";
import { calendarEvents } from "./story-events";
import { TrainingWeekSelector } from "./training-week-selector";

const selected = "2026-12-09";
const today = "2026-12-06";
const timezone = "Europe/Madrid";
const noop = () => {};
const compactWidth = "w-full max-w-[375px]";

export function CalendarSpecimen({ initialView = "day" }: { initialView?: EventCalendarView }) {
  const [view, setView] = useState(initialView);
  const [selectedDate, setSelectedDate] = useState(selected);
  const [events, setEvents] = useState<CalendarEvent[]>(calendarEvents);

  return (
    <EventCalendar
      className={compactWidth}
      events={events}
      layout="compact"
      onAddEvent={noop}
      onNavigate={(direction) => {
        if (direction === "today") {
          setSelectedDate(today);
          return;
        }
        const amount = direction === "next" ? 1 : -1;
        const next = parseDate(selectedDate);
        if (view === "month") next.setUTCMonth(next.getUTCMonth() + amount, 1);
        else next.setUTCDate(next.getUTCDate() + (view === "week" ? 7 : 1) * amount);
        setSelectedDate(toIso(next));
      }}
      onOpenDay={() => setView("day")}
      onOpenEvent={noop}
      onSelectDate={setSelectedDate}
      onToggleEvent={(entry, completed) => {
        setEvents((current) =>
          current.map((event) => (event.id === entry.id ? { ...event, completed } : event)),
        );
      }}
      onViewChange={setView}
      selectedDate={selectedDate}
      timezone={timezone}
      today={today}
      view={view}
    />
  );
}

const booking = { meta: "Due Friday · 2 comments", title: "Confirm Friday booking" };

export function BoardPickupSpecimen() {
  const [focused, setFocused] = useState(false);
  const [moving, setMoving] = useState(false);

  return (
    <div className="grid justify-items-start gap-(--spacing-md)">
      <div className="flex flex-wrap gap-(--spacing-xs)">
        <Button onClick={() => setMoving(!moving)} size="sm" variant="outline">
          {moving ? "Drop card" : "Pick up card"}
        </Button>
        <Button
          onClick={() => (moving ? setMoving(false) : setFocused(!focused))}
          size="sm"
          variant="outline"
        >
          {moving ? "Cancel pickup" : focused ? "Clear focus" : "Show focus"}
        </Button>
      </div>
      <BoardCard
        {...booking}
        className={moving ? "opacity-60" : undefined}
        state={moving ? "moving" : focused ? "focused" : "default"}
      />
    </div>
  );
}

const morning = { endTime: "17:00", id: "morning", startTime: "09:00" };
const afternoon = { endTime: "17:00", id: "afternoon", startTime: "13:00" };

export function AvailabilitySpecimen({ initialError = false }: { initialError?: boolean }) {
  const [enabled, setEnabled] = useState(true);
  const [windows, setWindows] = useState([
    { ...morning, endTime: initialError ? "08:00" : morning.endTime },
  ]);

  function addWindow() {
    setWindows((current) => {
      const [first, second] = current;
      if (!first) return [morning];
      if (second) return current;
      if (first.id === afternoon.id) return [{ ...morning, endTime: "12:00" }, first];
      return [
        first.endTime === morning.endTime ? { ...first, endTime: "12:00" } : first,
        afternoon,
      ];
    });
  }

  return (
    <SchedulingAvailabilityDay
      className="max-w-[350px] border-b border-border"
      day="Monday"
      enabled={enabled}
      layout="compact"
      onAddWindow={windows.length < 2 ? addWindow : undefined}
      onEnabledChange={setEnabled}
      state={enabled ? (windows.length > 1 ? "split" : "available") : "unavailable"}
    >
      {windows.map((window, index) => {
        const invalid = Boolean(
          window.startTime && window.endTime && window.endTime <= window.startTime,
        );
        const edit = (values: Partial<typeof window>) => {
          setWindows((current) =>
            current.map((entry) => (entry.id === window.id ? { ...entry, ...values } : entry)),
          );
        };
        return (
          <SchedulingTimeWindow
            endLabel={`End time ${index + 1}`}
            endTime={window.endTime}
            invalidField="end"
            key={window.id}
            onEndTimeChange={(endTime) => edit({ endTime })}
            onRemove={() =>
              setWindows((current) => current.filter((entry) => entry.id !== window.id))
            }
            onStartTimeChange={(startTime) => edit({ startTime })}
            removeLabel={`Remove window ${index + 1}`}
            startLabel={`Start time ${index + 1}`}
            startTime={window.startTime}
            state={invalid ? "invalid" : "default"}
            validationMessage={invalid ? "End time must be after start time." : undefined}
          />
        );
      })}
    </SchedulingAvailabilityDay>
  );
}

function FitnessStatus() {
  const [water, setWater] = useState(0.75);
  return (
    <>
      <Card className="p-(--spacing-md)" interaction="static">
        <div className="grid gap-(--spacing-sm)">
          <div className="flex items-center justify-between gap-(--spacing-sm)">
            <h3 className="text-sm text-muted-foreground">Daily progress</h3>
            <p className="font-semibold text-xl">15%</p>
          </div>
          <Progress className="w-full" label="Daily progress" value={15} />
          <p className="text-sm text-muted-foreground">2 of 13 tasks complete · 0 skipped</p>
          <p className="text-xs text-muted-foreground">Includes individual workout sets.</p>
        </div>
      </Card>
      <Card className="p-(--spacing-md)" interaction="static">
        <div className="grid gap-(--spacing-sm)">
          <h3 className="flex items-center gap-(--spacing-xs) font-medium text-sm">
            <Droplet aria-hidden className="size-4 text-primary" />
            Hydration
          </h3>
          <p className="text-muted-foreground text-sm">
            <strong className="font-semibold text-foreground text-xl">{water} L</strong> of 2 L
          </p>
          <Progress
            aria-valuetext={`${water} litres of 2 litres`}
            className="w-full [&>span]:transition-none"
            label="Hydration"
            value={(water / 2) * 100}
          />
          <StudioButton
            onClick={() => setWater((current) => current + 0.25)}
            size="sm"
            startIcon={<Plus aria-hidden />}
          >
            Log 250 ml
          </StudioButton>
        </div>
      </Card>
    </>
  );
}

const dayEntries: AgendaEntry[] = calendarEvents
  .filter((event) => event.date === selected)
  .map((event: CalendarEvent) => ({
    completable: event.completed !== undefined,
    detail: event.description,
    id: event.id,
    time: event.time ?? "Anytime",
    title: event.title,
  }));
const agendaEntries: AgendaEntry[] = [
  ...dayEntries.slice(0, 3),
  {
    detail: "Shared with the team",
    id: "notes",
    state: "completed",
    time: "16:00",
    title: "Send project notes",
  },
  ...dayEntries.slice(3),
];

const plans = ["Done", "Leg day", "Upper body", "Rest", "Full body", "Walk", "Rest"];
const trainingWeek = plans.map((plan, index) => {
  const iso = `2026-12-${String(index + 7).padStart(2, "0")}`;
  return {
    date: String(index + 7),
    plan,
    title: longDay(iso),
    weekday: formatDate(iso, { weekday: "short" }),
  };
});

export function ThemeSpecimens() {
  const [index, setIndex] = useState(1);
  const day = trainingWeek[index];
  return (
    <div className="grid max-w-[770px] gap-(--spacing-lg)">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,21rem),1fr))] items-start gap-(--spacing-lg)">
        <CalendarSpecimen initialView="month" />
        <Agenda
          className={compactWidth}
          date={longDay(selected)}
          entries={agendaEntries}
          layout="compact"
          onNewEvent={noop}
          onOpenEntry={noop}
          onViewCalendar={noop}
          timezone={timezone}
          title="Agenda"
        />
        <BoardColumn onAddCard={noop} title="Doing">
          <BoardCard {...booking} className="w-full" />
          <BoardCard className="w-full" meta="Due Monday · 1 comment" title="Review availability" />
        </BoardColumn>
        <AvailabilitySpecimen initialError />
      </div>
      <div className="grid max-w-[680px] grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] items-start gap-(--spacing-md)">
        <FitnessStatus />
      </div>
      {day ? (
        <TrainingWeekSelector
          className={compactWidth}
          days={trainingWeek}
          description={day.plan}
          eyebrow="Training week"
          onSelect={setIndex}
          selectedIndex={index}
          size="compact"
          title={day.title}
        />
      ) : null}
    </div>
  );
}
