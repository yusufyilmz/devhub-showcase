// @vitest-environment jsdom

import { act, cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { companionStorage } from "@internal/assistant/companion";
import { accountPreferenceSession } from "@internal/runtime/storage";
import { useThemeStore } from "@internal/runtime/theme/provider";
import { effectOptions } from "@mystudio/ui/theme/appearance";

import { AccountPreferences } from "@/features/account/components/AccountPreferences";
import { readAccountPreferencesAction } from "@/features/account/services/account-preferences-action";

import type { AccountPreferencesData } from "../services/account-preferences-data";

const accountId = "11111111-1111-4111-8111-111111111111";
const saved = {
  accountId,
  preferences: { "layout:studio": { x: 1, y: 0 }, mode: "dark", "theme:font": "serif" },
};

vi.mock("@/features/account/services/account-preferences-action", () => ({
  readAccountPreferencesAction: vi.fn(async () => saved),
}));

describe("Studio account preference sync", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
    localStorage.clear();
  });

  it("applies server-rendered values immediately", async () => {
    render(<AccountPreferences initial={saved} />);
    expect(useThemeStore.getState().activeMode).toBe("dark");
    expect(useThemeStore.getState().themePreferences).toEqual({ font: "serif" });
    expect(companionStorage.readLayout("studio")).toMatchObject({ x: 1, y: 0 });
  });

  it("saves a full reset of effects and appearance within the request limit", async () => {
    const preferences = {
      ...saved.preferences,
      ...Object.fromEntries(
        Object.entries(effectOptions).map(([key, choices]) => [`theme:${key}`, choices[0]]),
      ),
      "theme:effect-intensity": "expressive",
      "theme:spacing": "compact",
    };
    const requests: Record<string, unknown>[] = [];
    vi.stubGlobal("fetch", async (_url: string, options: RequestInit) => {
      const body = JSON.parse(String(options.body));
      requests.push(body.preferences);
      return Response.json({ saved: true });
    });
    render(<AccountPreferences initial={{ accountId, preferences }} />);
    await act(async () => useThemeStore.setState({ themePreferences: {} }));
    expect(requests.every((patch) => Object.keys(patch).length <= 48)).toBe(true);
    const resets = Object.keys(preferences).filter((key) => key.startsWith("theme:"));
    expect(Object.assign({}, ...requests)).toEqual(
      Object.fromEntries(resets.map((key) => [key, null])),
    );
  });

  it.each(["activity", "theme"])(
    "retries %s separately from other pending preferences",
    async (first) => {
      const activity = {
        read: Array.from({ length: 100 }, (_, i) => String(i).padStart(64, "0")),
        until: 0,
        updatedAt: Date.now(),
      };
      const requests: Record<string, unknown>[] = [];
      vi.stubGlobal("fetch", async (_url: string, options: RequestInit) => {
        requests.push(JSON.parse(String(options.body)).preferences);
        return new Response(null, { status: requests.length === 1 ? 503 : 200 });
      });

      const view = render(<AccountPreferences initial={{ accountId, preferences: {} }} />);
      await act(async () => {
        if (first === "activity") accountPreferenceSession.update("activity:studio", activity);
        useThemeStore.getState().setActiveMode("light");
        if (first === "theme") accountPreferenceSession.update("activity:studio", activity);
      });
      expect(view.getByRole("status")).toBeTruthy();
      await act(async () => {
        window.dispatchEvent(new Event("focus"));
      });
      expect(view.queryByRole("status")).toBeNull();
      expect(requests.slice(1)).toEqual(
        expect.arrayContaining([{ "activity:studio": activity }, { mode: "light" }]),
      );
    },
  );

  it("keeps a theme change when an older refresh finishes after the save", async () => {
    const refresh = Promise.withResolvers<AccountPreferencesData>();
    vi.mocked(readAccountPreferencesAction).mockReturnValueOnce(refresh.promise);
    const patch = vi.fn(async () => Response.json({ saved: true }));
    vi.stubGlobal("fetch", patch);

    render(<AccountPreferences initial={saved} />);
    await act(async () => useThemeStore.getState().setActiveMode("light"));
    expect(patch).toHaveBeenCalledOnce();

    await act(async () => refresh.resolve(saved));
    expect(useThemeStore.getState().activeMode).toBe("light");
  });

  it("honors an account reset even when the browser has an older preference", () => {
    useThemeStore.setState({
      activeMode: "light",
      themePreferences: { brand: "aqua", font: "serif" },
    });
    render(
      <AccountPreferences
        initial={{ accountId, preferences: { mode: null, "theme:brand": null } }}
      />,
    );
    expect(useThemeStore.getState().activeMode).toBeNull();
    expect(useThemeStore.getState().themePreferences).toEqual({ font: "serif" });
  });

  it("loads account values and saves only the fields changed by the user", async () => {
    const patch = vi.fn();
    vi.stubGlobal("fetch", async (_url: string, options: RequestInit) => {
      patch(JSON.parse(String(options.body)));
      return Response.json({ saved: true });
    });
    render(<AccountPreferences />);
    await waitFor(() => expect(useThemeStore.getState().activeMode).toBe("dark"));
    expect(useThemeStore.getState().themePreferences).toEqual({ font: "serif" });
    expect(companionStorage.readLayout("studio")).toMatchObject({ x: 1, y: 0 });
    useThemeStore.getState().setActiveMode("light");
    companionStorage.writeLayout("studio", { size: 100, x: 0.5, y: 0 });
    await waitFor(() => expect(patch).toHaveBeenCalledTimes(2));
    expect(patch).toHaveBeenNthCalledWith(1, { accountId, preferences: { mode: "light" } });
    expect(patch).toHaveBeenNthCalledWith(2, {
      accountId,
      preferences: { "layout:studio": { size: 100, x: 0.5, y: 0 } },
    });
  });
});
