"use client";
import { useEffect, useMemo, useRef, useState } from "react";

import { accountPreferenceSession } from "./account-preference-session";
import { companionStorage } from "./companion-storage";
import { selectEvents } from "./events";
import type { AgentCompanionProps, CompanionEvent, CompanionFeed } from "./types";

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

// A Web Lock hands presentation to the next focused tab, including during
// fast switches where the old tab has not yet finished releasing its feed.
function usePresenter(scope: string | undefined) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!scope) return;
    let release: (() => void) | undefined;
    function leave() {
      release?.();
      release = undefined;
      setActive(false);
    }
    function enter() {
      if (document.hidden || release) return;
      const controller = new AbortController();
      const done = Promise.withResolvers<void>();
      release = () => {
        controller.abort();
        done.resolve();
      };
      if (!navigator.locks) {
        setActive(true);
        return;
      }
      navigator.locks
        .request(`companion:${scope}`, { signal: controller.signal }, async () => {
          if (controller.signal.aborted) return;
          setActive(true);
          await done.promise;
        })
        .catch(() => {
          if (!controller.signal.aborted) setActive(document.hasFocus());
        });
    }
    function visibility() {
      if (document.hidden) leave();
      else if (document.hasFocus() || !navigator.locks) enter();
    }
    visibility();
    window.addEventListener("focus", enter);
    window.addEventListener("blur", leave);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      release?.();
      window.removeEventListener("focus", enter);
      window.removeEventListener("blur", leave);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [scope]);
  return active;
}

function useFeed(scope: string | undefined, feed: CompanionFeed | undefined, active: boolean) {
  const [latest, setLatest] = useState<CompanionEvent[]>([]);
  const [older, setOlder] = useState<CompanionEvent[]>([]);
  const [receivedAt, setReceivedAt] = useState(0);
  const [cursor, setCursor] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const load = useRef<(cursor?: string) => void>(() => {});
  const failed = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!active || !feed) {
      reset();
      setLoading(false);
      return;
    }
    let controller: AbortController | undefined;
    function reset() {
      setLatest([]);
      setOlder([]);
      setCursor(undefined);
    }
    function fetchPage(after?: string) {
      if (!feed || controller || document.hidden) return;
      const request = new AbortController();
      controller = request;
      setLoading(true);
      feed(request.signal, after)
        .then((result) => {
          if (request.signal.aborted) return;
          setError(false);
          if (result.scope !== scope) return reset();
          setReceivedAt(Date.now());
          if (after) setOlder((previous) => [...previous, ...result.events]);
          else {
            setLatest(result.events);
            setOlder([]);
          }
          setCursor(result.cursor);
        })
        .catch(() => {
          if (request.signal.aborted) return;
          failed.current = after;
          if (!after) reset();
          setError(true);
        })
        .finally(() => {
          if (request.signal.aborted) return;
          controller = undefined;
          setLoading(false);
        });
    }
    load.current = fetchPage;
    const refresh = () => fetchPage();
    refresh();
    const timer = window.setInterval(() => {
      if (!document.querySelector('[role="dialog"]:not([hidden])')) refresh();
    }, 60000);
    window.addEventListener("online", refresh);
    return () => {
      load.current = () => {};
      controller?.abort();
      window.clearInterval(timer);
      window.removeEventListener("online", refresh);
    };
  }, [active, feed, scope]);
  return {
    error,
    latest,
    loading,
    more: cursor ? () => load.current(cursor) : undefined,
    older,
    receivedAt,
    retry: () => load.current(failed.current),
  };
}

function useAnnouncement(scope: string | undefined, event: CompanionEvent | undefined) {
  const id = event?.id;
  const announce = useMemo(
    () => !!scope && !!id && !companionStorage.announced(scope).includes(id),
    [scope, id],
  );
  useEffect(() => {
    if (scope && id && announce) companionStorage.markAnnounced(scope, id);
  }, [announce, id, scope]);
  return event && { ...event, announce: announce && event.announce !== false };
}

/** A host supplies an authoritative unread snapshot. Never persist notification text. */
export function useActivity(
  recipient: string | undefined,
  feed: CompanionFeed | undefined,
  blocked: boolean,
  agent: AgentCompanionProps["agent"],
) {
  // Keep existing Studio keys while isolating other hosts on the same origin.
  const scope = recipient && agent !== "studio" ? `${agent}:${recipient}` : recipient;
  const active = usePresenter(scope);
  const { latest, older, receivedAt, ...pagination } = useFeed(recipient, feed, active);
  // selectEvents keeps the last copy of an ID when feed pages overlap.
  const events = useMemo(() => [...older, ...latest], [older, latest]);
  const [state, setState] = useState({ read: [] as string[], until: 0 });
  const [clock, setClock] = useState(0);
  const now = Math.max(clock, receivedAt);
  const nextChange = useMemo(() => {
    const changes = events.flatMap((event) => [event.occurredAt, event.expiresAt ?? 0]);
    return Math.min(...[state.until, ...changes].filter((time) => time > now));
  }, [events, now, state.until]);
  useEffect(() => {
    if (!active || !Number.isFinite(nextChange)) return;
    const timer = window.setTimeout(
      () => setClock(Date.now()),
      Math.min(2147483647, Math.max(0, nextChange - Date.now())),
    );
    return () => window.clearTimeout(timer);
  }, [active, nextChange]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!scope || !active) return;
    const refresh = () => {
      setClock(Date.now());
      setState(companionStorage.readActivity(scope));
    };
    const tick = () => setReady(canInterrupt());
    refresh();
    tick();
    const timer = window.setInterval(tick, 1000);
    const stop = accountPreferenceSession.subscribe(refresh);
    window.addEventListener("storage", refresh);
    document.addEventListener("focusin", tick);
    return () => {
      stop();
      window.clearInterval(timer);
      window.removeEventListener("storage", refresh);
      document.removeEventListener("focusin", tick);
    };
  }, [active, scope]);
  // Browsing history must not add old alerts to the bounded dismissal list.
  const { current, group, history: recent } = selectEvents(latest, state.read, now);
  const history = older.length ? selectEvents(events, [], now).history : recent;
  const snoozed = state.until > now;
  const paused = !!scope && (!active || !ready || snoozed || blocked);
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
    ...pagination,
    current: useAnnouncement(scope, paused ? undefined : current),
    dismiss: () => update(group),
    history,
    paused,
    read: (id: string) => update([id]),
    snooze: () => update([], snoozed ? 0 : Date.now() + 3600000),
    snoozed,
    unread: !!current,
  };
}
