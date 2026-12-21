// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createEmptyProfile, cvLibraryWriteSchema } from "@internal/types";

import { CvVersions } from "./CvVersions";
import { OwnerCvLibrary } from "./OwnerCvLibrary";

const actions = vi.hoisted(() => ({ load: vi.fn(), save: vi.fn() }));
vi.mock("../../../app/api/cv-variants/actions", () => ({
  loadCvLibraryAction: actions.load,
  saveCvLibraryAction: actions.save,
}));
const snapshot = {
  id: "private-profile",
  profile: createEmptyProfile({ email: "alex@example.test" }),
  revision: 7,
  updatedAt: "2026-01-01",
};

describe("saved CV versions", () => {
  afterEach(cleanup);
  it("binds changes to the opened profile, saves at the library revision, downloads, then removes", async () => {
    actions.load.mockResolvedValue({ ok: true, revision: 2, variants: [] });
    actions.save.mockImplementation(async (_id, input) => {
      const library = cvLibraryWriteSchema.parse(input);
      return { ok: true, revision: library.revision + 1, variants: library.variants };
    });
    render(
      <OwnerCvLibrary profileId={snapshot.id}>
        <CvVersions snapshot={snapshot} />
      </OwnerCvLibrary>,
    );
    const button = (name: string) => screen.getByRole("button", { name });
    await waitFor(() =>
      expect(button("Create fresh version from profile").hasAttribute("disabled")).toBe(false),
    );
    expect(actions.load).toHaveBeenCalledWith(snapshot.id);
    fireEvent.click(button("Create fresh version from profile"));
    expect(screen.queryByRole("link", { name: "Download saved version" })).toBeNull();
    fireEvent.click(button("Save CV versions"));
    const link = await screen.findByRole("link", { name: "Download saved version" });
    const [profileId, library] = actions.save.mock.calls[0] ?? [];
    expect(profileId).toBe(snapshot.id);
    expect(library).toMatchObject({ revision: 2, variants: [{ sourceRevision: 7 }] });
    expect(link.getAttribute("href")).toBe(`/api/cv-variants/${library.variants[0].id}/pdf`);
    fireEvent.click(button("Remove version"));
    fireEvent.click(button("Save CV versions"));
    await waitFor(() =>
      expect(actions.save).toHaveBeenLastCalledWith(snapshot.id, { revision: 3, variants: [] }),
    );
  });
});
