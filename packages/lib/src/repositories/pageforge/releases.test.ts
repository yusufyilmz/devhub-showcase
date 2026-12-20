import { describe, expect, it, vi } from "vitest";

import { readPage, serializePage } from "@internal/pageforge/pages";
import { instantiatePageForgeTemplate } from "@internal/pageforge/templates";
import type { SupabaseDbClient } from "@internal/types/supabase";

import {
  PageForgeReleaseRepository,
  readPageForgePublicMotion,
  readPageForgeRelease,
} from "./releases";

describe("PageForge release compatibility", () => {
  const site = "10000000-0000-4000-8000-000000000001";
  const page = { id: site, revision: 1, slug: "home", title: "Home", visible: true };
  const review = {
    active: null,
    handle: "sample",
    history: [],
    pages: [page],
    samples: [],
    settings: {
      homePageId: site,
      navigation: [],
      schemaVersion: 1,
      theme: "system",
      title: "Studio",
    },
    token: "1".repeat(32),
    unapprovedImages: 0,
  };

  it("links motion and poster atomically and separates owner and release reads", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: site, error: null });
    const client = { rpc } as unknown as SupabaseDbClient;
    const repository = new PageForgeReleaseRepository(client);
    await expect(
      repository.uploadMotion(site, "Harbour", { poster: "PNG", video: "MP4" }, site),
    ).resolves.toBe(site);
    await repository.readDraftMotion(site, site);
    await readPageForgePublicMotion(client, "olive", site);
    expect(rpc.mock.calls).toEqual([
      [
        "pageforge_upload_motion",
        {
          asset_label: "Harbour",
          mp4_base64: "MP4",
          png_base64: "PNG",
          request_id: site,
          target_site: site,
        },
      ],
      ["pageforge_read_draft_motion", { target_asset: site, target_site: site }],
      ["pageforge_read_public_motion", { target_asset: site, target_handle: "olive" }],
    ]);
  });

  it.each(["publish", "restore"] as const)(
    "prevents %s before the audience migration",
    async (kind) => {
      const rpc = vi.fn().mockResolvedValue({ data: review, error: null });
      const repository = new PageForgeReleaseRepository({ rpc } as unknown as SupabaseDbClient);
      await expect(
        repository.change(site, kind, review.token, site, kind === "restore" ? site : undefined),
      ).rejects.toMatchObject({ code: "PFG02" });
      expect(rpc.mock.calls.map(([name]) => name)).toEqual(["pageforge_release_review"]);
    },
  );

  it("allows withdrawal even before migration and keeps database revision checks for opted-in pages", async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: { ...review, pages: [{ ...page, audience: "public", included: true }] },
      error: null,
    });
    const repository = new PageForgeReleaseRepository({ rpc } as unknown as SupabaseDbClient);
    await repository.change(site, "withdraw", review.token, site);
    await repository.change(site, "publish", "2".repeat(32), site);
    expect(rpc.mock.calls.map(([name]) => name)).toEqual([
      "pageforge_change_release",
      "pageforge_release_review",
      "pageforge_change_release",
    ]);
    expect(rpc.mock.calls[2]?.[1]).toMatchObject({
      change_kind: "publish",
      review_token: "2".repeat(32),
    });
  });
});

describe("Published PageForge snapshot", () => {
  it("continues to read the same release independently of grouped authoring and rejects future content", async () => {
    const site = instantiatePageForgeTemplate({
      choices: ["intro"],
      home: "intro",
      key: "portfolio@1",
      title: "Sample site",
    });
    const page = site.pages[0];
    if (!page) throw new Error("Missing home");
    const snapshot = {
      content: { document: page.document, sections: page.sections },
      id: page.id,
      path: "",
      routes: [],
      settings: site.settings,
    };
    const rpc = vi.fn().mockResolvedValue({ data: snapshot, error: null });
    const client = { rpc } as unknown as SupabaseDbClient;
    const read = () => readPageForgeRelease(client, "sample", "");
    const before = await read();
    expect(before?.content).toEqual(snapshot.content);
    const draft = readPage(
      serializePage({ document: { groups: [], schemaVersion: 2, title: "Changed" }, sections: [] }),
    );
    draft.document.title = "Unpublished";
    expect(await read()).toEqual(before);
    expect(rpc.mock.calls.map(([name]) => name)).toEqual([
      "pageforge_read_release",
      "pageforge_read_release",
    ]);
    rpc.mockResolvedValueOnce({ data: { ...snapshot, content: draft }, error: null });
    expect((await read())?.content).toEqual(draft);
    rpc.mockResolvedValueOnce({
      data: { ...snapshot, content: { document: { schemaVersion: 3 }, sections: [] } },
      error: null,
    });
    await expect(read()).rejects.toThrow();
    rpc.mockResolvedValueOnce({ data: null, error: null });
    await expect(read()).resolves.toBeNull();
  });
});
