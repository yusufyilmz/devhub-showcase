// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useBrowserOnline } from "./useBrowserOnline";
import { useNotificationRefresh } from "./useNotificationRefresh";

describe("notification hooks", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("refreshes on return, reconnect and interval, only while visible", () => {
    vi.useFakeTimers();
    const refresh = vi.fn();
    const hook = renderHook(() => useNotificationRefresh(refresh, 1000));

    window.dispatchEvent(new Event("focus"));
    window.dispatchEvent(new Event("online"));
    vi.advanceTimersByTime(1000);
    expect(refresh).toHaveBeenCalledTimes(3);

    vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    window.dispatchEvent(new Event("focus"));
    expect(refresh).toHaveBeenCalledTimes(3);

    hook.unmount();
    vi.restoreAllMocks();
    window.dispatchEvent(new Event("focus"));
    expect(refresh).toHaveBeenCalledTimes(3);
  });

  it("reports the browser's connectivity", () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    expect(renderHook(() => useBrowserOnline()).result.current).toBe(false);
  });
});
