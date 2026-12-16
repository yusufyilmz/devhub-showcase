"use client";
import { useEffect, useState } from "react";

import { companionStorage } from "@shared/runtime/storage";

import { selectEvents } from "./events";
import type { CompanionEvent, CompanionFeed } from "./types";

function canInterrupt() {
  return (
    document.visibilityState === "visible" &&
    !document.querySelector('[role="dialog"]:not([hidden]), dialog[open]') &&
    // A submit button receives focus between pointerdown and click. Keep the
    // notice out of the way until focus leaves the form.
    !document.activeElement?.closest("form") &&
    !document.activeElement?.matches(
      'input, textarea, select, [contenteditable="true"], [role="textbox"]',
    )
  );
}

/** A host supplies an authoritative unread snapshot. Never persist notification text. */
export function useActivity(
  scope: string | undefined,
  feed: CompanionFeed | undefined,
  blocked: boolean,
) {
  const [events, setEvents] = useState<CompanionEvent[]>([]);
  const [state, setState] = useState({ read: [] as string[], until: 0 });
  const [now, setNow] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    if (!scope) return;
    const refresh = () => setState(companionStorage.readActivity(scope));
    refresh();
    let active = !document.hidden && (document.hasFocus() || !navigator.locks);
    let controller: AbortController | undefined;
    let next = 0;
    if (attempt > 0) setError(false);
    function tick() {
      const time = Date.now();
      const available = active && canInterrupt();
      setReady(available);
      if (!active || document.hidden) return;
      setNow((previous) => (!previous || time - previous >= 60000 ? time : previous));
      if (!feed || controller || time < next) return;
      const request = new AbortController();
      controller = request;
      feed(request.signal)
        .then((result) => {
          if (request.signal.aborted) return;
          setNow(Date.now());
          setEvents(result.scope === scope ? result.events : []);
          setError(false);
        })
        .catch(() => {
          if (!request.signal.aborted) {
            setEvents([]);
            setError(true);
          }
        })
        .finally(() => {
          if (controller === request) {
            controller = undefined;
            next = Date.now() + 60000;
          }
        });
    }
    function background() {
      active = false;
      setReady(false);
      setEvents([]);
      controller?.abort();
      controller = undefined;
    }
    function foreground() {
      active = true;
      next = 0;
      refresh();
      tick();
    }
    function visibility() {
      if (document.hidden) background();
      else foreground();
    }
    tick();
    const timer = window.setInterval(tick, 1000);
    window.addEventListener("focus", foreground);
    window.addEventListener("blur", background);
    window.addEventListener("online", foreground);
    window.addEventListener("storage", refresh);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("focusin", tick);
    return () => {
      controller?.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", foreground);
      window.removeEventListener("blur", background);
      window.removeEventListener("online", foreground);
      window.removeEventListener("storage", refresh);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("focusin", tick);
    };
  }, [attempt, scope, feed]);
  const { current, group, history } = selectEvents(events, state.read, now);
  const snoozed = state.until > now;
  const paused = !!scope && (!ready || snoozed || blocked);
  function update(ids: string[], until?: number) {
    if (!scope) return;
    const stored = companionStorage.readActivity(scope);
    const next = {
      read: [...new Set([...stored.read, ...ids])].slice(-100),
      until: until ?? stored.until,
    };
    companionStorage.writeActivity(scope, next);
    setState(next);
  }
  return {
    current: paused ? undefined : current,
    dismiss: () => update(group),
    error,
    history,
    paused,
    read: (id: string) => update([id]),
    retry: () => retry(attempt + 1),
    snooze: () => update([], snoozed ? 0 : Date.now() + 3600000),
    snoozed,
    unread: !!current,
  };
}
