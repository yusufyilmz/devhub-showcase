"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true });
  return () => observer.disconnect();
}

/** Reads a document-root attribute and follows its changes. Server renders see no value. */
export function useRootAttribute(name: string) {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.getAttribute(name) ?? undefined,
    () => undefined,
  );
}
