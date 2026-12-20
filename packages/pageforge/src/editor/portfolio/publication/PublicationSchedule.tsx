"use client";
import { useEffect, useState } from "react";

import { PublicationSchedule as Schedule } from "@mydevstudio/ui/portfolio";

import { scheduledInstant } from "./schedule-time";
import type { PublicationScheduleProps, PublicationScheduleRecord } from "./types";

export function PublicationSchedule({
  revision,
  reviewing,
  blocked,
  scheduling,
  onScheduled,
}: PublicationScheduleProps) {
  const [records, setRecords] = useState<PublicationScheduleRecord[]>([]);
  const [local, setLocal] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    let active = true;
    scheduling
      .load()
      .then((value) => {
        if (active) {
          setRecords(value);
          setReady(true);
        }
      })
      .catch(() => {
        if (active) setError("Could not read schedule status. Refresh before scheduling.");
      });
    return () => {
      active = false;
    };
  }, [scheduling]);
  async function refresh() {
    setRecords(await scheduling.load());
    setReady(true);
  }
  async function change(id?: string) {
    setBusy(true);
    setError("");
    try {
      if (id) await scheduling.cancel(id);
      else {
        const instant = scheduledInstant(local);
        if (!instant) throw new Error("Choose a valid local date and time.");
        await scheduling.create(instant, timezone, revision);
        onScheduled();
        setLocal("");
      }
      await refresh();
    } catch (reason) {
      setReady(false);
      setError(
        reason instanceof Error
          ? reason.message
          : "Schedule could not be verified. Refresh before retrying.",
      );
    } finally {
      setBusy(false);
    }
  }
  const instant = scheduledInstant(local);
  const reload = async () => {
    setBusy(true);
    setError("");
    try {
      await refresh();
    } catch {
      setReady(false);
      setError("Could not read schedule status.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <Schedule
      busy={busy}
      confirmDisabled={blocked || busy || !ready || !instant}
      error={error}
      instant={instant}
      local={local}
      onCancel={change}
      onConfirm={() => change()}
      onLocalChange={setLocal}
      onRefresh={reload}
      records={records.map((job) => ({ ...job, cancellable: job.state === "pending" }))}
      reviewing={reviewing}
      revision={revision}
      timezone={timezone}
    />
  );
}
