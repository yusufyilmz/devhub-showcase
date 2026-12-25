import type { ThemeOverrides } from "../../apply/page/bootstrap-script";
import {
  readThemeRecord,
  type ThemeSettings,
  writeThemeRecord,
} from "../../apply/page/theme-record";
import { cleanThemePreferences } from "../../variables";

export type ThemeStoreOptions = {
  /** The local storage key for this app's saved theme. */
  storageKey: string;
  /** Records written with another version are ignored. */
  version: number;
};

export type ThemeSyncStatus = "idle" | "saving" | "error";

export type ThemeAccount = {
  /** The account's saved values. A `null` value removes the guest's choice for that key. */
  values: ThemeOverrides;
  /**
   * Save a change the visitor made. `change` holds only the changed keys, with `null` for a
   * removed one; `settings` holds everything now chosen. Reject to keep the change and retry.
   */
  save: (change: ThemeOverrides, settings: ThemeSettings) => Promise<unknown>;
};

export type ThemeAccountConnection = {
  /** Show newer account values. Ignored while a change is still waiting to be saved. */
  apply: (values: ThemeOverrides) => void;
  /** Stop syncing, drop unsaved changes and restore the guest's saved choices. */
  disconnect: () => void;
  /** Whether a change is being saved or waiting to be. */
  pending: () => boolean;
  /** Save a failed change again. Also runs when the window gets focus. */
  retry: () => void;
};

export type ThemeStore = ThemeStoreOptions & {
  connectAccount: (account: ThemeAccount) => ThemeAccountConnection;
  getState: () => ThemeSettings;
  getSyncStatus: () => ThemeSyncStatus;
  /** Read the saved choices if they have not been read yet. */
  hydrate: () => void;
  /** Read the saved choices again. Ignored while an account is connected. */
  reload: () => void;
  /** Save a failed account change again. */
  retrySync: () => void;
  /** Change choices. Saves to the browser for a guest and to the account when connected. */
  setState: (patch: Partial<ThemeSettings>) => void;
  subscribe: (listener: (next: ThemeSettings, previous: ThemeSettings) => void) => () => void;
  subscribeSync: (listener: () => void) => () => void;
};

const empty: ThemeSettings = { activeMode: null, themePreferences: {} };

function readSaved({ storageKey, version }: ThemeStoreOptions) {
  try {
    return readThemeRecord(window.localStorage.getItem(storageKey), version) ?? empty;
  } catch {
    return empty;
  }
}

function writeSaved({ storageKey, version }: ThemeStoreOptions, settings: ThemeSettings) {
  try {
    window.localStorage.setItem(storageKey, writeThemeRecord(settings, version));
  } catch {
    // Blocked or full storage keeps the choice for this page only.
  }
}

function changesBetween(previous: ThemeSettings, next: ThemeSettings): ThemeOverrides | null {
  const before: Record<string, string | undefined> = previous.themePreferences;
  const after: Record<string, string | undefined> = next.themePreferences;
  const themePreferences = Object.fromEntries(
    Object.keys({ ...before, ...after })
      .filter((key) => before[key] !== after[key])
      .map((key) => [key, after[key] ?? null]),
  );
  const modeChanged = previous.activeMode !== next.activeMode;
  if (!modeChanged && !Object.keys(themePreferences).length) return null;
  return { ...(modeChanged && { activeMode: next.activeMode }), themePreferences };
}

function mergeChanges(older: ThemeOverrides | null, newer: ThemeOverrides): ThemeOverrides {
  return {
    ...older,
    ...newer,
    themePreferences: { ...older?.themePreferences, ...newer.themePreferences },
  };
}

function overlay(current: ThemeSettings, values: ThemeOverrides): ThemeSettings {
  return {
    activeMode: values.activeMode === undefined ? current.activeMode : values.activeMode,
    themePreferences: cleanThemePreferences({
      ...current.themePreferences,
      ...values.themePreferences,
    }),
  };
}

function createSignal<Arguments extends unknown[]>() {
  const listeners = new Set<(...args: Arguments) => void>();
  return {
    emit: (...args: Arguments) => {
      for (const listener of [...listeners]) listener(...args);
    },
    subscribe: (listener: (...args: Arguments) => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** One account's unsaved changes. Closing it drops them, so they never reach another account. */
function createOutbox(
  save: ThemeAccount["save"],
  read: () => ThemeSettings,
  report: (status: ThemeSyncStatus) => void,
) {
  let waiting: ThemeOverrides | null = null;
  let saving = false;
  let failed = false;
  let closed = false;

  async function flush() {
    if (closed || saving || !waiting) return;
    const change = waiting;
    waiting = null;
    saving = true;
    if (!failed) report("saving");
    let saved = true;
    try {
      await save(change, read());
    } catch {
      saved = false;
    }
    saving = false;
    if (closed) return;
    failed = !saved;
    if (!saved) {
      waiting = waiting ? mergeChanges(change, waiting) : change;
      report("error");
    } else if (waiting) await flush();
    else report("idle");
  }

  return {
    add(change: ThemeOverrides) {
      waiting = mergeChanges(waiting, change);
      flush();
    },
    close() {
      closed = true;
      waiting = null;
    },
    flush,
    pending: () => saving || waiting !== null,
  };
}

/**
 * One app's visitor theme. Create it once, in client code, and pass it to `ThemeProvider`.
 * It holds no account or app names: the host supplies the storage key, version and save.
 */
export function createThemeStore(options: ThemeStoreOptions): ThemeStore {
  let state = empty;
  let status: ThemeSyncStatus = "idle";
  let hydrated = false;
  let account: { outbox: ReturnType<typeof createOutbox>; disconnect: () => void } | null = null;
  const retrySync = () => {
    account?.outbox.flush();
  };
  const changes = createSignal<[ThemeSettings, ThemeSettings]>();
  const statusChanges = createSignal<[]>();

  function publish(next: ThemeSettings) {
    const previous = state;
    state = next;
    changes.emit(next, previous);
  }

  function report(next: ThemeSyncStatus) {
    if (status === next) return;
    status = next;
    statusChanges.emit();
  }

  function reload() {
    if (account) return;
    hydrated = true;
    publish(readSaved(options));
  }

  function hydrate() {
    if (!hydrated) reload();
  }

  return {
    ...options,
    connectAccount({ save, values }) {
      account?.disconnect();
      hydrate();
      const outbox = createOutbox(save, () => state, report);
      const retry = () => {
        outbox.flush();
      };
      const disconnect = () => {
        if (account?.outbox !== outbox) return;
        account = null;
        outbox.close();
        window.removeEventListener("focus", retry);
        report("idle");
        reload();
      };
      account = { disconnect, outbox };
      window.addEventListener("focus", retry);
      publish(overlay(state, values));
      return {
        apply(next) {
          if (account?.outbox === outbox && !outbox.pending()) publish(overlay(state, next));
        },
        disconnect,
        pending: outbox.pending,
        retry,
      };
    },
    getState: () => state,
    getSyncStatus: () => status,
    hydrate,
    reload,
    retrySync,
    setState(patch) {
      const next = { ...state, ...patch };
      const change = changesBetween(state, next);
      publish(next);
      if (!account) writeSaved(options, next);
      else if (change) account.outbox.add(change);
    },
    subscribe: changes.subscribe,
    subscribeSync: statusChanges.subscribe,
  };
}
