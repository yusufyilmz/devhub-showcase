"use client";

import { useEffect, useId, useMemo, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { Button } from "@mystudio/ui/button";

import { type FitnessPushDevice, fitnessPushDevice, type PushState } from "../../lib/fitness/push";

export function FitnessPush({ accountId }: { accountId: string }) {
  const device = useMemo(() => fitnessPushDevice(accountId), [accountId]);
  return <FitnessPushSettings device={device} key={accountId} />;
}

export function FitnessPushSettings({ device }: { device: FitnessPushDevice }) {
  const copy = useMessages().fitness.push;
  const heading = useId();
  const [state, setState] = useState<PushState | "loading" | "failed">("loading");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<"sent" | "testFailed">();
  useEffect(() => {
    let active = true;
    device.check().then(
      (value) => {
        if (active) setState(value);
      },
      () => {
        if (active) setState("failed");
      },
    );
    return () => {
      active = false;
    };
  }, [device]);
  async function run(action: keyof FitnessPushDevice) {
    if (busy) return;
    setBusy(true);
    setFeedback(undefined);
    try {
      setState(await device[action]());
      if (action === "test") setFeedback("sent");
    } catch {
      if (action === "test") setFeedback("testFailed");
      else setState("failed");
    } finally {
      setBusy(false);
    }
  }
  const enabled = state === "on" || state === "paused";
  return (
    <section
      aria-labelledby={heading}
      className="grid min-w-0 gap-sm rounded-lg border border-border bg-card p-md"
    >
      <h2 className="font-semibold" id={heading}>
        {copy.title}
      </h2>
      <p className="text-sm text-muted-foreground" role={state === "failed" ? "alert" : "status"}>
        {copy[state]}
      </p>
      {(enabled || state === "off") && <p className="text-sm text-muted-foreground">{copy.hint}</p>}
      <div className="flex flex-wrap gap-sm empty:hidden">
        {state === "off" && (
          <Button disabled={busy} onClick={() => run("enable")} type="button">
            {copy.enable}
          </Button>
        )}
        {state === "on" && (
          <Button disabled={busy} onClick={() => run("test")} type="button">
            {copy.test}
          </Button>
        )}
        {enabled && (
          <Button disabled={busy} onClick={() => run("disable")} type="button" variant="outline">
            {copy.disable}
          </Button>
        )}
        {(state === "failed" || state === "blocked") && (
          <Button disabled={busy} onClick={() => run("check")} type="button" variant="outline">
            {copy.retry}
          </Button>
        )}
      </div>
      {feedback && (
        <p className="text-sm" role={feedback === "sent" ? "status" : "alert"}>
          {copy[feedback]}
        </p>
      )}
    </section>
  );
}
