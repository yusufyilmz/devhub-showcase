import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";
import { profile } from "@internal/types";

const { workspace, read } = vi.hoisted(() => ({ read: vi.fn(), workspace: vi.fn() }));
vi.mock(import("@/lib/auth"), () => ({ requireWorkspace: workspace }));

import { GET } from "./route";

const saved = {
  id: "alice",
  profile: { ...profile, cvLanguage: "tr", name: "Alex Demo" },
  revision: 3,
};
const download = (query = "") => GET(new Request(`https://editor.example/api/cv${query}`));

describe("Private saved CV", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    workspace.mockResolvedValue({ readProfile: read });
    read.mockResolvedValue(saved);
  });

  it("uses the saved CV language and renders a private PDF with the selected disposition", async () => {
    const pdf = await download("?profileId=alice&revision=3&view=1");
    expect(pdf.status).toBe(200);
    expect(pdf.headers.get("cache-control")).toBe("private, no-store");
    expect(pdf.headers.get("content-disposition")).toContain("inline");
    expect(pdf.headers.get("content-language")).toBe("tr");
    expect(pdf.headers.get("x-profile-revision")).toBe("3");
    expect(
      Buffer.from(await pdf.arrayBuffer())
        .subarray(0, 5)
        .toString(),
    ).toBe("%PDF-");
  });

  it("denies an expired session before reading the draft", async () => {
    workspace.mockRejectedValue(new ProfileAccessError());
    const response = await download();
    expect(response.status).toBe(403);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(read).not.toHaveBeenCalled();
  });

  it("denies another account's identifier and stale previews", async () => {
    expect((await download("?profileId=bob")).status).toBe(404);
    expect((await download("?profileId=alice&revision=2")).status).toBe(409);
  });

  it("allows retry after a broken document without exposing its contents", async () => {
    read.mockResolvedValueOnce({ ...saved, profile: { name: "Private name" } });
    const error = await download();
    expect(error.status).toBe(503);
    expect(await error.text()).not.toContain("Private name");
    expect((await download()).headers.get("content-disposition")).toContain("attachment");
  });
});
