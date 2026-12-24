import type { PersistStorage } from "zustand/middleware";

function browserStorage(kind: "localStorage" | "sessionStorage") {
  function access<T>(operation: (area: Storage) => T): T | undefined {
    try {
      return operation(window[kind]);
    } catch {
      return undefined;
    }
  }

  return {
    access,
    getItem: (key: string) => access((area) => area.getItem(key)) ?? null,
    readJSON: (key: string): unknown =>
      access((area) => JSON.parse(area.getItem(key) ?? "null")) ?? null,
    removeItem: (key: string) => access((area) => area.removeItem(key)),
    setItem: (key: string, value: string) =>
      access((area) => {
        area.setItem(key, value);
        return true;
      }) ?? false,
    writeJSON: (key: string, value: unknown) =>
      access((area) => area.setItem(key, JSON.stringify(value))),
  };
}

/** Browser storage that returns empty values instead of throwing when it is unavailable. */
export const localStorageBase = browserStorage("localStorage");
export const sessionStorageBase = browserStorage("sessionStorage");

/** Zustand persist options that ignore records written with another version. */
export function versionedStorage<T>(area: typeof localStorageBase, name: string, version: number) {
  const adapter: PersistStorage<T> = {
    getItem: (key) => {
      const record = area.readJSON(key);
      if (
        !record ||
        typeof record !== "object" ||
        !("version" in record) ||
        record.version !== version ||
        !("state" in record)
      )
        return null;
      return { state: record.state as T, version };
    },
    removeItem: area.removeItem,
    setItem: area.writeJSON,
  };
  return { name, skipHydration: true, storage: adapter, version };
}
