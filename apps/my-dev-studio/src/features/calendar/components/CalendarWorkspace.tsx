"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import type { z } from "zod";

import { useMessages } from "@internal/config/i18n/react";
import { calendarRange } from "@internal/lib/services/calendar";
import type { taskMutation } from "@internal/lib/services/studio-calendar";
import type { CalendarItem, TaskDraft } from "@internal/types";
import { dateKey, dateLabel, shiftDate } from "@internal/utils/date";
import { AgendaEntry } from "@mydevstudio/ui/agenda";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Dialog, DialogContent } from "@mydevstudio/ui/dialog";
import {
  type CalendarEvent,
  EventCalendar,
  type EventCalendarView,
} from "@mydevstudio/ui/event-calendar";
import { Label } from "@mydevstudio/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@mydevstudio/ui/select";

import type { CalendarData, StudioTask } from "@/features/calendar/types/contracts";

import { DayTasks } from "./DayTasks";
import { TaskForm } from "./TaskForm";

type Mutation = z.infer<typeof taskMutation>;
type Filter = "all" | CalendarItem["source"];

const googleMessages: Record<string, string> = {
  connected: "Google connected.",
  denied: "Google access was declined. You can connect again any time.",
  disconnected: "Google disconnected.",
  failed: "Google couldn’t connect. Try again and allow access to Calendar and Tasks.",
  removed:
    "Google was disconnected from this browser. You can remove its access in your Google Account.",
};

function subscribeTimeZone() {
  return () => {};
}

function useCalendarData(accountId: string, date: string, timeZone: string) {
  const [version, setVersion] = useState(0);
  const { from, to } = calendarRange(date);
  const query = new URLSearchParams({ from, timeZone, to }).toString();
  const requestKey = `${query}:${version}`;
  const [result, setResult] = useState<{
    key: string;
    query?: string;
    data?: CalendarData;
    error?: string;
  }>();

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`/studio/calendar/data?${query}`, {
          cache: "no-store",
          headers: { "x-calendar-account": accountId },
          signal: controller.signal,
        });
        const body = await response.json();
        if (!controller.signal.aborted) {
          setResult(
            response.ok
              ? { data: body, key: requestKey, query }
              : { error: body.error, key: requestKey },
          );
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ error: "Couldn’t load your calendar. Try refreshing.", key: requestKey });
        }
      }
    }
    load();
    return () => controller.abort();
  }, [accountId, query, requestKey]);

  return {
    connection: result?.data?.connection,
    data: result?.query === query ? result.data : undefined,
    error: result?.key === requestKey ? result.error : undefined,
    loading: result?.key !== requestKey,
    refresh: () => setVersion((current) => current + 1),
  };
}

function GoogleConnection({
  configured,
  state,
}: {
  configured: boolean;
  state?: CalendarData["connection"];
}) {
  if (!configured) {
    return (
      <span className="text-sm text-muted-foreground">
        Google integration is unavailable on this deployment.
      </span>
    );
  }
  if (!state) return null;
  if (state === "connected") {
    return (
      <form
        action="/studio/calendar/google/disconnect"
        className="flex flex-wrap items-center gap-2"
        method="post"
      >
        <span className="text-sm font-medium text-muted-foreground">Google connected</span>
        <Button size="sm" type="submit" variant="ghost">
          Disconnect Google
        </Button>
      </form>
    );
  }
  return (
    <form action="/studio/calendar/google/connect" method="post">
      <Button size="sm" type="submit" variant="outline">
        {state === "expired" ? "Reconnect Google" : "Connect Google Calendar"}
      </Button>
    </form>
  );
}

