import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";
import { createCvVariant, profile } from "@internal/types";

const { workspace, read } = vi.hoisted(() => ({ read: vi.fn(), workspace: vi.fn() }));
vi.mock(import("@/lib/auth"), () => ({ requireWorkspace: workspace }));
vi.mock(import("@internal/lib/services/cv-library"), () => ({ readCvVariant: read }));

import { GET } from "./route";

const version = createCvVariant(profile, 1, 'Developer "CV"');
const owner = { readProfile: async () => ({ id: "alice" }) };
const download = () =>
  GET(new Request(`https://editor.example/api/cv-variants/${version.id}/pdf`), {
    params: Promise.resolve({ id: version.id }),
  });

describe("CV version PDF", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    workspace.mockResolvedValue(owner);
  });

  it("renders a saved private version in the verified workspace only", async () => {
    read.mockResolvedValue({ revision: 4, variant: version });
    const result = await download();
    expect(read).toHaveBeenCalledWith(version.id, owner);
    expect(result.headers.get("x-cv-library-revision")).toBe("4");
    expect(result.headers.get("cache-control")).toBe("private, no-store");
    expect(result.headers.get("content-disposition")).toBe(
      'attachment; filename="Developer__CV_.pdf"',
    );
    expect(
      Buffer.from(await result.arrayBuffer())
        .subarray(0, 5)
        .toString(),
    ).toBe("%PDF-");
  });

  it("denies expired sessions without reading any library", async () => {
    workspace.mockRejectedValue(new ProfileAccessError());
    expect((await download()).status).toBe(403);
    expect(read).not.toHaveBeenCalled();
  });

  it("does not fall back to another profile or variant", async () => {
    read.mockResolvedValue(null);
    expect((await download()).status).toBe(404);
  });
});
