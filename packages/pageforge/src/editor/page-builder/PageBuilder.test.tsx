// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { type PageForgePageDraft, pageForgePageDraftSchema } from "@shared/types/page";

import { id, services } from "../../__mocks__/fixtures";
import { insertPageSection, placementFor } from "../../pages/editor";
import {
  acceptSectionProposal,
  createSection,
  reviewSectionProposal,
  type SectionHost,
  sectionCapabilities,
} from "../../sections";
import { PageBuilder, type PageBuilderProps } from "./PageBuilder";

// Every edit redraws the builder. A short history reaches the undo limit without 100 redraws.
const historyLimit = vi.hoisted(() => 3);
vi.mock("../../sections/history", async (importOriginal) => {
  const history = await importOriginal<typeof import("../../sections/history")>();
  return {
    ...history,
    createHistory: <T,>(present: T) => history.createHistory(present, historyLimit),
  };
});

const pageId = id(10);
const title = "Book your table";

function setup(create = false) {
  const page: PageForgePageDraft = {
    document: { groups: [], schemaVersion: 2, title: "Home" },
    sections: [],
  };
  const original = services();
  insertPageSection(page, original);
  const section = create ? createSection(id(11)) : original;
  const host: SectionHost = {
    assets: [],
    collections: [],
    commands: ["set"],
    pages: [],
    target: {
      ownerId: id(12),
      pageId,
      placementId: create ? id(13) : placementFor(page, original.id)!.id,
      revision: 3,
      sectionId: section.id,
      selection: create ? "section" : "header.title",
      siteId: id(14),
    },
  };
  const proposal = reviewSectionProposal(host, section, {
    commands: [{ fields: { header: { title } }, type: "set" }],
    registryVersion: sectionCapabilities.version,
    requestId: id(15),
    schemaVersion: sectionCapabilities.schemaVersion,
    target: host.target,
  });
  const assistant = {
    accept: vi.fn(async () => ({ section: acceptSectionProposal(host, section, proposal) })),
    propose: vi.fn(async () => ({
      body: "",
      heading: title,
      missingFacts: [],
      services: [],
      summary: "Invite guests to book",
      ticket: "review",
    })),
  };
  const save = vi.fn<PageBuilderProps["save"]>(async (_base, revision) => ({
    revision: revision + 1,
  }));
  const props: PageBuilderProps = {
    assets: [],
    assetUrl: () => "",
    initial: {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
      revision: 1,
      sections: [],
      slug: "home",
    },
    links: { original: "#original", preview: "#preview", release: "#release", site: "#site" },
    navigationLabels: { [pageId]: "Home" },
    pageId,
    save,
    sectionAssistant: assistant,
    settings: {
      homePageId: pageId,
      navigation: [pageId],
      schemaVersion: 1,
      theme: "light",
      title: "Dining",
    },
    snapshot: { base: 1, page, revision: host.target.revision },
  };
  return { assistant, page, props, save };
}

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function fill(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } });
}

async function review(create = false) {
  click(create ? "Draft a section with AI" : "Suggest a heading with AI");
  fill(create ? "Describe the section" : "Describe the heading", "Invite guests");
  click("Generate suggestion");
  await screen.findByText("Review suggestion");
}

