// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { createThemeStore } from "./theme-store";

const studio = { storageKey: "first:theme", version: 2 };
const market = { storageKey: "second:theme", version: 5 };

const save = () => vi.fn(async (..._args: unknown[]) => {});
const flush = () => new Promise((resolve) => setTimeout(resolve));
const record = (key: string) => JSON.parse(localStorage.getItem(key) ?? "null");

describe("createThemeStore", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("saves each host's choices under its own key and version", () => {
    const first = createThemeStore(studio);
    const second = createThemeStore(market);

    first.setState({ activeMode: "dark", themePreferences: { font: "serif" } });
    second.setState({ activeMode: "light" });

    expect(record(studio.storageKey)).toEqual({
      state: { activeMode: "dark", themePreferences: { font: "serif" } },
      version: 2,
    });
    expect(record(market.storageKey)).toEqual({
      state: { activeMode: "light", themePreferences: {} },
      version: 5,
    });
  });

  it("reads saved choices once on hydrate, cleaned, and again on reload", () => {
    localStorage.setItem(
      studio.storageKey,
      JSON.stringify({
        state: { activeMode: "noon", themePreferences: { font: "comic", radius: "circle" } },
        version: 2,
      }),
    );
    const store = createThemeStore(studio);
    expect(store.getState()).toEqual({ activeMode: null, themePreferences: {} });

    store.hydrate();
    expect(store.getState()).toEqual({ activeMode: null, themePreferences: { radius: "pill" } });

    localStorage.removeItem(studio.storageKey);
    store.hydrate();
    expect(store.getState().themePreferences).toEqual({ radius: "pill" });
    store.reload();
    expect(store.getState()).toEqual({ activeMode: null, themePreferences: {} });
  });

  it("ignores a record written with another version", () => {
    createThemeStore(studio).setState({ activeMode: "dark" });
    const next = createThemeStore({ ...studio, version: 3 });

    next.hydrate();

    expect(next.getState().activeMode).toBeNull();
  });

  it("tells subscribers the new and previous settings until they stop", () => {
    const store = createThemeStore(studio);
    const listener = vi.fn();
    const stop = store.subscribe(listener);

    store.setState({ activeMode: "dark" });
    stop();
    store.setState({ activeMode: "light" });

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0]?.[0]).toMatchObject({ activeMode: "dark" });
    expect(listener.mock.calls[0]?.[1]).toMatchObject({ activeMode: null });
  });

  it("keeps working when browser storage is blocked", () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    const store = createThemeStore(studio);

    store.hydrate();
    store.setState({ activeMode: "dark" });
    store.reload();

    expect(store.getState().activeMode).toBeNull();
  });

  describe("account sync", () => {
    it("shows account values over guest choices without saving them to the browser", () => {
      const store = createThemeStore(studio);
      store.setState({ activeMode: "light", themePreferences: { brand: "aqua", font: "serif" } });

      store.connectAccount({
        save: save(),
        values: { activeMode: null, themePreferences: { brand: null, radius: "pill" } },
      });

      expect(store.getState()).toEqual({
        activeMode: null,
        themePreferences: { font: "serif", radius: "pill" },
      });
      expect(record(studio.storageKey).state.activeMode).toBe("light");
    });

    it("sends the changed keys and the full settings, and nothing for account values", async () => {
      const store = createThemeStore(studio);
      const send = save();
      store.connectAccount({ save: send, values: { themePreferences: { font: "serif" } } });
      expect(send).not.toHaveBeenCalled();

      store.setState({ themePreferences: { radius: "pill" } });
      await flush();

      expect(send).toHaveBeenCalledExactlyOnceWith(
        { themePreferences: { font: null, radius: "pill" } },
        { activeMode: null, themePreferences: { radius: "pill" } },
      );
      expect(record(studio.storageKey)).toBeNull();
    });

    it("sends one save at a time and combines the changes made meanwhile", async () => {
      const store = createThemeStore(studio);
      const first = Promise.withResolvers<void>();
      const send = vi.fn(async (..._args: unknown[]) => {});
      send.mockReturnValueOnce(first.promise);
      const connection = store.connectAccount({ save: send, values: { themePreferences: {} } });

      store.setState({ activeMode: "dark" });
      store.setState({ themePreferences: { font: "serif" } });
      store.setState({ themePreferences: { font: "mono" } });
      expect(send).toHaveBeenCalledTimes(1);
      expect(connection.pending()).toBe(true);
      expect(store.getSyncStatus()).toBe("saving");
      first.resolve();
      await flush();

      expect(send).toHaveBeenCalledTimes(2);
      expect(send.mock.calls[1]?.[0]).toEqual({ themePreferences: { font: "mono" } });
      expect(connection.pending()).toBe(false);
      expect(store.getSyncStatus()).toBe("idle");
    });

    it("keeps a failed change, reports it and retries on focus", async () => {
      const store = createThemeStore(studio);
      const send = vi.fn(async (..._args: unknown[]) => {});
      send.mockRejectedValueOnce(new Error("offline"));
      const status = vi.fn();
      store.subscribeSync(status);
      const connection = store.connectAccount({ save: send, values: { themePreferences: {} } });

      store.setState({ activeMode: "dark" });
      await flush();
      expect(store.getSyncStatus()).toBe("error");
      expect(connection.pending()).toBe(true);

      window.dispatchEvent(new Event("focus"));
      await flush();

      expect(send).toHaveBeenCalledTimes(2);
      expect(send.mock.calls[1]?.[0]).toEqual({ activeMode: "dark", themePreferences: {} });
      expect(store.getSyncStatus()).toBe("idle");
      expect(status).toHaveBeenCalled();
    });

    it("applies newer account values only when nothing is waiting to be saved", async () => {
      const store = createThemeStore(studio);
      const send = vi.fn(async (..._args: unknown[]) => {});
      send.mockRejectedValueOnce(new Error("offline"));
      const connection = store.connectAccount({ save: send, values: { themePreferences: {} } });
      store.setState({ activeMode: "dark" });
      await flush();

      connection.apply({ activeMode: "light", themePreferences: {} });
      expect(store.getState().activeMode).toBe("dark");

      connection.retry();
      await flush();
      connection.apply({ activeMode: "light", themePreferences: {} });
      expect(store.getState().activeMode).toBe("light");
    });

    it("ignores reload while connected and restores guest choices on disconnect", () => {
      const store = createThemeStore(studio);
      store.setState({ activeMode: "light", themePreferences: { font: "serif" } });
      const connection = store.connectAccount({
        save: save(),
        values: { activeMode: "dark", themePreferences: { radius: "pill" } },
      });

      store.reload();
      expect(store.getState().activeMode).toBe("dark");

      connection.disconnect();
      expect(store.getState()).toEqual({
        activeMode: "light",
        themePreferences: { font: "serif" },
      });
    });

    it("never shows or sends one account's choices to the next one", async () => {
      const store = createThemeStore(studio);
      const firstSave = vi.fn(async (..._args: unknown[]) => {
        throw new Error("offline");
      });
      const secondSave = save();
      store.connectAccount({
        save: firstSave,
        values: { themePreferences: { brand: "aqua" } },
      });
      store.setState({ themePreferences: { brand: "aqua", radius: "pill" } });
      await flush();

      const second = store.connectAccount({ save: secondSave, values: { themePreferences: {} } });
      window.dispatchEvent(new Event("focus"));
      await flush();

      expect(store.getState()).toEqual({ activeMode: null, themePreferences: {} });
      expect(store.getSyncStatus()).toBe("idle");
      expect(second.pending()).toBe(false);
      expect(secondSave).not.toHaveBeenCalled();
      expect(firstSave).toHaveBeenCalledTimes(1);
    });
  });
});
