import { useState } from "react";

import { ChevronRight, Droplet, Plus, Utensils } from "lucide-react";

import { Button } from "../actions/button";
import { Card } from "../cards/card";
import { SortableList } from "../editors/sortable-list";
import { Progress } from "../feedback/progress";
import { Dialog, DialogContent, DialogTrigger } from "../overlays/dialog";
import { Typography } from "../typography/typography";
import { Agenda, type AgendaEntry } from "./agenda";
import { SchedulingAvailabilityDay, SchedulingTimeWindow } from "./availability-schedule";
import { BoardCard, BoardColumn } from "./board";
import { type CalendarEvent, EventCalendar, type EventCalendarView } from "./event-calendar";
import { formatDate, longDay, parseDate, toIso } from "./event-calendar/dates";
import { calendarEvents } from "./story-events";
import { WeekSelector } from "./week-selector";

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
const availability = { meta: "Due Monday · 1 comment", title: "Review availability" };

export function BoardReorderSpecimen() {
  const [cards, setCards] = useState([
    { ...booking, id: "booking" },
    { ...availability, id: "availability" },
  ]);
  return (
    <div className="flex flex-wrap items-start gap-lg">
      <BoardColumn
        onAddCard={() =>
          setCards((current) => [
            ...current,
            {
              id: String(current.length),
              meta: "No due date",
              title: `Task ${current.length + 1}`,
            },
          ])
        }
        title="Doing"
      >
        {cards.map(({ id, ...card }) => (
          <BoardCard {...card} key={id} />
        ))}
      </BoardColumn>
      <div className="w-full max-w-md">
        <SortableList
          items={cards.map(({ id, title }) => ({ id, label: title }))}
          label="Card order"
          onChange={(ids) => {
            const byId = new Map(cards.map((card) => [card.id, card]));
            setCards(ids.flatMap((id) => byId.get(id) ?? []));
          }}
        />
      </div>
    </div>
  );
}

export function BoardPickupSpecimen() {
  const [focused, setFocused] = useState(false);
  const [moving, setMoving] = useState(false);

  return (
    <div className="grid justify-items-start gap-md">
      <div className="flex flex-wrap gap-xs">
        <Button
          onClick={() => {
            if (moving) setFocused(false);
            setMoving(!moving);
          }}
          size="sm"
          variant="outline"
        >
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
      <BoardCard {...booking} state={moving ? "moving" : focused ? "focused" : "default"} />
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

const fitnessCard = "w-full max-w-[330px] gap-sm rounded-2xl border-border p-md shadow-sm";
const fitnessBody = "text-[0.9375rem] leading-[1.8] text-muted-foreground";
const metric = "text-2xl font-semibold leading-[1.8125rem] tracking-tight text-foreground";

export function FitnessStatus() {
  const [water, setWater] = useState(0.75);
  return (
    <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,20.625rem),1fr))] items-start gap-md">
      <Card className={fitnessCard} interaction="static" layout="custom">
        <div className="flex flex-wrap items-center justify-between gap-s">
          <Typography as="h3" color="muted" variant="small" weight="medium">
            Daily progress
          </Typography>
          <Typography as="p" className={metric} variant="inherit">
            15%
          </Typography>
        </div>
        <Progress className="w-full bg-muted" label="Daily progress" value={15} />
        <Typography as="p" className={fitnessBody} variant="inherit">
          2 of 13 tasks complete · 0 skipped
        </Typography>
        <Typography as="p" color="muted" variant="small">
          Includes individual workout sets.
        </Typography>
      </Card>
      <Card className={fitnessCard} interaction="static" layout="custom">
        <Typography
          as="h3"
          className="flex items-center gap-s font-semibold leading-5"
          variant="inherit"
        >
          <Droplet aria-hidden className="size-4.5 text-primary" />
          Hydration
        </Typography>
        <Typography as="p" className={fitnessBody} variant="inherit">
          <strong className={metric}>{water} L</strong> of 2 L
        </Typography>
        <Progress
          aria-valuetext={`${water} litres of 2 litres`}
          className="w-full bg-muted [&>span]:transition-none"
          label="Hydration"
          value={(water / 2) * 100}
        />
        <Button
          onClick={() => setWater((current) => current + 0.25)}
          presentation="expressive"
          size="md"
          startIcon={<Plus aria-hidden />}
        >
          Log 250 ml
        </Button>
      </Card>
      <Card className={fitnessCard} interaction="static" layout="custom">
        <div className="flex flex-wrap items-center justify-between gap-s text-sm font-medium leading-normal text-muted-foreground">
          <span className="flex items-center gap-s">
            <Utensils aria-hidden className="size-4 text-primary" />
            Next meal
          </span>
          <time className="font-mono" dateTime="13:00">
            13:00
          </time>
        </div>
        <Typography as="h3" className="text-[1.1875rem] font-semibold leading-6" variant="inherit">
          Chicken &amp; quinoa bowl
        </Typography>
        <Typography as="p" className={fitnessBody} variant="inherit">
          Chicken, quinoa, mixed greens and lemon dressing.
        </Typography>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="my-px self-start"
              endIcon={<ChevronRight aria-hidden />}
              presentation="expressive"
              size="md"
              variant="subtle"
            >
              View lunch
            </Button>
          </DialogTrigger>
          <DialogContent description="Lunch · 13:00" title="Chicken &amp; quinoa bowl">
            Chicken, quinoa, mixed greens and lemon dressing.
          </DialogContent>
        </Dialog>
      </Card>
    </div>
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
    <div className="grid min-w-0 max-w-[770px] grid-cols-1 gap-lg">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,21rem),1fr))] items-start gap-lg">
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
          <BoardCard {...availability} className="w-full" />
        </BoardColumn>
        <AvailabilitySpecimen initialError />
      </div>
      <FitnessStatus />
      {day ? (
        <WeekSelector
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
