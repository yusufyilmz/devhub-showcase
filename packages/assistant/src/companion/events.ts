import type { CompanionEvent } from "./types";

/** Keep individual records available even when a whole topic shares a bubble. */
export function selectEvents(
  events: readonly CompanionEvent[],
  read: readonly string[],
  now: number,
) {
  const history = Array.from(
    new Map(
      events
        .filter(
          (event) => event.occurredAt <= now && (event.expiresAt ?? Number.POSITIVE_INFINITY) > now,
        )
        .map((event) => [event.id, event]),
    ).values(),
  ).sort((a, b) => b.occurredAt - a.occurredAt);
  const unread = history
    .filter((event) => !read.includes(event.id))
    .sort((a, b) => b.priority - a.priority);
  const current = unread[0];
  return {
    current,
    group: unread.filter((event) => event.category === current?.category).map((event) => event.id),
    history,
  };
}
