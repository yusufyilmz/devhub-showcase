import { beforeEach, describe, expect, it } from "vitest";

import { storage } from "../storage/local-storage";
import { themeStorage } from "./theme-storage";
import { useThemeStore } from "./theme-store";

describe("browser theme store", () => {
  beforeEach(() => {
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
    localStorage.clear();
  });

  it("persists the theme and restores only valid fields", async () => {
    useThemeStore.getState().setActiveMode("dark");
    useThemeStore.getState().setThemePreferences({ border: "invalid", spacing: "spacious" });

    expect(JSON.parse(localStorage.getItem(themeStorage.name) ?? "null")).toEqual({
      state: { activeMode: "dark", themePreferences: { spacing: "spacious" } },
      version: storage.version,
    });

    await useThemeStore.persist.rehydrate();
    expect(useThemeStore.getState().activeMode).toBe("dark");
  });

  it("ignores records with an unsupported version", async () => {
    localStorage.setItem(
      themeStorage.name,
      JSON.stringify({
        state: { activeMode: "dark", themePreferences: { brand: "cyan" } },
        version: 1,
      }),
    );

    await useThemeStore.persist.rehydrate();
    expect(useThemeStore.getState().activeMode).toBeNull();
    expect(useThemeStore.getState().themePreferences).toEqual({});
  });
});
