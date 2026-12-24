"use client";

import { useEffect } from "react";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { localStorageBase, versionedStorage } from "../storage/browser-storage.ts";

export type StoredUser = { id: string; name: string; email?: string; avatarUrl?: string };

type UserState = {
  user: StoredUser | null;
  setUser: (user: StoredUser | null) => void;
  clearUser: () => void;
};

export type UserStoreOptions = { name: string; version: number };

function cleanStoredUser(value: unknown): StoredUser | null {
  if (!value || typeof value !== "object") return null;
  const user = value as Record<string, unknown>;
  if (typeof user.id !== "string" || typeof user.name !== "string") return null;
  return {
    id: user.id.slice(0, 200),
    name: user.name.slice(0, 200),
    ...(typeof user.email === "string" ? { email: user.email.slice(0, 320) } : {}),
    ...(typeof user.avatarUrl === "string" ? { avatarUrl: user.avatarUrl.slice(0, 2000) } : {}),
  };
}

type SyncTarget = {
  getState: () => UserState;
  persist: { rehydrate: () => Promise<void> | void };
};

/** Cache only server-confirmed display fields. Never use this cache for authorization. */
function useStoreSync(store: SyncTarget, user: StoredUser | null | undefined) {
  useEffect(() => {
    if (user === undefined) return;
    let active = true;
    Promise.resolve(store.persist.rehydrate()).then(() => {
      if (active) store.getState().setUser(user);
    });
    return () => {
      active = false;
    };
  }, [store, user]);
}

/**
 * A display cache of the signed-in user, stored under the app's own name.
 * Call it once per app. Authorization always comes from the server session.
 */
export function createUserStore({ name, version }: UserStoreOptions) {
  const useUserStore = create<UserState>()(
    persist(
      (set) => ({
        clearUser: () => set({ user: null }),
        setUser: (user) => set({ user: cleanStoredUser(user) }),
        user: null,
      }),
      {
        ...versionedStorage<{ user: StoredUser | null }>(
          localStorageBase,
          `${name}:user-config`,
          version,
        ),
        merge: (saved, current) => ({
          ...current,
          user: cleanStoredUser((saved as { user?: unknown } | undefined)?.user),
        }),
        partialize: ({ user }) => ({ user }),
      },
    ),
  );

  return { useUserStorageSync: useStoreSync.bind(null, useUserStore), useUserStore };
}