export function CalendarWorkspace({
  accountId,
  googleConfigured,
  googleNotice,
  initialDate,
}: {
  accountId: string;
  googleConfigured: boolean;
  googleNotice?: string;
  initialDate: string;
}) {
  const timeZone = useSyncExternalStore(
    subscribeTimeZone,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => "UTC",
  );
  const today = timeZone === "UTC" ? initialDate : dateKey(timeZone);
  const { inlineTasks } = useMessages().calendar;
  const [selectedDate, setSelectedDate] = useState<string>();
  const date = selectedDate ?? today;
  const { connection, data, error, loading, refresh } = useCalendarData(accountId, date, timeZone);
  const [view, setView] = useState<EventCalendarView>("month");
  const [filter, setFilter] = useState<Filter>("all");
  const [editor, setEditor] = useState<{ date: string; task?: StudioTask }>();
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const editTrigger = useRef<HTMLElement | null>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const [message, setMessage] = useState("");
  const [failure, setFailure] = useState("");

  const items = useMemo(
    () =>
      [...(data?.tasks ?? []), ...(data?.items ?? [])].filter(
        (item) => filter === "all" || filter === item.source,
      ),
    [data, filter],
  );

  function navigate(direction: "next" | "previous" | "today") {
    if (direction === "today") {
      setSelectedDate(today);
      return;
    }
    const step = direction === "next" ? 1 : -1;
    if (view === "month") {
      const first = new Date(`${date.slice(0, 7)}-01T00:00:00Z`);
      first.setUTCMonth(first.getUTCMonth() + step);
      setSelectedDate(first.toISOString().slice(0, 10));
      return;
    }
    setSelectedDate(shiftDate(date, view === "week" ? step * 7 : step));
  }

  function openEditor(task?: StudioTask, day = date) {
    setFailure("");
    const active = document.activeElement;
    editTrigger.current = active instanceof HTMLElement && active !== document.body ? active : null;
    setEditor({ date: task?.date ?? day, task });
  }

  async function mutate(task: Mutation, success: string, targetDate?: string) {
    if (saving.current) return false;
    saving.current = true;
    setBusy(true);
    setFailure("");
    setMessage("");
    try {
      const response = await fetch("/studio/calendar/data", {
        body: JSON.stringify(task),
        headers: { "Content-Type": "application/json", "x-calendar-account": accountId },
        method: "POST",
      });
      if (!response.ok) {
        const { error } = await response.json();
        setFailure(error ?? "Couldn’t save the task. Try again.");
        return false;
      }
      if (targetDate) setSelectedDate(targetDate);
      if (task.action === "create") setFilter("all");
      // The deleted task's button can remain mounted until the calendar refresh finishes.
      if (task.action === "delete") editTrigger.current = null;
      setEditor(undefined);
      setMessage(success);
      refresh();
      return true;
    } catch {
      setFailure("Couldn’t save the task. Try again.");
      return false;
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

  function saveTask(draft: TaskDraft) {
    const task = editor?.task;
    if (task) {
      mutate(
        { action: "update", draft, id: task.id, revision: task.revision },
        "Task updated.",
        draft.date,
      );
    } else {
      mutate({ action: "create", draft }, "Task added.", draft.date);
    }
  }

  function removeTask(task: StudioTask) {
    if (window.confirm(`Delete “${task.title}”?`)) {
      mutate({ action: "delete", id: task.id, revision: task.revision }, "Task deleted.");
    }
  }

  function moveTask(event: CalendarEvent, to: string, hour?: number | null) {
    const task = data?.tasks.find((item) => calendarEventId(item) === event.id);
    if (!task || task.completed) return;
    const time =
      hour === undefined
        ? task.time
        : hour === null
          ? undefined
          : `${String(hour).padStart(2, "0")}:00`;
    if (task.date === to && task.time === time) return;
    const draft: TaskDraft = {
      completed: task.completed ?? false,
      date: to,
      description: task.description ?? "",
      time: time ?? null,
      title: task.title,
    };
    mutate({ action: "update", draft, id: task.id, revision: task.revision }, "Task moved.", to);
  }

  const notice =
    googleNotice && Object.hasOwn(googleMessages, googleNotice) ? googleMessages[googleNotice] : "";
  const currentItems = items
    .filter((item) => item.date === date)
    .sort((a, b) => (a.time ?? "99:99").localeCompare(b.time ?? "99:99"));

  return (
    <main
      className="studio mx-auto grid w-full max-w-[90rem] gap-5 px-4 py-6 sm:gap-6 sm:px-8 sm:py-9"
      id="admin-content"
    >
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div className="grid gap-1.5">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">My Calendar</h1>
          <p className="text-sm text-muted-foreground">
            Plan your day with Studio tasks, Google events, and Google Tasks.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button href="/studio/fitness" size="sm" variant="outline">
            {inlineTasks.fitness}
          </Button>
          <GoogleConnection configured={googleConfigured} state={connection} />
          <Button disabled={busy} onClick={() => openEditor()} ref={addButton} type="button">
            Add task
          </Button>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Label htmlFor="calendar-source">Show</Label>
          <Select onValueChange={(value) => setFilter(value as Filter)} value={filter}>
            <SelectTrigger aria-label="Calendar source" id="calendar-source">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sources</SelectItem>
              <SelectItem value="studio">Studio tasks</SelectItem>
              <SelectItem value="google-calendar">Google Calendar</SelectItem>
              <SelectItem value="google-tasks">Google Tasks</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button disabled={loading} onClick={refresh} size="sm" type="button" variant="outline">
          {loading ? "Refreshing…" : "Refresh calendar"}
        </Button>
      </div>
      {(message || notice) && (
        <p className="text-sm text-muted-foreground" role="status">
          {message || notice}
        </p>
      )}
      {(error || Boolean(data?.warnings.length)) && (
        <div
          className="grid gap-1 rounded-lg border border-border bg-card p-3 text-sm text-foreground"
          role="alert"
        >
          {error ? <p>{error}</p> : data?.warnings.map((warning) => <p key={warning}>{warning}</p>)}
        </div>
      )}
      {!editor && <TaskError message={failure} />}
      <TaskEditor
        busy={busy}
        draft={editor}
        failure={failure}
        onClose={() => setEditor(undefined)}
        onDelete={removeTask}
        onRestoreFocus={() =>
          (editTrigger.current?.isConnected ? editTrigger.current : addButton.current)?.focus()
        }
        onSave={saveTask}
      />

      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <EventCalendar
          aria-label={`${view[0]?.toUpperCase()}${view.slice(1)} calendar`}
          canMoveEvent={(event) => event.id.startsWith("studio:") && !event.completed}
          events={items.map(toCalendarEvent)}
          onMoveEvent={busy ? undefined : moveTask}
          onNavigate={navigate}
          onSelectDate={setSelectedDate}
          onViewChange={setView}
          selectedDate={date}
          showAgenda={false}
          today={today}
          view={view}
        />
        <div className="grid min-w-0 gap-md">
          <SelectedDay
            busy={busy}
            date={date}
            error={error}
            items={currentItems}
            loading={loading}
            onAdd={() => openEditor()}
            onEdit={openEditor}
            tasks={data?.tasks}
          />
          {data && (filter === "all" || filter === "studio") && (
            <details className="rounded-lg border border-border bg-card p-md">
              <summary className="cursor-pointer font-semibold">{inlineTasks.toggle}</summary>
              <fieldset className="mt-md min-w-0" disabled={busy || loading}>
                <DayTasks
                  date={date}
                  key={date}
                  mutate={(change) => mutate(change, "")}
                  tasks={data.tasks}
                />
              </fieldset>
            </details>
          )}
        </div>
      </div>
    </main>
  );
}

function TaskError({ message }: { message: string }) {
  return message ? (
    <p className="text-sm text-destructive" role="alert">
      {message}
    </p>
  ) : null;
}

function TaskEditor({
  busy,
  draft,
  failure,
  onClose,
  onDelete,
  onRestoreFocus,
  onSave,
}: {
  busy: boolean;
  draft?: { date: string; task?: StudioTask };
  failure: string;
  onClose: () => void;
  onDelete: (task: StudioTask) => void;
  onRestoreFocus: () => void;
  onSave: (draft: TaskDraft) => void;
}) {
  const task = draft?.task;
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
      open={Boolean(draft)}
    >
      {draft && (
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onRestoreFocus();
          }}
          title={task ? "Edit task" : "Add task"}
        >
          <TaskError message={failure} />
          <TaskForm
            busy={busy}
            date={draft.date}
            onCancel={onClose}
            onSubmit={onSave}
            task={task}
          />
          {task && (
            <Button
              className="justify-self-start"
              disabled={busy}
              onClick={() => onDelete(task)}
              size="sm"
              type="button"
              variant="destructive"
            >
              Delete task
            </Button>
          )}
        </DialogContent>
      )}
    </Dialog>
  );
}

