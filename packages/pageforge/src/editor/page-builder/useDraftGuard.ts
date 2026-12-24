"use client";

import { useEffect, useState } from "react";

/** Enable editing after hydration and warn before leaving a modified draft. */
export function useDraftGuard(unsaved: boolean) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);
  return ready;
}
