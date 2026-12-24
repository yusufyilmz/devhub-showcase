// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { artwork, images, initialSheet } from "./fixtures";
import {
  isPageSnapshot,
  isSectionSnapshot,
  openDraft,
  type PageSnapshot,
  type SectionSnapshot,
} from "./local-draft";
import { createPage, sectionSheet } from "./page-model";

const key = "pageforge-test";
function draft(): PageSnapshot {
  const page = createPage("My studio", "portfolio");
  return {
    index: 0,
    pages: [{ page, selected: page.id }],
    phone: true,
    pinned: false,
    zoom: "75%",
  };
}

describe("PageForge local draft", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem(key);
  });

  it("restores multiple pages and the unfinished section separately from its original", async () => {
    const saved = draft();
    const page = createPage("Services", "portfolio");
    const item = page.groups[0]?.slots[0].items[0];
    if (!item) throw new Error("Missing hero");
    saved.pages.push({ page, selected: item.id });
    saved.index = 1;
    const sheet = sectionSheet(page, item);
    const selected = sheet.layout.rows[0]?.id;
    if (!selected) throw new Error("Missing row");
    saved.section = { changed: true, phone: true, selected, sheet };
    const store = await openDraft(key, isPageSnapshot);
    await store.save(saved);
    expect((await openDraft(key, isPageSnapshot)).initial).toEqual(saved);
    expect((await openDraft(key, isSectionSnapshot)).initial).toBeUndefined();
  });

  it("keeps image references and crops after a fresh load of the fixture module", async () => {
    const sheet = initialSheet(false);
    const id = images[0].assetId;
    sheet.photos = { [id]: { x: 60, y: 40, zoom: 110 } };
    const state: SectionSnapshot = {
      phone: false,
      selected: sheet.layout.rows[0]?.id ?? "",
      sheet,
    };
    await (await openDraft(key, isSectionSnapshot)).save(state);
    vi.resetModules();
    const fresh = await import("./fixtures");
    expect(fresh.artwork[id]).toBe(artwork[id]);
    expect((await openDraft(key, isSectionSnapshot)).initial).toEqual(state);
  });

  it("rejects malformed, unsupported and disconnected layouts", async () => {
    for (const text of ["{", '{"version":80}', "null"]) {
      localStorage.setItem(key, text);
      expect((await openDraft(key, isPageSnapshot)).initial).toBeUndefined();
    }
    const sheet = initialSheet(false);
    expect(
      isSectionSnapshot({
        phone: false,
        selected: sheet.layout.rows[0]?.id,
        sheet: { ...sheet, sections: {} },
      }),
    ).toBe(false);
    expect(isPageSnapshot({ ...draft(), index: 5 })).toBe(false);
    expect(isPageSnapshot({ ...draft(), pages: [{ page: { groups: [null] } }] })).toBe(false);
  });

  it("keeps edits from a newer tab when an older one tries to save", async () => {
    const saved = draft();
    const first = await openDraft(key, isPageSnapshot);
    await first.save(saved);
    const stale = await openDraft(key, isPageSnapshot);
    await first.save({ ...saved, phone: false });
    await expect(stale.save({ ...saved, zoom: "Fit" })).rejects.toThrow();
    await expect(stale.save(saved)).rejects.toThrow();
    expect((await openDraft(key, isPageSnapshot)).initial?.phone).toBe(false);
  });

  it("keeps the previous draft on quota errors and can retry", async () => {
    const saved = draft();
    const store = await openDraft(key, isPageSnapshot);
    await store.save(saved);
    const before = localStorage.getItem(key);
    vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });
    const next = { ...saved, phone: false };
    await expect(store.save(next)).rejects.toThrow();
    expect(localStorage.getItem(key)).toBe(before);
    await store.save(next);
    expect((await openDraft(key, isPageSnapshot)).initial).toEqual(next);
  });
});
