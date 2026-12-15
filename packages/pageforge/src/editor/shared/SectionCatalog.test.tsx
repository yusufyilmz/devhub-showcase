// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pageForgeSectionDraftSchema, pageForgeSectionLimits } from "@shared/types/page";

import { createSection, sectionReferences } from "../../sections";
import { SectionCatalog } from "./SectionCatalog";

const asset = {
  bytes: 1024,
  id: "10000000-0000-4000-8000-000000000001",
  label: "At the table",
  status: "approved" as const,
};
const siteId = "10000000-0000-4000-8000-000000000002";

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

describe("Section catalog", () => {
  afterEach(cleanup);
  it("creates independent valid drafts and only uses the current site's images", () => {
    const add = vi.fn();
    render(
      <SectionCatalog
        assets={[asset]}
        assetUrl={(id) => `/api/studio/sites/${siteId}/assets/${id}`}
        onAdd={add}
      />,
    );
    for (const kind of [
      "Services",
      "Hero",
      "Profile",
      "Work",
      "Contact",
      "Gallery",
      "FAQ",
      "Mixed",
      "Heading",
      "Rich Text",
    ]) {
      click(kind);
      click(`Add ${kind} section`);
      const draft = pageForgeSectionDraftSchema.parse(add.mock.lastCall?.[0]);
      const images = sectionReferences(draft).assetId;
      expect([...new Set(images)]).toEqual(["Gallery", "Mixed"].includes(kind) ? [asset.id] : []);
      click("Back to catalog");
    }
    expect(new Set(add.mock.calls.map(([section]) => section.id)).size).toBe(10);
  });
  it("does not offer to insert missing images or overflow a section", () => {
    const destination = createSection(crypto.randomUUID());
    destination.document.content = Array.from({ length: pageForgeSectionLimits.children }, () => ({
      body: "Full",
      id: crypto.randomUUID(),
      kind: "text" as const,
    }));
    const add = vi.fn();
    render(
      <SectionCatalog
        assets={[]}
        assetUrl={(id) => `/api/studio/sites/${siteId}/assets/${id}`}
        destination={destination}
        onAdd={add}
      />,
    );
    click("Gallery");
    expect(screen.getByRole("status").textContent).toContain("Upload an image");
    click("Back to catalog");
    click("Profile");
    expect(screen.getByRole("status").textContent).toContain("enough room");
    click("Add Profile blocks");
    expect(add).not.toHaveBeenCalled();
  });
});
