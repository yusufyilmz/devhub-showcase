"use client";

import { useEffect, useRef, useState } from "react";

import { accountPreferenceSession } from "@internal/runtime/storage";
import { useThemeStore } from "@internal/runtime/theme/provider";
import { cleanThemePreferences } from "@mystudio/ui/theme/appearance";

import { readAccountPreferencesAction } from "@/features/account/services/account-preferences-action";
import type { AccountPreferencesData } from "@/features/account/services/account-preferences-data";
import { readAccountTheme } from "@/features/account/utils/account-theme";

import { appConfig } from "../../../config";

type Theme = ReturnType<typeof useThemeStore.getState>;
// PATCH /api/account-preferences accepts up to 48 keys, including resets.
const preferenceBatchSize = 48;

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

/** Keep the hydrated theme and companion preferences in sync with the signed-in account. */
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
    let editRevision = 0;

    const reportError = (failed: boolean) => {
      if (!controller.signal.aborted) setSaveError(failed);
    };

    async function save() {
      if (writing || !accountId || !Object.keys(pending).length) return;
      const entries = Object.entries(pending);
      // A full activity history needs most of the 8 KB request. Flush earlier keys
      // first, then send activity alone even when a failed save is requeued.
      const batch = entries.slice(0, preferenceBatchSize);
      const activityIndex = batch.findIndex(([key]) => key === "activity:studio");
      if (activityIndex >= 0) batch.splice(Math.max(1, activityIndex));
      const patch = Object.fromEntries(batch);
      pending = Object.fromEntries(entries.slice(batch.length));
      writing = true;
      try {
        const response = await fetch(appConfig.routes.accountPreferencesApi, {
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
      editRevision++;
      pending = { ...pending, ...patch };
      save();
    }

    const hasChanges = () => writing || Object.keys(pending).length > 0;
    const canApply = () => !controller.signal.aborted && !hasChanges();

    function applyAccount(data: AccountPreferencesData) {
      accountId = data.accountId;
      applying = true;
      try {
        // Read browser preferences before the account overlay so later provider hydration cannot replace it.
        if (!useThemeStore.persist.hasHydrated()) useThemeStore.persist.rehydrate();
        accountPreferenceSession.load(data.preferences, data.accountId);
        const saved = readAccountTheme(data.preferences);
        const current = useThemeStore.getState();
        useThemeStore.setState({
          activeMode: saved.activeMode === undefined ? current.activeMode : saved.activeMode,
          themePreferences: cleanThemePreferences({
            ...current.themePreferences,
            ...saved.themePreferences,
          }),
        });
      } finally {
        applying = false;
      }
    }

    async function refresh() {
      if (refreshing || hasChanges()) return;
      refreshing = true;
      const revision = editRevision;
      try {
        const data = await readAccountPreferencesAction();
        if (revision !== editRevision || !canApply()) return;
        if (!data) {
          if (accountId) {
            accountId = undefined;
            accountPreferenceSession.load(undefined);
            useThemeStore.persist.rehydrate();
          }
          return;
        }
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
    window.addEventListener("studio-preferences-saved", onFocus);
    return () => {
      controller.abort();
      stopTheme();
      stopCompanion();
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("studio-preferences-saved", onFocus);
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
