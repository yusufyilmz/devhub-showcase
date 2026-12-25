"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

import type { ThemeAccount, ThemeAccountConnection, ThemeStore } from "./theme-store";

/** The visitor's current choices, updating when they change. */
export function useThemeSettings(store: ThemeStore) {
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}

/** Account saving state for a "could not save" message, and a way to retry. */
export function useThemeSync(store: ThemeStore) {
  const status = useSyncExternalStore(
    store.subscribeSync,
    store.getSyncStatus,
    store.getSyncStatus,
  );
  return { retry: store.retrySync, status };
}

/**
 * Sync the theme with the signed-in account. Pass `null` for a guest. A new `id` restores the
 * guest's choices before showing the next account's; new `values` replace the shown ones.
 */
export function useThemeAccount(
  store: ThemeStore,
  account: (ThemeAccount & { id: string }) | null,
) {
  const latest = useRef(account);
  latest.current = account;
  const connection = useRef<ThemeAccountConnection | null>(null);
  const id = account?.id;
  const values = JSON.stringify(account?.values);

  useEffect(() => {
    if (id === undefined || !latest.current) return;
    connection.current = store.connectAccount({
      save: async (change, settings) => latest.current?.save(change, settings),
      values: latest.current.values,
    });
    return () => {
      connection.current?.disconnect();
      connection.current = null;
    };
  }, [store, id]);

  useEffect(() => {
    if (values && latest.current) connection.current?.apply(latest.current.values);
  }, [values]);

  return useThemeSync(store);
}
