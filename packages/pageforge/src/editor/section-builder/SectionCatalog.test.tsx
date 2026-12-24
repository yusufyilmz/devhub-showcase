// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pageForgeSectionDraftSchema, pageForgeSectionLimits } from "@internal/types/page";

import { createSection, sectionReferences } from "../../document/sections";
import { readSection, serializeSection } from "../../document/sections/documents";
import { ComposedSection } from "../../renderer/ComposedSection";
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

function showPublishedSection(value: unknown) {
  const section = readSection(serializeSection(pageForgeSectionDraftSchema.parse(value)));
  render(
    <ComposedSection
      assetUrl={() => "/photo"}
      hrefForPage={() => undefined}
      section={section}
      width="contained"
    />,
  );
}

describe("Section catalog", () => {
  afterEach(cleanup);
  it("keeps example destinations out of the draft until the author replaces them", () => {
    const add = vi.fn();
    const catalog = render(<SectionCatalog assets={[]} assetUrl={() => ""} onAdd={add} />);
    click("Import shop or event");
    for (const example of ["Shop example", "Event example"]) {
      click(example);
      click("Preview import");
      click("Add imported section");
      expect(add).not.toHaveBeenCalled();
    }
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Section JSON" });
    const data = JSON.parse(input.value);
    data.registration.action.href = "https://studio.example/workshops";
    fireEvent.change(input, { target: { value: JSON.stringify(data) } });
    click("Preview import");
    click("Add imported section");
    expect(add).toHaveBeenCalledOnce();
    catalog.unmount();
    showPublishedSection(add.mock.calls[0]?.[0]);
    expect(screen.getByText("Anna Cruz")).toBeDefined();
    expect(screen.getByText("Beginners")).toBeDefined();
    expect(screen.getByRole("link", { name: "Reserve a place" }).getAttribute("href")).toBe(
      "https://studio.example/workshops",
    );
  });
  it("removes the preview when a referenced image loses approval", () => {
    const add = vi.fn();
    const props = { assetUrl: () => "/photo", onAdd: add };
    const { rerender } = render(<SectionCatalog {...props} assets={[asset]} />);
    click("Import shop or event");
    fireEvent.change(screen.getByRole("textbox", { name: "Section JSON" }), {
      target: {
        value: JSON.stringify({
          items: [{ id: "plate", image: { alt: "Clay plate", src: asset.id }, title: "Plate" }],
          layout: "editorial",
        }),
      },
    });
    click("Preview import");
    expect(screen.getByRole("button", { name: "Add imported section" })).toBeDefined();
    rerender(<SectionCatalog {...props} assets={[{ ...asset, status: "revoked" }]} />);
    expect(screen.getByRole("alert")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Add imported section" })).toBeNull();
    expect(add).not.toHaveBeenCalled();
  });
  it("previews validated shop data and discards a stale preview after source changes", () => {
    const add = vi.fn();
    const catalog = render(
      <SectionCatalog assets={[asset]} assetUrl={() => "/photo"} onAdd={add} />,
    );
    click("Import shop or event");
    const input = screen.getByRole("textbox", { name: "Section JSON" });
    const change = (value: string) => fireEvent.change(input, { target: { value } });
    const json = JSON.stringify({
      items: [
        {
          actionLabel: "Order now",
          category: "Lighting",
          href: "https://store.example/lamp",
          id: "lamp",
          price: "€30",
          title: "Lamp",
        },
        { category: "Tableware", id: "vase", title: "Vase" },
      ],
      layout: "filtered",
      title: "Lighting",
    });
    change(json);
    click("Preview import");
    expect(screen.getByText("https://store.example/lamp")).toBeDefined();
    expect(add).not.toHaveBeenCalled();
    change("{}");
    expect(screen.queryByRole("button", { name: "Add imported section" })).toBeNull();
    click("Preview import");
    expect(screen.getByRole("alert")).toBeDefined();
    change(json);
    click("Preview import");
    click("Add imported section");
    expect(add).toHaveBeenCalledOnce();
    expect(add.mock.calls[0]?.[0].document.header.title).toBe("Lighting");
    catalog.unmount();
    showPublishedSection(add.mock.calls[0]?.[0]);
    expect(screen.getByText("€30")).toBeDefined();
    expect(screen.getByRole("link", { name: "Order now" }).getAttribute("href")).toBe(
      "https://store.example/lamp",
    );
    click("Tableware");
    expect(screen.queryByText("Lamp")).toBeNull();
    expect(screen.getByText("Vase")).toBeDefined();
  });
  it("creates independent valid drafts and only uses the current site's images", () => {
    const add = vi.fn();
    render(
      <SectionCatalog
        assets={[asset]}
        assetUrl={(id) => `/api/studio/sites/${siteId}/assets/${id}`}
        onAdd={add}
      />,
    );
    expect(
      screen.getByRole("button", { description: "At our table", name: "Gallery" }),
    ).toBeDefined();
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
