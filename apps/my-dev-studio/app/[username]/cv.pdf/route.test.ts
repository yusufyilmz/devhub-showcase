import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  publicRead: vi.fn(),
  render: vi.fn(),
  resolve: vi.fn(),
}));
vi.mock("@shared/lib/services/published-profile", () => ({
  readPortfolioAccessStatus: vi.fn().mockResolvedValue(null),
  readPublicProfileByUsername: mocks.publicRead,
  resolvePublishedUsername: mocks.resolve,
}));
vi.mock("@/services/cv/get-response", () => ({ cvResponse: mocks.render }));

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
