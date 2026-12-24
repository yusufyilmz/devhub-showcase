// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { localStorageBase, versionedStorage } from "./browser-storage.ts";

describe("browser storage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("returns empty values instead of throwing when storage is blocked", () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });

    expect(localStorageBase.getItem("app:key")).toBeNull();
    expect(localStorageBase.readJSON("app:key")).toBeNull();
    expect(localStorageBase.setItem("app:key", "value")).toBe(false);
    expect(() => localStorageBase.writeJSON("app:key", {})).not.toThrow();
    expect(() => localStorageBase.removeItem("app:key")).not.toThrow();
  });

  it("restores only records written with the version the host passes", () => {
    const current = versionedStorage<{ count: number }>(localStorageBase, "app:record", 2);
    current.storage.setItem(current.name, { state: { count: 1 }, version: 2 });

    expect(current.storage.getItem(current.name)).toEqual({ state: { count: 1 }, version: 2 });
    const next = versionedStorage(localStorageBase, "app:record", 3);
    expect(next.storage.getItem(next.name)).toBeNull();
  });
});
