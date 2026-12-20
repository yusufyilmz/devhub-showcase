"use client";

import { useSyncExternalStore } from "react";

import type { PageForgeDevice, PageForgeSectionNode } from "@internal/types/page";

// Match the public visibility classes. A hidden panel must not be selectable by
// its tab, accordion trigger, index link or carousel navigation after a resize.
function subscribe(notify: () => void) {
  const queries = ["(min-width: 48rem)", "(min-width: 64rem)"].map((query) =>
    window.matchMedia(query),
  );
  for (const query of queries) query.addEventListener("change", notify);
  return () => {
    for (const query of queries) query.removeEventListener("change", notify);
  };
}
function currentDevice(): PageForgeDevice {
  if (window.matchMedia("(min-width: 64rem)").matches) return "desktop";
  if (window.matchMedia("(min-width: 48rem)").matches) return "tablet";
  return "phone";
}
const unknownDevice = () => undefined;
const skip = () => () => {};

export function useVisibleEntries<T extends { visibility?: PageForgeSectionNode["visibility"] }>(
  entries: readonly T[],
) {
  const responsive = entries.some(({ visibility }) => visibility);
  const device = useSyncExternalStore(
    responsive ? subscribe : skip,
    responsive ? currentDevice : unknownDevice,
    unknownDevice,
  );
  return entries.filter(({ visibility }) =>
    device ? visibility?.[device] !== false : !Object.values(visibility ?? {}).includes(false),
  );
}
