import {
  pageForgeBuilderTypeSchema,
  pageForgeIdSchema,
  pageForgeSectionDraftSchema,
  pageForgeSectionLayoutSchema,
} from "@internal/types/page";
import { localStorageBase } from "@mystudio/services/storage";
import type { PreviewAppearance } from "@mystudio/ui/preview-toolbar";
import { type AppearanceKey, cleanThemePreferences } from "@mystudio/ui/theme/appearance";

import { allocate, type Sheet, slots } from "./fixtures";
import { type Group, type Item, library, locate, type Page } from "./page-model";

export type SectionSnapshot = {
  sheet: Sheet;
  selected: string;
  active?: string;
  phone: boolean;
  changed?: boolean;
};

export type PageSnapshot = {
  pages: { page: Page; selected: string }[];
  index: number;
  zoom: string;
  phone: boolean;
  pinned: boolean;
  appearance?: PreviewAppearance;
  position?: { top: number; left: number };
  section?: SectionSnapshot;
};

export type LocalDraft<T> = {
  initial?: T;
  save: (snapshot: T) => Promise<void>;
};

function object(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function id(value: unknown) {
  return pageForgeIdSchema.safeParse(value).success;
}

function appearance(value: unknown) {
  return (
    object(value) &&
    Object.entries(value).every(
      ([key, choice]) =>
        cleanThemePreferences({ [key]: choice })[key as AppearanceKey] !== undefined,
    )
  );
}

function photos(value: unknown) {
  return (
    value === undefined ||
    (object(value) &&
      Object.entries(value).every(
        ([key, photo]) =>
          id(key) &&
          object(photo) &&
          [photo.x, photo.y, photo.zoom].every(Number.isFinite) &&
          (photo.file === undefined || photo.file instanceof File),
      ))
  );
}

function validSheet(sheet: Sheet) {
  if (
    !object(sheet) ||
    !object(sheet.sections) ||
    !pageForgeSectionLayoutSchema.safeParse(sheet.layout).success
  )
    return false;
  const placements = slots(sheet.layout.rows).flatMap(({ cell }) =>
    cell.placementId ? [cell.placementId] : [],
  );
  return (
    placements.length === Object.keys(sheet.sections).length &&
    placements.every((key) => pageForgeSectionDraftSchema.safeParse(sheet.sections[key]).success) &&
    (sheet.hidden === undefined || (Array.isArray(sheet.hidden) && sheet.hidden.every(id))) &&
    (!sheet.appearances ||
      (object(sheet.appearances) && Object.values(sheet.appearances).every(appearance))) &&
    (!sheet.theme || appearance(sheet.theme)) &&
    photos(sheet.photos)
  );
}

function validItem(item: Item) {
  if (
    !object(item) ||
    !id(item.id) ||
    !library.includes(item.kind) ||
    !pageForgeSectionDraftSchema.safeParse(item.section).success ||
    (item.appearance && !appearance(item.appearance))
  )
    return false;
  const grid = item.structure;
  return (
    !grid ||
    (id(grid.primary) &&
      validSheet({
        ...grid,
        sections: { ...grid.sections, [grid.primary]: item.section },
      }))
  );
}

function validGroup(group: Group) {
  return (
    object(group) &&
    id(group.id) &&
    Number.isFinite(group.width) &&
    Array.isArray(group.slots) &&
    [1, 2].includes(group.slots.length) &&
    group.slots.every(
      (slot) =>
        object(slot) && id(slot.id) && Array.isArray(slot.items) && slot.items.every(validItem),
    )
  );
}

export function isSectionSnapshot(value: unknown): value is SectionSnapshot {
  if (!object(value)) return false;
  const { sheet, selected, active, phone } = value as SectionSnapshot;
  return (
    typeof phone === "boolean" &&
    (active === undefined || typeof active === "string") &&
    validSheet(sheet) &&
    slots(sheet.layout.rows).some(({ cell }) => cell.id === selected)
  );
}

export function isPageSnapshot(value: unknown): value is PageSnapshot {
  if (!object(value)) return false;
  const { pages, index, section, zoom, phone, pinned, appearance: mode } = value as PageSnapshot;
  if (
    !Array.isArray(pages) ||
    !Number.isInteger(index) ||
    !pages[index] ||
    !["Fit", "75%", "100%"].includes(zoom) ||
    typeof phone !== "boolean" ||
    typeof pinned !== "boolean" ||
    (mode !== undefined && mode !== "dark" && mode !== "light")
  )
    return false;
  for (const entry of pages) {
    const page = entry?.page;
    if (
      !page ||
      !id(page.id) ||
      !id(entry.selected) ||
      typeof page.name !== "string" ||
      (page.pageType !== undefined &&
        !pageForgeBuilderTypeSchema.safeParse(page.pageType).success) ||
      !appearance(page.theme) ||
      !photos(page.photos) ||
      !Array.isArray(page.groups) ||
      !page.groups.every(validGroup)
    )
      return false;
  }
  const current = pages[index];
  return !section || (isSectionSnapshot(section) && !!locate(current.page, current.selected).item);
}

// File objects don't round-trip through JSON. Keep a single bundle for the saved
// version, and swap the localStorage pointer only after the new files are durable.
function uploads(key: string, value?: File[] | null): Promise<File[]> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("pageforge-storybook", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("uploads");
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("uploads", value === undefined ? "readonly" : "readwrite");
      const store = tx.objectStore("uploads");
      const read = value === undefined ? store.get(key) : undefined;
      if (value === null) store.delete(key);
      else if (value) store.put(value, key);
      tx.oncomplete = () => resolve(read?.result ?? []);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}

function discard(key?: string) {
  if (key) uploads(key, null).catch(() => undefined);
}

function encodeSnapshot(data: unknown, files: File[], bundle?: string) {
  const next: File[] = [];
  const json = JSON.stringify(data, (_name, value) => {
    if (!(value instanceof File)) return value;
    const index = next.indexOf(value);
    return index < 0 ? next.push(value) - 1 : index;
  });
  const replaced = next.length !== files.length || next.some((file, i) => file !== files[i]);
  const target = replaced ? (next.length ? allocate() : undefined) : bundle;
  const encoded = JSON.stringify({ bundle: target, data: JSON.parse(json), version: 1 });
  return { encoded, next, replaced, target };
}

export async function openDraft<T>(
  key: string,
  valid: (data: unknown) => data is T,
): Promise<LocalDraft<T>> {
  let previous = localStorageBase.getItem(key);
  let files: File[] = [];
  let bundle: string | undefined;
  let initial: T | undefined;
  if (previous) {
    let saved: unknown;
    try {
      saved = JSON.parse(previous);
    } catch {
      // Ignore damaged or old fixtures.
    }
    if (object(saved) && saved.version === 1) {
      if (typeof saved.bundle === "string" && id(saved.bundle)) {
        bundle = saved.bundle;
        files = await uploads(bundle);
        if (!files.length) throw new Error("Missing local photos");
        saved = JSON.parse(previous, (name, value) => (name === "file" ? files[value] : value));
      }
      if (object(saved) && valid(saved.data)) initial = saved.data;
    }
  }
  let revision = 0;
  async function save(data: T) {
    const intent = ++revision;
    const { next, replaced, target, encoded } = encodeSnapshot(data, files, bundle);
    if (replaced && target) await uploads(target, next);
    if (intent !== revision) {
      if (replaced) discard(target);
      return;
    }
    if (
      localStorageBase.getItem(key) !== previous ||
      (encoded !== previous && !localStorageBase.setItem(key, encoded))
    ) {
      if (replaced) discard(target);
      throw new Error("Cannot save this browser draft");
    }
    if (replaced) discard(bundle);
    previous = encoded;
    files = next;
    bundle = target;
  }
  return { initial, save };
}