describe("Page Builder section handoff", () => {
  afterEach(cleanup);

  it("still warns when the first unsaved edit has fallen out of undo history", () => {
    const { props } = setup();
    render(<PageBuilder {...props} />);
    click("Edit section");
    const heading = screen.getByRole("textbox", { name: "Heading" });
    const undo = screen.getByRole("button", { name: "Undo" });
    for (let i = 1; i <= historyLimit + 1; i++) fill("Heading", `Edit ${i}`);
    for (let i = 0; i < historyLimit; i++) fireEvent.click(undo);
    expect(heading).toHaveProperty("value", "Edit 1");
    expect(undo).toHaveProperty("disabled", true);
    expect(window.dispatchEvent(new Event("beforeunload", { cancelable: true }))).toBe(false);
    click("Cancel");
    expect(window.dispatchEvent(new Event("beforeunload", { cancelable: true }))).toBe(true);
  });

  it("warns before leaving unfinished and unsaved edits, but not after cancel or save", async () => {
    const { props } = setup();
    const canLeave = () => window.dispatchEvent(new Event("beforeunload", { cancelable: true }));
    render(<PageBuilder {...props} />);
    click("Edit section");
    expect(canLeave()).toBe(true);
    fill("Heading", title);
    expect(canLeave()).toBe(false);
    click("Cancel");
    expect(canLeave()).toBe(true);
    click("Edit section");
    fill("Heading", title);
    click("Done");
    expect(canLeave()).toBe(false);
    click("Save design");
    await screen.findByText("All changes saved");
    // React can paint the save message before the effect removes the unload warning.
    await waitFor(() => expect(canLeave()).toBe(true));
  });

  it("saves the same page after manual and reviewed edits and records a single page undo", async () => {
    const { props, save, assistant, page } = setup();
    const manual = render(<PageBuilder {...props} />);
    click("Edit section");
    fill("Heading", title);
    click("Done");
    click("Save design");
    await screen.findByText("All changes saved");
    const payload = save.mock.calls[0]![2];
    expect(pageForgePageDraftSchema.parse(JSON.parse(payload)).sections[0]).toMatchObject({
      document: { header: { title } },
    });
    manual.unmount();
    save.mockClear();

    render(<PageBuilder {...props} />);
    click("Edit section");
    await review();
    click("Discard");
    expect(assistant.accept).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Undo" }).hasAttribute("disabled")).toBe(true);
    await review();
    click("Apply changes");
    await screen.findByDisplayValue(title);
    click("Done");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Edit section" }));
    click("Undo");
    expect(screen.getByRole("button", { name: "Undo" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("heading", { name: "Services" })).toBeTruthy();
    click("Redo");
    expect(save).not.toHaveBeenCalled();
    click("Save design");
    await screen.findByText("All changes saved");
    expect(assistant.accept).toHaveBeenCalledExactlyOnceWith("review");
    expect(save).toHaveBeenCalledExactlyOnceWith(1, 3, payload);
    expect(page.sections[0]).toEqual(services());
  });

  it("requires another explicit save against the latest revision after a reviewed edit conflicts", async () => {
    const { props, page, save, assistant } = setup();
    const latest = structuredClone(page);
    latest.document.title = "Renamed in another tab";
    save.mockResolvedValueOnce({ conflict: { page: latest, revision: 4 } });
    render(<PageBuilder {...props} />);
    click("Edit section");
    await review();
    click("Apply changes");
    await screen.findByDisplayValue(title);
    click("Done");
    click("Save design");
    await screen.findByRole("dialog", { name: "Review save conflict" });
    expect(screen.getByText(latest.document.title)).toBeTruthy();
    click("Keep my changes for review");
    expect(save).toHaveBeenCalledTimes(1);
    const payload = save.mock.calls[0]![2];
    expect(save).toHaveBeenCalledWith(1, 3, payload);
    expect(screen.getByRole("heading", { name: title })).toBeTruthy();
    click("Save design");
    await screen.findByText("All changes saved");
    expect(save).toHaveBeenNthCalledWith(2, 1, 4, payload);
    expect(assistant.accept).toHaveBeenCalledTimes(1);
  });

  it("discards new proposals without changing the saved draft and can undo the accepted insertion", async () => {
    const { props, save, assistant } = setup(true);
    render(<PageBuilder {...props} />);
    click("Add");
    await review(true);
    click("Discard");
    expect(assistant.accept).not.toHaveBeenCalled();
    expect(screen.getByText("Saved draft")).toBeTruthy();
    await review(true);
    click("Add section");
    await screen.findByDisplayValue(title);
    click("Done");
    expect(screen.getAllByRole("button", { name: "Edit section" })).toHaveLength(2);
    click("Undo");
    expect(screen.getAllByRole("button", { name: "Edit section" })).toHaveLength(1);
    expect(screen.getByText("Saved draft")).toBeTruthy();
    expect(save).not.toHaveBeenCalled();
    expect(assistant.accept).toHaveBeenCalledExactlyOnceWith("review");
  });
});
