"use client";

import { useEffect, useRef, useState } from "react";

import { accountPreferenceSession, cleanThemePreferences } from "@shared/runtime/storage";
import { useThemeStore } from "@shared/runtime/user";

import { readAccountPreferencesAction } from "./account-preferences-action";
import type { AccountPreferencesData } from "./account-preferences-data";

function themeValues(values: Record<string, unknown>) {
  const mode = values.mode;
  return {
    activeMode: mode === "light" || mode === "dark" || mode === "system" ? mode : null,
    themePreferences: cleanThemePreferences(
      Object.fromEntries(
        Object.entries(values)
          .filter(([key]) => key.startsWith("theme:"))
          .map(([key, value]) => [key.slice(6), value]),
      ),
    ),
  } as const;
}

type Theme = ReturnType<typeof useThemeStore.getState>;
function themePatch(next: Theme, previous: Theme) {
  const patch: Record<string, unknown> = {};
  if (next.activeMode !== previous.activeMode) patch.mode = next.activeMode;
  for (const key of new Set([
    ...Object.keys(previous.themePreferences),
    ...Object.keys(next.themePreferences),
  ])) {
    const name = key as keyof typeof next.themePreferences;
    if (next.themePreferences[name] !== previous.themePreferences[name])
      patch[`theme:${key}`] = next.themePreferences[name] ?? null;
  }
  return patch;
}

/** `initial` is read on the server with the page, so saved values apply before the first paint. */
export function AccountPreferences({ initial }: { initial?: AccountPreferencesData | null }) {
  const [saveError, setSaveError] = useState(false);
  const seed = useRef(initial);
  useEffect(() => {
    const controller = new AbortController();
    let accountId: string | undefined;
    let pending: Record<string, unknown> = {};
    let writing = false;
    let refreshing = false;
    let applying = false;

    const reportError = (failed: boolean) => {
      if (!controller.signal.aborted) setSaveError(failed);
    };

    async function save() {
      if (writing || !accountId || !Object.keys(pending).length) return;
      const patch = pending;
      pending = {};
      writing = true;
      try {
        const response = await fetch("/api/account-preferences", {
          body: JSON.stringify({ accountId, preferences: patch }),
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          method: "PATCH",
        });
        if (!response.ok) throw new Error("Preferences were not saved");
        reportError(false);
      } catch {
        pending = { ...patch, ...pending };
        reportError(true);
        return;
      } finally {
        writing = false;
      }
      save();
    }

    function queue(patch: Record<string, unknown>) {
      pending = { ...pending, ...patch };
      save();
    }

    const hasChanges = () => writing || Object.keys(pending).length > 0;
    const canApply = () => !controller.signal.aborted && !hasChanges();

    function applyAccount(data: AccountPreferencesData) {
      accountId = data.accountId;
      applying = true;
      try {
        accountPreferenceSession.load(data.preferences);
        // Merge, don't replace: a choice saved only on this browser must survive a page change.
        const saved = themeValues(data.preferences);
        const current = useThemeStore.getState();
        useThemeStore.setState({
          activeMode: saved.activeMode ?? current.activeMode,
          themePreferences: { ...current.themePreferences, ...saved.themePreferences },
        });
      } finally {
        applying = false;
      }
    }

    async function refresh() {
      if (refreshing || hasChanges()) return;
      refreshing = true;
      try {
        const data = await readAccountPreferencesAction();
        if (!data || !canApply()) return;
        applyAccount(data);
      } catch {
        // Guest preferences stay available if the account cannot be read.
      } finally {
        refreshing = false;
      }
    }

    if (seed.current && canApply()) applyAccount(seed.current);

    const stopCompanion = accountPreferenceSession.onChange(queue);
    const stopTheme = useThemeStore.subscribe((next, previous) => {
      if (!accountId || applying) return;
      const patch = themePatch(next, previous);
      if (Object.keys(patch).length) queue(patch);
    });

    function onFocus() {
      if (Object.keys(pending).length) save();
      else refresh();
    }
    refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      controller.abort();
      stopTheme();
      stopCompanion();
      window.removeEventListener("focus", onFocus);
      if (accountId) {
        accountPreferenceSession.load(undefined);
        useThemeStore.persist.rehydrate();
      }
    };
  }, []);

  return saveError ? (
    <p role="status">Account preferences could not sync. Return to this tab to retry.</p>
  ) : null;
}
