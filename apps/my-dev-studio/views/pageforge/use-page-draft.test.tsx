// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { PageForgeDraft } from "@shared/lib/repositories/pageforge";

import { type PageEdit, usePageDraft } from "./use-page-draft";

const initial: PageForgeDraft = {
  document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
  revision: 1,
  sections: [],
  slug: "home",
};
const placementId = "10000000-0000-4000-8000-000000000001";
const add: PageEdit = {
  ids: {
    placementId,
    sectionId: "10000000-0000-4000-8000-000000000002",
  },
  index: 0,
  presentation: { surface: "plain", variant: "prose", width: "reading" },
  region: "main",
  section: { body: "Local work", kind: "text", schemaVersion: 1 },
  type: "add",
};

describe("PageForge draft editor requests", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("keeps a stable request after network failure and commits the local snapshot on retry", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("Disconnected"))
      .mockResolvedValueOnce(Response.json({ revision: 2 }));
    vi.stubGlobal("fetch", fetchMock);
    const { result } = renderHook(() => usePageDraft(initial, "/page"));
    act(() => {
      result.current.apply(add);
    });
    await act(() => result.current.save());
    expect(result.current.retry).toBe(true);
    expect(result.current.draft.sections[0]?.document).toMatchObject({ body: "Local work" });
    await act(() => result.current.save());
    expect(fetchMock.mock.calls[0]?.[1]?.body).toBe(fetchMock.mock.calls[1]?.[1]?.body);
    expect(result.current.hasEdits).toBe(false);
    expect(result.current.draft.revision).toBe(2);
  });

  it("rejects an edit that would make the queue unsavable and saves the accepted batch", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ revision: 2 }));
    vi.stubGlobal("fetch", fetchMock);
    const { result } = renderHook(() => usePageDraft(initial, "/page"));
    act(() => {
      result.current.apply(add);
    });
    for (let index = 0; index < 7; index++) {
      act(() => {
        expect(
          result.current.apply({
            placementId,
            section: { body: "界".repeat(12000), kind: "text", schemaVersion: 1 },
            type: "edit",
          }),
        ).toBe(index < 6);
      });
    }
    expect(result.current.message).toMatch(/save the current batch/i);
    await act(() => result.current.save());
    const body = String(fetchMock.mock.calls[0]?.[1]?.body);
    expect(new TextEncoder().encode(body).byteLength).toBeLessThanOrEqual(250_000);
    expect(JSON.parse(body).operations).toHaveLength(7);
  });

  it("preserves local edits after conflicts and explicitly replays them on the latest revision", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 409 }))
      .mockResolvedValueOnce(Response.json({ ...initial, revision: 2 }))
      .mockResolvedValueOnce(Response.json({ revision: 3 }));
    vi.stubGlobal("fetch", fetchMock);
    const { result } = renderHook(() => usePageDraft(initial, "/page"));
    act(() => {
      result.current.apply(add);
    });
    await act(() => result.current.save());
    expect(result.current.conflict).toBe(true);
    expect(result.current.draft.sections[0]?.document).toMatchObject({ body: "Local work" });
    await act(() => result.current.reapply());
    expect(result.current.draft.revision).toBe(2);
    expect(result.current.hasEdits).toBe(true);
    await act(() => result.current.save());
    expect(JSON.parse(String(fetchMock.mock.calls[2]?.[1]?.body))).toMatchObject({
      expectedRevision: 2,
    });
    expect(result.current.draft.revision).toBe(3);
  });
});
