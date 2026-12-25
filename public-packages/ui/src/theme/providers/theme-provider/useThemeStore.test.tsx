// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createThemeStore } from "./theme-store";
import { useThemeAccount } from "./useThemeStore";

const options = { storageKey: "app:theme", version: 1 };
const account = (id: string, font: "serif" | "mono", save = vi.fn(async () => {})) => ({
  id,
  save,
  values: { themePreferences: { font } },
});

describe("useThemeAccount", () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("follows the account and restores guest choices after sign-out", () => {
    const store = createThemeStore(options);
    store.setState({ themePreferences: { radius: "pill" } });
    const hook = renderHook(({ value }) => useThemeAccount(store, value), {
      initialProps: { value: account("a", "serif") as ReturnType<typeof account> | null },
    });
    expect(store.getState().themePreferences).toEqual({ font: "serif", radius: "pill" });

    hook.rerender({ value: account("a", "mono") });
    expect(store.getState().themePreferences).toEqual({ font: "mono", radius: "pill" });

    hook.rerender({ value: null });
    expect(store.getState().themePreferences).toEqual({ radius: "pill" });
  });

  it("reports a failed save and saves with the latest callback on retry", async () => {
    const store = createThemeStore(options);
    const failing = vi.fn(async () => Promise.reject(new Error("offline")));
    const working = vi.fn(async () => {});
    const hook = renderHook(({ value }) => useThemeAccount(store, value), {
      initialProps: { value: account("a", "serif", failing) },
    });

    await act(async () => store.setState({ activeMode: "dark" }));
    expect(hook.result.current.status).toBe("error");

    hook.rerender({ value: account("a", "serif", working) });
    await act(async () => hook.result.current.retry());

    expect(working).toHaveBeenCalledOnce();
    expect(hook.result.current.status).toBe("idle");
  });
});
