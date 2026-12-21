import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("Sample CV", () => {
  it("only generates PDFs for known fictional examples", async () => {
    const response = await GET(new Request("https://example.test/examples/nonexistent/cv.pdf"), {
      params: Promise.resolve({ slug: "nonexistent" }),
    });
    expect(response.status).toBe(404);
  });
  it("downloads a fictional preview without an owner session", async () => {
    const response = await GET(new Request("https://example.test/examples/maya-chen/cv.pdf"), {
      params: Promise.resolve({ slug: "maya-chen" }),
    });
    expect(response.headers.get("content-disposition")).toContain(
      'attachment; filename="Maya_Chen_CV.pdf"',
    );
    expect(response.headers.get("x-robots-tag")).toContain("noindex");
    const file = await response.blob();
    expect(await file.slice(0, 4).text()).toBe("%PDF");
  });
});
