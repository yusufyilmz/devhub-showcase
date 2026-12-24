"use client";

import { useEffect, useRef } from "react";

/**
 * Runs `refresh` when the visitor returns to the tab, the network comes back, and on a slow
 * interval while the tab is visible. Pass the app's re-read, such as `router.refresh`.
 */
export function useNotificationRefresh(refresh: () => void, intervalMs = 60_000) {
  const latest = useRef(refresh);
  latest.current = refresh;
  useEffect(() => {
    const run = () => {
      if (document.visibilityState === "visible") latest.current();
    };
    const timer = window.setInterval(run, intervalMs);
    window.addEventListener("focus", run);
    window.addEventListener("online", run);
    document.addEventListener("visibilitychange", run);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", run);
      window.removeEventListener("online", run);
      document.removeEventListener("visibilitychange", run);
    };
  }, [intervalMs]);
}
