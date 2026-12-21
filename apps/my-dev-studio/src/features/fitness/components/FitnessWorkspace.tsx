"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { format } from "@internal/config/i18n";
import { useMessages } from "@internal/config/i18n/react";
import type { Day, FitnessChange, Reminder } from "@internal/lib/services/fitness";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { Notifications } from "@mydevstudio/ui/notifications";
import { Reminders } from "@mydevstudio/ui/sections/planning";
import { Switch } from "@mydevstudio/ui/switch";

import { FitnessDay } from "./FitnessDay";

type Save = (change: FitnessChange) => Promise<boolean>;
type Props = { accountId: string; children?: ReactNode; request?: typeof fetch };

function ReminderSchedule({ day, pending, save }: { day: Day; pending: boolean; save: Save }) {
  const copy = useMessages().fitness.workspace;
  const empty: Reminder = {
    enabled: false,
    id: "new",
    recurrence: "daily",
    time: "09:00",
    title: copy.water,
  };
  const [enabled, setEnabled] = useState(day.enabled);
  const [rows, setRows] = useState(day.reminders.length ? day.reminders : [empty]);
  return (
    <details className="min-w-0 rounded-lg border border-border bg-card p-md">
      <summary className="cursor-pointer font-semibold">{copy.reminders}</summary>
      <div className="mt-md grid min-w-0 gap-md">
        <Label className="flex items-center gap-sm" unstyled>
          <Switch
            aria-label={copy.enable}
            checked={enabled}
            disabled={pending}
            onCheckedChange={setEnabled}
          />
          {copy.enable}
        </Label>
        <Reminders
          description={copy.intro}
          labels={{
            enabled: (title) => format(copy.toggle, { title }),
            name: copy.name,
            recurrence: copy.repeat,
            saveFailed: copy.failed,
            time: copy.time,
          }}
          onChange={(id, patch) =>
            setRows((items) =>
              items.map((item) =>
                item.id !== id
                  ? item
                  : {
                      ...item,
                      ...patch,
                      recurrence:
                        patch.recurrence === "weekends" ||
                        patch.recurrence === "weekdays" ||
                        patch.recurrence === "daily"
                          ? patch.recurrence
                          : item.recurrence,
                    },
              ),
            )
          }
          onSave={async () => {
            if (!(await save({ action: "reminders", enabled, reminders: rows })))
              throw new Error("Save failed");
          }}
          recurrenceOptions={["daily", "weekdays", "weekends"].map((value) => ({
            label: copy[value as Reminder["recurrence"]],
            value,
          }))}
          reminders={rows}
          saveLabel={copy.save}
          saving={pending}
          scheduleLabel={copy.schedule}
          title={copy.hydration}
        />
        {rows.length < 50 && !rows.some((row) => row.id === "new") && (
          <Button
            className="justify-self-start"
            disabled={pending}
            onClick={() => setRows((items) => [...items, empty])}
            type="button"
            variant="outline"
          >
            {copy.add}
          </Button>
        )}
      </div>
    </details>
  );
}

export function FitnessWorkspace(props: Props) {
  const [version, refresh] = useState(0);
  return (
    <AccountSchedule
      {...props}
      key={`${props.accountId}:${version}`}
      reload={() => refresh((n) => n + 1)}
    />
  );
}

function AccountSchedule({
  accountId,
  children,
  request = fetch,
  reload,
}: Props & { reload: () => void }) {
  const text = useMessages().fitness.workspace;
  const [day, setDay] = useState<Day>();
  const [latest, setLatest] = useState<Day>();
  const stale = day && latest && (day.revision < latest.revision || latest.date !== day.date);
  const [selectedId, select] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [message, setNotice] = useState<"login" | "conflict" | "failed" | "error" | "saved">();
  const notice = stale ? "conflict" : message;
  const [loading, setLoading] = useState(true);

  const [pending, setPending] = useState(false);
  const writing = useRef(false);
  useEffect(() => {
    const controller = new AbortController();
    const active = () => !controller.signal.aborted && !writing.current;
    async function readDay() {
      const response = await request("/studio/fitness/data", {
        cache: "no-store",
        headers: { "x-fitness-account": accountId },
        signal: controller.signal,
      });
      if (response.status === 401) return null;
      if (!response.ok) throw new Error();
      const result: Day = await response.json();
      return result;
    }
    function receive(result: Day | null, background: boolean) {
      if (!result) {
        setDay(undefined);
        setNotice("login");
      } else if (background) {
        setLatest(result);
      } else {
        setDay(result);
      }
    }
    async function load(background = false) {
      if (!active()) return;
      try {
        const result = await readDay();
        if (!active()) return;
        receive(result, background);
      } catch {
        if (active() && !background) setNotice("error");
      } finally {
        if (active() && !background) setLoading(false);
      }
    }
    load();
    const timer = setInterval(() => {
      if (!document.hidden) load(true);
    }, 60000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [accountId, request]);

  async function save(change: FitnessChange) {
    if (!day || writing.current || loading || stale) return false;
    writing.current = true;
    setPending(true);
    setNotice(undefined);
    try {
      const response = await request("/studio/fitness/data", {
        body: JSON.stringify({ change, date: day.date, revision: day.revision }),
        headers: { "Content-Type": "application/json", "x-fitness-account": accountId },
        method: "POST",
      });
      if (response.status === 401) {
        setDay(undefined);
        setNotice("login");
        return false;
      }
      if (response.status === 409) {
        setNotice("conflict");
        return false;
      }
      if (!response.ok) throw new Error();
      setDay(await response.json());
      setNotice("saved");
      return true;
    } catch {
      setNotice("failed");
      return false;
    } finally {
      writing.current = false;
      setPending(false);
    }
  }

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-4xl gap-lg px-md py-xl">
      <header className="flex flex-wrap items-center justify-between gap-md">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{text.title}</h1>
          {day && (
            <p className="mt-xs text-sm text-muted-foreground">
              <time dateTime={day.date}>{day.date}</time> · {day.timezone}
            </p>
          )}
        </div>
        <div className="flex items-center gap-sm">
          {day && (
            <Notifications
              items={(!stale && latest?.revision === day.revision
                ? latest.notices
                : day.notices
              ).map((row) => ({ ...row, read: seen.includes(row.id) }))}
              label={text.bell}
              onItemClick={(id) => {
                setSeen((previous) => [...previous, id]);
                if (day.activities.some((activity) => activity.id === id)) select(id);
              }}
            />
          )}
          <Button href="/studio/calendar" size="sm" variant="outline">
            {text.calendar}
          </Button>
        </div>
      </header>
      {loading && <p role="status">{text.loading}</p>}
      {notice && (
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <p
            className={
              notice === "saved" ? "text-sm text-muted-foreground" : "text-sm text-destructive"
            }
            role={notice === "saved" ? "status" : "alert"}
          >
            {text[notice]}
          </p>
          {notice === "login" ? (
            <Button href="/login">{text.signIn}</Button>
          ) : (
            notice !== "saved" && (
              <Button
                disabled={loading || pending}
                onClick={reload}
                type="button"
                variant="outline"
              >
                {text.retry}
              </Button>
            )
          )}
        </div>
      )}
      {day && (
        <>
          <FitnessDay
            activities={day.activities}
            onSelect={select}
            pending={pending}
            save={save}
            selectedId={selectedId}
          />
          <ReminderSchedule
            day={day}
            key={JSON.stringify([day.reminders, day.enabled])}
            pending={pending}
            save={save}
          />
          {children}
        </>
      )}
    </div>
  );
}
