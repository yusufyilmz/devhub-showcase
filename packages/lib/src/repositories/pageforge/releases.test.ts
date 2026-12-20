import { describe, expect, it, vi } from "vitest";

import { readPage, serializePage } from "@internal/pageforge/pages";
import { instantiatePageForgeTemplate } from "@internal/pageforge/templates";
import type { SupabaseDbClient } from "@internal/types/supabase";

import { readPageForgeRelease } from "./releases";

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
