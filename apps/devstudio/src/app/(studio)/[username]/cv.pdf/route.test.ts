import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  gate: vi.fn(),
  protectedRead: vi.fn(),
  publicRead: vi.fn(),
  render: vi.fn(),
  resolve: vi.fn(),
}));
vi.mock("@internal/lib/services/published-profile", () => ({
  readPortfolioAccessStatus: mocks.gate,
  readPublicProfileByUsername: mocks.publicRead,
  resolvePublishedUsername: mocks.resolve,
}));
vi.mock("@/features/pageforge/portfolios/public/get-access-session", () => ({
  readProtectedProfile: mocks.protectedRead,
}));
vi.mock("@/features/cv/services/get-response", () => ({ cvResponse: mocks.render }));

import { GET } from "./route";

describe("CvPdf", () => {
  beforeEach(() => vi.resetAllMocks());

  it("does not render a private or nonexistent username PDF", async () => {
    mocks.publicRead.mockResolvedValue(null);
    const response = await GET(new Request("https://example.com/alice/cv.pdf"), {
      params: Promise.resolve({ username: "alice" }),
    });
    expect(response.status).toBe(404);
    expect(mocks.render).not.toHaveBeenCalled();
  });
  it("does not grant access just because a section links to a protected CV", async () => {
    mocks.publicRead.mockResolvedValue(null);
    mocks.gate.mockResolvedValue({ id: "protected-profile" });
    mocks.protectedRead.mockResolvedValue(null);
    const response = await GET(new Request("https://example.com/alice/cv.pdf"), {
      params: Promise.resolve({ username: "alice" }),
    });
    expect(mocks.protectedRead).toHaveBeenCalledWith("protected-profile", "cv");
    expect(response.status).toBe(404);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(mocks.render).not.toHaveBeenCalled();
  });

  it("downloads only the CV snapshot returned by a protected visitor session", async () => {
    const cv = { document: { title: "Released CV" }, id: "protected-profile" };
    mocks.publicRead.mockResolvedValue(null);
    mocks.gate.mockResolvedValue({ id: cv.id });
    mocks.protectedRead.mockResolvedValue(cv);
    mocks.render.mockResolvedValue(new Response(null));
    await GET(new Request("https://example.com/alice/cv.pdf"), {
      params: Promise.resolve({ username: "alice" }),
    });
    expect(mocks.protectedRead).toHaveBeenCalledWith(cv.id, "cv");
    expect(mocks.render).toHaveBeenCalledWith(cv, "attachment");
    expect(mocks.resolve).not.toHaveBeenCalled();
  });

  it("redirects an eligible previous username directly to the current CV route", async () => {
    mocks.publicRead.mockResolvedValue(null);
    mocks.resolve.mockResolvedValue({ id: "same-profile", username: "current-owner" });
    const response = await GET(new Request("https://example.com/old-owner/cv.pdf"), {
      params: Promise.resolve({ username: "old-owner" }),
    });
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("https://example.com/current-owner/cv.pdf");
    expect(mocks.render).not.toHaveBeenCalled();
  });

  it("preserves the inline preview when redirecting a previous username", async () => {
    mocks.publicRead.mockResolvedValue(null);
    mocks.resolve.mockResolvedValue({ id: "same-profile", username: "current-owner" });
    const response = await GET(new Request("https://example.com/old-owner/cv.pdf?view=1"), {
      params: Promise.resolve({ username: "old-owner" }),
    });
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(
      "https://example.com/current-owner/cv.pdf?view=1",
    );
  });

  it("requests inline rendering for a published PDF preview", async () => {
    const snapshot = { id: "same-profile" };
    mocks.publicRead.mockResolvedValue(snapshot);
    mocks.render.mockResolvedValue(new Response(null));
    await GET(new Request("https://example.com/alice/cv.pdf?view=1"), {
      params: Promise.resolve({ username: "alice" }),
    });
    expect(mocks.render).toHaveBeenCalledWith(snapshot, "inline");
  });
});
