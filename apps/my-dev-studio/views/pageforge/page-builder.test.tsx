// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PageBuilder } from "./page-builder";

const pageId = "10000000-0000-4000-8000-000000000001";
const siteId = "10000000-0000-4000-8000-000000000002";

describe("PageForge page builder", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("moves a section with focus recovery and keeps duplicated section content independent", async () => {
    render(
      <PageBuilder
        initial={{
          document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
          revision: 1,
          sections: [],
          slug: "home",
        }}
        pageId={pageId}
        pages={[{ id: pageId, title: "Home" }]}
        settings={{
          homePageId: pageId,
          navigation: [pageId],
          schemaVersion: 1,
          theme: "system",
          title: "Demo site",
        }}
        siteId={siteId}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Add section" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Heading" }), {
      target: { value: "Introduction" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Apply section changes" }));
    fireEvent.click(screen.getByRole("button", { name: "Add section" }));

    const move = screen.getByRole("button", { name: "Move Text up" });
    move.focus();
    fireEvent.click(move);
    const moved = screen.getByRole("button", { name: /^Text$/ });
    await waitFor(() => expect(document.activeElement).toBe(moved));

    fireEvent.click(screen.getByRole("button", { name: "Duplicate Introduction" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Heading" }), {
      target: { value: "Copy" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Apply section changes" }));
    fireEvent.click(screen.getByRole("button", { name: "Phone" }));
    const canvas = screen.getByRole("region", { name: "Page canvas" });
    expect(
      within(canvas)
        .getAllByRole("heading")
        .map(({ textContent }) => textContent),
    ).toEqual(["Home", "Text", "Introduction", "Copy"]);
    expect(screen.getByRole("button", { name: "Phone" }).getAttribute("aria-pressed")).toBe("true");
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ revision: 2 }));
    vi.stubGlobal("fetch", fetchMock);
    const inspector = screen.getByRole<HTMLInputElement>("textbox", { name: "Heading" });
    fireEvent.change(inspector, { target: { value: "Still in inspector" } });
    fireEvent.click(screen.getByRole("button", { name: "Save applied changes" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("Revision 2"));
    expect(inspector.value).toBe("Still in inspector");
    expect(String(fetchMock.mock.calls[0]?.[1]?.body)).not.toContain("Still in inspector");
  });
});