function SelectedDay({
  busy,
  date,
  error,
  items,
  loading,
  onAdd,
  onEdit,
  tasks,
}: {
  busy: boolean;
  date: string;
  error?: string;
  items: readonly CalendarItem[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (task: StudioTask) => void;
  tasks?: StudioTask[];
}) {
  const { sources } = useMessages().calendar.agendaItem;
  return (
    <Card className="grid min-w-0 gap-4 p-3 sm:p-5" interaction="static" layout="custom">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="grid gap-1">
          <h2 className="text-lg font-semibold">Day agenda</h2>
          <time className="text-sm text-muted-foreground" dateTime={date}>
            {dateLabel(date)}
          </time>
        </div>
        <Button disabled={busy} onClick={onAdd} size="sm" type="button" variant="outline">
          Add task for this day
        </Button>
      </header>
      <section aria-label={`Agenda for ${dateLabel(date)}`}>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {loading
              ? "Loading items…"
              : error
                ? "Calendar data is unavailable."
                : "No items for this day."}
          </p>
        ) : (
          <ul className="grid gap-xs">
            {items.map((item) => {
              const task =
                item.source === "studio" && tasks?.find((candidate) => candidate.id === item.id);
              const link = item.href ? URL.parse(item.href) : null;
              const source = item.sourceLabel || sources[item.source];
              return (
                <li className="grid gap-xs" key={calendarEventId(item)}>
                  <AgendaEntry
                    detail={item.description ? `${source} · ${item.description}` : source}
                    showCompletion={false}
                    state={item.completed ? "completed" : "pending"}
                    time={item.time ?? "Anytime"}
                    title={item.title}
                  />
                  {task ? (
                    <Button
                      aria-label={`Edit ${task.title}`}
                      className="justify-self-start"
                      disabled={busy}
                      onClick={() => onEdit(task)}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      Edit task
                    </Button>
                  ) : link?.protocol === "https:" ? (
                    <Button
                      className="justify-self-start"
                      href={link.href}
                      rel="noopener noreferrer"
                      size="sm"
                      target="_blank"
                      variant="outline"
                    >
                      Open {item.title}
                    </Button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </Card>
  );
}

function calendarEventId(item: CalendarItem) {
  return `${item.source}:${item.id}`;
}

function toCalendarEvent(item: CalendarItem): CalendarEvent {
  return {
    completed: item.completed,
    date: item.date,
    description: item.description,
    hour: item.time ? Number(item.time.slice(0, 2)) : undefined,
    id: calendarEventId(item),
    time: item.time,
    title: item.title,
  };
}
