import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MAX_CV_BYTES } from "@internal/lib/services/cv-file";
import { extractedCv } from "@internal/test/fixtures/cv-import-fixture";

const mocks = vi.hoisted(() => ({
  extract: vi.fn(),
  getUser: vi.fn(),
  limit: vi.fn(),
}));

vi.mock("@mydevstudio/services/auth/server", () => ({
  createClient: async () => ({ auth: { getUser: mocks.getUser } }),
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowCvImport: mocks.limit }));
vi.mock("@internal/assistant", () => ({
  CvImportModel: class {
    extract = mocks.extract;
  },
}));
vi.mock("@/env", () => ({ env: process.env }));

import { cvImportStatus, extractCvImport } from "./cv-import";

function cvForm(file: File = new File(["%PDF-1.7\nExample CV"], "cv.pdf")) {
  const form = new FormData();
  form.set("cv", file);
  return form;
}

describe("CV import service", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv("OPENAI_API_KEY", "test-placeholder");
    vi.stubEnv("REDIS_URL", "https://redis.example");
    vi.stubEnv("REDIS_TOKEN", "test-placeholder");
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "confirmed-owner" } },
      error: null,
    });
    mocks.limit.mockResolvedValue(true);
    mocks.extract.mockResolvedValue(extractedCv);
  });
  afterEach(() => vi.unstubAllEnvs());

  it("reports whether import is configured to a confirmed user", async () => {
    expect(await cvImportStatus()).toEqual({ enabled: true, ok: true });
    vi.stubEnv("OPENAI_API_KEY", "");
    expect(await cvImportStatus()).toEqual({ enabled: false, ok: true });
  });

  it("requires a confirmed identity before processing or reporting status", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });
    expect(await cvImportStatus()).toMatchObject({ ok: false, status: 403 });
    expect(await extractCvImport(cvForm())).toMatchObject({ ok: false, status: 403 });
    expect(mocks.extract).not.toHaveBeenCalled();
  });

  it("fails closed when import is not configured, without a paid call", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    expect(await extractCvImport(cvForm())).toMatchObject({ ok: false, status: 503 });
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.extract).not.toHaveBeenCalled();
  });

  it("validates the upload before the quota or the model", async () => {
    expect(await extractCvImport(cvForm(new File(["not a pdf"], "cv.pdf")))).toMatchObject({
      ok: false,
      status: 400,
    });
    expect(await extractCvImport(new FormData())).toMatchObject({ ok: false, status: 400 });
    const two = cvForm();
    two.append("cv", new File(["%PDF-1.7\nSecond"], "second.pdf"));
    expect(await extractCvImport(two)).toMatchObject({ ok: false, status: 400 });
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.extract).not.toHaveBeenCalled();
  });

  it("rejects an oversized CV before the quota or the model", async () => {
    const bytes = new Uint8Array(MAX_CV_BYTES + 1);
    bytes.set(new TextEncoder().encode("%PDF-1.7\n"));
    expect(await extractCvImport(cvForm(new File([bytes], "cv.pdf")))).toMatchObject({
      ok: false,
      status: 413,
    });
    expect(mocks.extract).not.toHaveBeenCalled();
  });

  it("returns a quota result without calling the model", async () => {
    mocks.limit.mockResolvedValue(false);
    expect(await extractCvImport(cvForm())).toMatchObject({ ok: false, status: 429 });
    expect(mocks.extract).not.toHaveBeenCalled();
  });

  it("uses the verified identity for the quota and returns review data without saving", async () => {
    const result = await extractCvImport(cvForm());
    expect(result).toEqual({ ok: true, result: extractedCv });
    expect(mocks.limit).toHaveBeenCalledExactlyOnceWith("confirmed-owner");
    expect(mocks.extract).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ mime: "application/pdf" }),
      expect.any(AbortSignal),
    );
  });

  it("maps model failures to a 503 result that does not echo the error", async () => {
    mocks.extract.mockRejectedValueOnce(new Error("upstream said secret-detail"));
    const result = await extractCvImport(cvForm());
    expect(result).toMatchObject({ ok: false, status: 503 });
    expect(JSON.stringify(result)).not.toContain("secret-detail");
  });
});
