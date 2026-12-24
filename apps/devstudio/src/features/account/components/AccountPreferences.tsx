"use client";

import { useEffect, useRef, useState } from "react";

import { accountPreferenceSession } from "@internal/assistant/companion";
import type { ThemeOverrides } from "@mystudio/ui/theme/document";
import { type ThemeAccountConnection, useThemeSync } from "@mystudio/ui/theme/provider";

import { readAccountPreferencesAction } from "@/features/account/services/account-preferences-action";
import type { AccountPreferencesData } from "@/features/account/services/account-preferences-data";
import { themeStore } from "@/features/account/theme-store";
import { readAccountTheme } from "@/features/account/utils/account-theme";

import { appConfig } from "../../../config";

// PATCH /api/account-preferences accepts up to 48 keys, including resets.
const preferenceBatchSize = 48;

function themePatch({ activeMode, themePreferences }: ThemeOverrides) {
  return {
    ...(activeMode !== undefined && { mode: activeMode }),
    ...Object.fromEntries(
      Object.entries(themePreferences).map(([key, value]) => [`theme:${key}`, value]),
    ),
  };
}

async function patchPreferences(accountId: string, preferences: Record<string, unknown>) {
  const response = await fetch(appConfig.routes.accountPreferencesApi, {
    body: JSON.stringify({ accountId, preferences }),
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    method: "PATCH",
  });
  if (!response.ok) throw new Error("Preferences were not saved");
}

async function saveTheme(accountId: string, change: ThemeOverrides) {
  const entries = Object.entries(themePatch(change));
  for (let index = 0; index < entries.length; index += preferenceBatchSize)
    await patchPreferences(
      accountId,
      Object.fromEntries(entries.slice(index, index + preferenceBatchSize)),
    );
}

/** Keep the hydrated theme and companion preferences in sync with the signed-in account. */
export function AccountPreferences({ initial }: { initial?: AccountPreferencesData | null }) {
  const [saveError, setSaveError] = useState(false);
  const { status } = useThemeSync(themeStore);
  const seed = useRef(initial);
  useEffect(() => {
    const controller = new AbortController();
    let accountId: string | undefined;
    let pending: Record<string, unknown> = {};
    let writing = false;
    let refreshing = false;
    let theme: ThemeAccountConnection | undefined;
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
        await patchPreferences(accountId, patch);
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

    const hasChanges = () => writing || Object.keys(pending).length > 0 || !!theme?.pending();
    const canApply = () => !controller.signal.aborted && !hasChanges();

    // Disconnecting restores the guest's choices and drops the old account's unsaved changes.
    function signOut() {
      accountId = undefined;
      pending = {};
      theme?.disconnect();
      theme = undefined;
      accountPreferenceSession.load(undefined);
    }

    function applyAccount(data: AccountPreferencesData) {
      if (accountId && accountId !== data.accountId) signOut();
      accountId = data.accountId;
      accountPreferenceSession.load(data.preferences, data.accountId);
      const values = readAccountTheme(data.preferences);
      if (theme) theme.apply(values);
      else
        theme = themeStore.connectAccount({
          save: (change) => saveTheme(data.accountId, change),
          values,
        });
    }

    async function refresh() {
      if (refreshing || hasChanges()) return;
      refreshing = true;
      const revision = editRevision;
      try {
        const data = await readAccountPreferencesAction();
        if (revision !== editRevision || !canApply()) return;
        if (!data) {
          if (accountId) signOut();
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
    // A change made while a read is in flight makes that read stale.
    const stopTheme = themeStore.subscribe(() => {
      if (theme) editRevision++;
    });

    function onFocus() {
      theme?.retry();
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
      if (accountId) signOut();
    };
  }, []);

  return saveError || status === "error" ? (
    <p role="status">Account preferences could not sync. Return to this tab to retry.</p>
  ) : null;
}
