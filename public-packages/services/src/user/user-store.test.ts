// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createUserStore } from "./user-store.ts";

const confirmed = { email: "ada@example.test", id: "owner", name: "Ada" };
const first = createUserStore({ name: "first-app", version: 2 });
const second = createUserStore({ name: "second-app", version: 2 });

const settle = () =>
  act(async () => {
    await Promise.resolve();
  });

describe("createUserStore", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    first.useUserStore.getState().clearUser();
    second.useUserStore.getState().clearUser();
    localStorage.clear();
  });

  it("never reads another app's data", async () => {
    first.useUserStore.getState().setUser(confirmed);

    await second.useUserStore.persist.rehydrate();

    expect(second.useUserStore.getState().user).toBeNull();
    expect(JSON.parse(localStorage.getItem("first-app:user-config") ?? "null")).toEqual({
      state: { user: confirmed },
      version: 2,
    });
    expect(localStorage.getItem("second-app:user-config")).toBeNull();
  });

  it("keeps only the display fields", () => {
    first.useUserStore.getState().setUser({ ...confirmed, role: "admin" } as typeof confirmed);

    expect(first.useUserStore.getState().user).toEqual(confirmed);
  });

  it("ignores malformed records and other versions", async () => {
    for (const record of [
      "{invalid-json",
      JSON.stringify({ state: { user: confirmed }, version: 1 }),
      JSON.stringify({ state: { user: { id: 7 } }, version: 2 }),
    ]) {
      localStorage.setItem("first-app:user-config", record);
      await first.useUserStore.persist.rehydrate();
      expect(first.useUserStore.getState().user).toBeNull();
    }
  });

  it("does not throw when browser storage is blocked", async () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });

    renderHook(() => first.useUserStorageSync(confirmed));
    await settle();

    expect(first.useUserStore.getState().user).toEqual(confirmed);
  });

  it("replaces the cached user when a different user signs in", async () => {
    first.useUserStore.getState().setUser({ id: "previous", name: "Previous" });

    renderHook(() => first.useUserStorageSync(confirmed));
    await settle();

    expect(first.useUserStore.getState().user).toEqual(confirmed);
    expect(localStorage.getItem("first-app:user-config")).not.toContain("previous");
  });

  it("leaves the cache untouched when the caller has no confirmed user", async () => {
    first.useUserStore.getState().setUser(confirmed);

    renderHook(() => first.useUserStorageSync(undefined));
    await settle();

    expect(first.useUserStore.getState().user).toEqual(confirmed);
  });

  it("drops a resolved rehydrate that belongs to an unmounted caller", async () => {
    let finish = () => {};
    vi.spyOn(first.useUserStore.persist, "rehydrate").mockImplementation(
      () =>
        new Promise((resolve) => {
          finish = () => resolve();
        }),
    );

    const { unmount } = renderHook(() => first.useUserStorageSync(confirmed));
    unmount();
    finish();
    await settle();

    expect(first.useUserStore.getState().user).toBeNull();
  });
});
