import { beforeEach, describe, expect, it, vi } from "vitest";

import { loadCvLibraryAction, saveCvLibraryAction } from "./actions";

const mock = vi.hoisted(() => ({
  allowed: vi.fn(),
  load: vi.fn(),
  save: vi.fn(),
  workspace: vi.fn(),
}));

vi.mock(import("@/lib/auth"), () => ({
  actionOriginAllowed: mock.allowed,
  requireWorkspace: mock.workspace,
}));
vi.mock(import("@internal/lib/services/cv-library"), () => ({
  loadCvLibrary: mock.load,
  saveCvLibrary: mock.save,
}));

const owner = { readProfile: async () => ({ id: "profile-one" }) };
const input = { revision: 3, variants: [] };

describe("CV version actions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mock.allowed.mockResolvedValue(true);
    mock.workspace.mockResolvedValue(owner);
  });

  it("uses only the verified workspace and keeps the separate library revision", async () => {
    mock.load.mockResolvedValue({ ok: true, ...input });
    mock.save.mockResolvedValue({ error: "Revision conflict", ok: false });
    await expect(loadCvLibraryAction("profile-one")).resolves.toEqual({ ok: true, ...input });
    expect(mock.load).toHaveBeenCalledWith(owner);
    await expect(saveCvLibraryAction("profile-one", input)).resolves.toEqual({
      error: "Revision conflict",
      ok: false,
    });
    expect(mock.save).toHaveBeenCalledWith(input, owner);
  });

  it("denies a tab from another account before it can load or overwrite a version", async () => {
    await expect(loadCvLibraryAction("profile-two")).resolves.toMatchObject({ ok: false });
    await expect(saveCvLibraryAction("profile-two", input)).resolves.toMatchObject({ ok: false });
    expect(mock.load).not.toHaveBeenCalled();
    expect(mock.save).not.toHaveBeenCalled();
  });

  it("checks the action origin before opening a workspace", async () => {
    mock.allowed.mockResolvedValue(false);
    await expect(loadCvLibraryAction("profile-one")).resolves.toMatchObject({ ok: false });
    await expect(saveCvLibraryAction("profile-one", input)).resolves.toMatchObject({ ok: false });
    expect(mock.workspace).not.toHaveBeenCalled();
  });
});
