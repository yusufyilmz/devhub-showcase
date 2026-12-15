/** One owner-provided snapshot per user intent. Keep the saved revision and UI state outside history. */
type Gesture = { kind: "text" | "slider"; target: string; field: string; gesture: string };
export type DraftHistory<T> = {
  readonly past: readonly T[];
  readonly present: T;
  readonly future: readonly T[];
  readonly limit: number;
  readonly gesture?: Gesture;
};

export function createHistory<T>(present: T, limit = 50): DraftHistory<T> {
  if (!Number.isSafeInteger(limit) || limit < 1)
    throw new RangeError("Expected a positive history limit");
  return { future: [], limit, past: [], present };
}

export function recordChange<T>(
  current: DraftHistory<T>,
  next: T,
  gesture?: Gesture,
): DraftHistory<T> {
  if (Object.is(current.present, next)) return current;
  const previous = current.gesture;
  const merge =
    gesture &&
    previous &&
    gesture.kind === previous.kind &&
    gesture.target === previous.target &&
    gesture.field === previous.field &&
    gesture.gesture === previous.gesture;
  const past = merge ? current.past : [...current.past, current.present].slice(-current.limit);
  return { future: [], gesture, limit: current.limit, past, present: next };
}

export function undo<T>(history: DraftHistory<T>): DraftHistory<T> {
  const { past, present, future, limit } = history;
  if (!past.length) return history;
  return {
    future: [present, ...future],
    limit,
    past: past.slice(0, -1),
    present: past.at(-1) as T,
  };
}
export function redo<T>(history: DraftHistory<T>): DraftHistory<T> {
  const { past, present, future, limit } = history;
  if (!future.length) return history;
  return { future: future.slice(1), limit, past: [...past, present], present: future[0] as T };
}
