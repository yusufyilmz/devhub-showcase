import { describe, expect, it, vi } from "vitest";

import { configuredFileId, figmaClient, versionId } from "./api.ts";

const base = "https://api.figma.com/v1/files/test";
const published = (id: string, day: number) => ({
  created_at: `2026-12-${day}T08:00:00Z`,
  id,
  label: "Components published",
});

describe("Figma REST access", () => {
  it("extracts the case-sensitive file ID from a clean Figma design link", () => {
    expect(configuredFileId("https://www.figma.com/design/AbC123/example")).toBe("AbC123");
    expect(configuredFileId("https://figma.com/file/AbC123")).toBe("AbC123");
  });

  it("rejects unrelated, ambiguous or parameterized file URLs in repository settings", () => {
    for (const input of [
      "AbC123",
      "https://unrelated.invalid/design/AbC123",
      "https://figma.com/design/AbC123/branch/other/example",
      "https://figma.com/design/bad-id/example",
      "https://figma.com/design/AbC123/example?t=discard",
      "https://user@figma.com/design/AbC123",
    ])
      expect(() => configuredFileId(input)).toThrow(/figma\.fileUrl/);
  });

  it("uses only distinct publication labels in creation order, including across pages", async () => {
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        Response.json({
          pagination: { next_page: `${base}/versions?before=10` },
          versions: [
            published("10", 19),
            { ...published("12", 20), label: null },
            { ...published("13", 20), label: "Draft" },
          ],
        }),
      )
      .mockResolvedValueOnce(
        Response.json({ versions: [published("10", 19), published("9", 18)] }),
      );
    const api = figmaClient("test", "fixture", fetcher);
    await expect(api.releases()).resolves.toEqual(["9", "10"]);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("refuses to infer a second release or forward the token to another host", async () => {
    for (const next_page of [
      undefined,
      "https://other.invalid/",
      `${base}/nodes`,
      `${base}/versions`,
    ]) {
      const fetcher = vi
        .fn<typeof fetch>()
        .mockResolvedValue(
          Response.json({ pagination: { next_page }, versions: [published("10", 19)] }),
        );
      await expect(figmaClient("test", "fixture", fetcher).releases()).rejects.toThrow();
      expect(fetcher).toHaveBeenCalledTimes(1);
    }
  });

  it("pins 64-bit IDs verbatim, omits link parameters, and rejects a different returned version", async () => {
    const id = versionId(
      "https://www.figma.com/design/test/file?version-id=2434856679970465643&t=discard",
      "test",
    );
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ nodes: {}, version: "wrong" }));
    await expect(figmaClient("test", "fixture", fetcher).nodes(id, "2:3")).rejects.toThrow(
      /version/,
    );
    const [url, options] = fetcher.mock.calls[0]!;
    expect(new URL(String(url)).searchParams.get("version")).toBe("2434856679970465643");
    expect(new URL(String(url)).searchParams.get("ids")).toBe("2:3");
    expect(String(url)).not.toContain("discard");
    expect(options).toMatchObject({ headers: { "X-Figma-Token": "fixture" }, redirect: "error" });
  });

  it("recovers a truncated page one child at a time without losing order or version", async () => {
    const page = { id: "1:2", name: "Library", type: "CANVAS" };
    const children = ["2:3", "2:4"].map((id) => ({ id, name: "Group", type: "SECTION" }));
    const response = (document: { id: string; children?: unknown[] }) =>
      Response.json({ nodes: { [document.id]: { document } }, version: "98" });
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response('{"nodes":'))
      .mockResolvedValueOnce(response({ ...page, children }))
      .mockResolvedValueOnce(response({ ...children[0]!, children: [] }))
      .mockResolvedValueOnce(response({ ...children[1]!, children: [] }));
    const nodes = await figmaClient("test", "fixture", fetcher).nodes("98", page.id);
    expect(nodes).toMatchObject({
      [page.id]: { document: { ...page, children: children.map((c) => ({ ...c, children: [] })) } },
    });
    const urls = fetcher.mock.calls.map(([url]) => new URL(String(url)).searchParams);
    expect(urls.map((params) => [params.get("ids"), params.get("depth")])).toEqual([
      ["1:2", null],
      ["1:2", "1"],
      ["2:3", null],
      ["2:4", null],
    ]);
    expect(urls.every((p) => p.get("version") === "98" && p.get("geometry") === "paths")).toBe(
      true,
    );
  });

  it("stops a split comparison if any child is missing or belongs to a different version", async () => {
    for (const result of [
      { nodes: {}, version: "99" },
      { nodes: {}, version: "98" },
    ]) {
      const fetcher = vi
        .fn<typeof fetch>()
        .mockResolvedValueOnce(new Response(null, { status: 413 }))
        .mockResolvedValueOnce(
          Response.json({
            nodes: {
              "1:2": { document: { children: [{ id: "2:3" }], id: "1:2", type: "CANVAS" } },
            },
            version: "98",
          }),
        )
        .mockResolvedValueOnce(Response.json(result));
      await expect(figmaClient("test", "fixture", fetcher).nodes("98", "1:2")).rejects.toThrow(
        /version|missing/i,
      );
      expect(fetcher).toHaveBeenCalledTimes(3);
    }
  });

  it("rejects duplicate children before fetching a subtree twice", async () => {
    const child = { id: "2:3", type: "SECTION" };
    const root = { children: [child, child], id: "1:2", type: "CANVAS" };
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 413 }))
      .mockResolvedValueOnce(Response.json({ nodes: { "1:2": { document: root } }, version: "98" }))
      .mockResolvedValueOnce(
        Response.json({ nodes: { "2:3": { document: child } }, version: "98" }),
      );
    await expect(figmaClient("test", "fixture", fetcher).nodes("98", "1:2")).rejects.toThrow(
      /child ID/,
    );
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it("does not split permission or rate limit failures", async () => {
    for (const status of [403, 429]) {
      const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(new Response(null, { status }));
      await expect(figmaClient("test", "fixture", fetcher).nodes("98", "1:2")).rejects.toThrow(
        String(status),
      );
      expect(fetcher).toHaveBeenCalledTimes(1);
    }
  });

  it("does not print response bodies, credentials or provider exceptions", async () => {
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response("sensitive", { headers: { "Retry-After": "60" }, status: 429 }),
      )
      .mockRejectedValueOnce(new Error("sensitive"));
    const api = figmaClient("test", "sensitive", fetcher);
    await expect(api.releases()).rejects.toThrow(/429.*60/);
    await expect(api.releases()).rejects.not.toThrow("sensitive");
  });

  it("only accepts version links for the configured design, without branch substitutions", () => {
    for (const link of [
      "https://figma.com/design/test/branch/other/example?version-id=10",
      "https://figma.com/design/test/file?version-id=10&version-id=11",
      "https://unrelated.invalid/design/test/file?version-id=10",
      "https://figma.com/design/test/file?node-id=1-2",
    ])
      expect(() => versionId(link, "test")).toThrow();
  });
});
