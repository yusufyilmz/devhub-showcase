// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { SectionLibrary } from "@internal/runtime/studio";
import { SectionLibraryProvider } from "@internal/runtime/studio";
import { type PortfolioProfile, profile, type SavedSectionTemplate } from "@internal/types";

import { SectionTemplatesEditor } from "./SectionTemplatesEditor";

const sampleProfile = profile as PortfolioProfile;

function renderEditor(library: SectionLibrary) {
  return render(
    <SectionLibraryProvider library={library}>
      <SectionTemplatesEditor onChange={() => {}} profile={sampleProfile} />
    </SectionLibraryProvider>,
  );
}

describe("SectionTemplatesEditor", () => {
  afterEach(cleanup);

  it("shows the library's load error instead of an empty library", async () => {
    const load = vi.fn(async () => ({
      error: "Sign in to access your private template library.",
      ok: false as const,
    }));
    const save = vi.fn<SectionLibrary["save"]>();

    renderEditor({ load, save });

    expect((await screen.findByRole("alert")).textContent).toBe(
      "Sign in to access your private template library.",
    );
    expect(load).toHaveBeenCalledTimes(1);
    expect(save).not.toHaveBeenCalled();
  });

  it("saves a new template through the library at the loaded revision", async () => {
    const load = vi.fn(async () => ({ ok: true as const, revision: 4, templates: [] }));
    const save = vi.fn(
      async ({ revision, templates }: { revision: number; templates: SavedSectionTemplate[] }) => ({
        ok: true as const,
        revision: revision + 1,
        templates,
      }),
    );

    renderEditor({ load, save });

    const button = await screen.findByRole("button", { name: "Save section template" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(button);

    await waitFor(() =>
      expect(save).toHaveBeenCalledWith({
        revision: 4,
        templates: [expect.objectContaining({ name: "My section template" })],
      }),
    );
  });
});
