import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { id, services } from "../../__mocks__/fixtures";
import { createSection } from "../../sections";
import { PageBuilder, type PageBuilderProps } from "./PageBuilder";

const pageId = "10000000-0000-4000-8000-000000000001";
const assets = [
  {
    bytes: 190,
    id: "10000000-0000-4000-8000-000000000002",
    label: "Illustrated journal",
    status: "approved",
  },
  {
    bytes: 220,
    id: "10000000-0000-4000-8000-000000000003",
    label: "Color palette",
    status: "approved",
  },
] satisfies PageBuilderProps["assets"];
const meta = {
  args: {
    assets,
    assetUrl: (key) =>
      key === assets[0]?.id ? "/masonry/field-notes.svg" : "/masonry/color-study.svg",
    initial: {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "Illustrations" },
      revision: 1,
      sections: [],
      slug: "illustrations",
    },
    links: { original: "#original", preview: "#preview", release: "#release", site: "#site" },
    navigationLabels: { [pageId]: "Illustrations" },
    pageId,
    save: fn<PageBuilderProps["save"]>(async (_base, revision) => ({ revision: revision + 1 })),
    settings: {
      homePageId: pageId,
      navigation: [pageId],
      schemaVersion: 1,
      theme: "light",
      title: "Print shop",
    },
    snapshot: null,
  },
  component: PageBuilder,
  id: "studio-pageforge-page-builder",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Original/Page Builder",
} satisfies Meta<typeof PageBuilder>;
export default meta;

function splitSnapshot(): PageBuilderProps["snapshot"] {
  const section = services();
  const contact = createSection(id(50));
  contact.document.header = { title: "Contact" };
  const placement = {
    id: id(6),
    presentation: {
      padding: "tight",
      surface: "plain",
      variant: "composition",
      width: "contained",
    },
    sectionId: section.id,
    visible: true,
  } as const;
  return {
    base: 1,
    page: {
      document: {
        groups: [
          {
            id: id(5),
            slots: [
              { id: id(8), placements: [placement] },
              {
                id: id(9),
                placements: [{ ...placement, id: id(7), sectionId: contact.id, visible: false }],
              },
            ],
          },
        ],
        schemaVersion: 2,
        title: "Events",
      },
      sections: [section, contact],
    },
    revision: 1,
  };
}

export const ArrangeColumns: StoryObj<typeof meta> = {
  args: { snapshot: splitSnapshot() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("Outline");
    await userEvent.click(canvas.getByText("Row options"));
    await click("Combine columns");
    const preview = within(await body.findByRole("dialog", { name: "Combine columns" }));
    await waitFor(() => expect(preview.getByText("Hidden")).toBeVisible());
    await userEvent.click(preview.getByRole("button", { name: "Cancel" }));
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await click("Move section · Services");
    const destination = await body.findByRole("button", {
      name: "Row 1 · Right column · At the end",
    });
    destination.focus();
    await userEvent.keyboard("{Enter}");
    await click("Combine columns");
    await userEvent.click(await body.findByRole("button", { name: "Apply layout" }));
    await waitFor(() => expect(canvas.getByText("Full width")).toBeVisible());
    await click("Undo");
    await click("Outline");
    await waitFor(() => expect(canvas.getByText("Right column")).toBeVisible());
    await click("Redo");
    await click("Save design");
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null").document.groups[0].slots).toMatchObject([
      {
        id: id(8),
        placements: [
          { id: id(7), visible: false },
          { id: id(6), presentation: { padding: "tight" } },
        ],
      },
    ]);
  },
};

function conflictingSave() {
  return fn<PageBuilderProps["save"]>(async (_base, revision) =>
    revision === 0
      ? {
          conflict: {
            page: {
              document: {
                groups: [],
                schemaVersion: 2,
                seo: { description: "Sketches and prints" },
                title: "Published works",
              },
              sections: [],
            },
            revision: 3,
          },
        }
      : { revision: revision + 1 },
  );
}

export const CompareBeforeRetry: StoryObj<typeof meta> = {
  args: { save: conflictingSave() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const save = args.save as typeof meta.args.save;
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    const dialog = within(await body.findByRole("dialog", { name: "Review save conflict" }));
    await waitFor(() => expect(dialog.getByText("Illustrations")).toBeVisible());
    await expect(dialog.getByText("Published works")).toBeVisible();
    await expect(dialog.getByText("Sketches and prints")).toBeVisible();
    await userEvent.click(dialog.getByRole("button", { name: "Keep my changes for review" }));
    await expect(save).toHaveBeenCalledTimes(1);
    await userEvent.click(await canvas.findByRole("button", { name: "Save design" }));
    await canvas.findByText("All changes saved");
    await expect(save).toHaveBeenNthCalledWith(2, 1, 3, save.mock.calls[0]?.[2]);
  },
};

export const UseSavedVersion: StoryObj<typeof meta> = {
  args: { save: conflictingSave() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    await body.findByRole("dialog", { name: "Review save conflict" });
    await userEvent.keyboard("{Escape}");
    await userEvent.click(await canvas.findByRole("button", { name: "Save design" }));
    await expect(args.save).toHaveBeenNthCalledWith(2, 1, 0, expect.any(String));
    await userEvent.click(await body.findByRole("button", { name: "Use saved version" }));
    await expect(
      await canvas.findByRole("heading", { name: "Page design · Published works" }),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Open saved preview" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(
      canvas.getByRole("heading", { name: "Page design · Illustrations" }),
    ).toBeVisible();
    await expect(args.save).toHaveBeenCalledTimes(2);
  },
};

export const EditServiceBlocks: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent, args }) => {
    const button = (name: string | RegExp) => canvas.getByRole("button", { name });
    await userEvent.click(button("Add"));
    await userEvent.click(button("Add services"));
    await userEvent.click(button(/3 · Private dining/i));
    await userEvent.click(button("Duplicate block"));
    await expect(button("Undo")).toBeEnabled();
    await userEvent.click(button("Undo"));
    await userEvent.click(button("Redo"));
    await userEvent.click(button("Move block up"));
    const title = canvas.getByRole("textbox", { name: "Title" });
    await userEvent.clear(title);
    await userEvent.type(title, "Studio lunch");
    await userEvent.click(button("Done"));
    await userEvent.click(button("Undo"));
    await expect(canvas.queryByText("Studio lunch")).not.toBeInTheDocument();
    await userEvent.click(button("Redo"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    const items = JSON.parse(saved ?? "null").sections[0].document.content[1].children;
    await expect(items).toMatchObject([
      { item: { title: "Studio lunch" } },
      { item: { title: "Private dining" } },
      { item: { title: "Catering" } },
    ]);
    await expect(items[0].id).not.toEqual(items[1].id);
  },
};

export const CancelSection: StoryObj<typeof meta> = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    const canLeave = () =>
      canvasElement.ownerDocument.defaultView?.dispatchEvent(
        new Event("beforeunload", { cancelable: true }),
      );
    await expect(canLeave()).toBe(true);
    await click("Add");
    await click("Add FAQ");
    await click("1 · faq");
    await click("Add question");
    await expect(canvas.getAllByRole("textbox", { name: "Question" })).toHaveLength(3);
    await expect(canLeave()).toBe(false);
    await click("Cancel");
    await expect(canLeave()).toBe(true);
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await expect(canvas.queryByText("Before your visit")).not.toBeInTheDocument();
  },
};

export const SectionUndoLimit: StoryObj<typeof meta> = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const canLeave = () =>
      canvasElement.ownerDocument.defaultView?.dispatchEvent(
        new Event("beforeunload", { cancelable: true }),
      );
    await userEvent.click(button("Add"));
    await userEvent.click(button("Add FAQ"));
    await userEvent.click(button("Done"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    await userEvent.click(button("Edit section"));
    await expect(canLeave()).toBe(true);
    await userEvent.click(canvas.getByText("Structure"));
    const header = canvas.getByRole("switch", { name: "Show header" });
    const undo = button("Undo");
    // The first edit survives when the 50 most recent edits are undone.
    for (let i = 0; i < 51; i++) await userEvent.click(header);
    for (let i = 0; i < 50; i++) await userEvent.click(undo);
    await expect(undo).toBeDisabled();
    await expect(canLeave()).toBe(false);
    await expect(canvas.queryByText("Before your visit")).not.toBeInTheDocument();
    await userEvent.click(button("Done"));
    await userEvent.click(button("Save design"));
    await canvas.findByText("All changes saved");
    await expect(canLeave()).toBe(true);
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null").sections[0].document.header).toMatchObject({
      enabled: false,
      title: "Before your visit",
    });
  },
};

export const UndoAllSectionEdits: StoryObj<typeof meta> = {
  play: async ({ args, canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add");
    await click("Add FAQ");
    await click("Done");
    await click("Edit section");
    await click("1 · faq");
    await click("Add question");
    await click("Undo");
    await click("Done");
    // With no section edits left, page undo still reverses the insertion.
    await click("Undo");
    await expect(canvas.queryByText("Before your visit")).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const GalleryLayouts: StoryObj<typeof meta> = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Add" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add gallery" }));
    await userEvent.click(canvas.getByRole("button", { name: /1 · gallery/i }));
    const [caption] = canvas.getAllByRole("textbox", { name: "Caption" });
    if (!caption) throw new Error("Missing gallery caption field");
    await userEvent.type(caption, "Field notes");
    for (const name of ["Masonry", "Cards"]) {
      await userEvent.click(await canvas.findByRole("combobox", { name: "Gallery layout" }));
      await userEvent.click(await menu.findByRole("option", { name }));
      await expect(canvas.getByText("Field notes").closest("[data-renderer]")).toHaveAttribute(
        "data-renderer",
        name.toLowerCase(),
      );
    }
    await userEvent.click(await canvas.findByRole("button", { name: "Done" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    await canvas.findByText("All changes saved");
    const save = args.save as typeof meta.args.save;
    const saved = save.mock.calls.at(-1)?.[2];
    await expect(JSON.parse(saved ?? "null")).toMatchObject({
      sections: [
        {
          document: {
            content: [
              {
                images: [
                  { alt: "Illustrated journal", assetId: assets[0]?.id, caption: "Field notes" },
                  { alt: "Color palette", assetId: assets[1]?.id },
                ],
                kind: "gallery",
                layout: "cards",
              },
            ],
          },
        },
      ],
    });
  },
};

export const CopySection: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent, args }) => {
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("Add");
    await click("Add FAQ");
    await userEvent.click(canvas.getByText("Structure"));
    await userEvent.type(canvas.getByRole("textbox", { name: "Section anchor" }), "questions");
    await click("Done");
    await click("Outline");
    await click("Duplicate section");
    await click("1 · faq");
    const first = canvas.getAllByRole("textbox", { name: "Question" })[0];
    if (!first) throw new Error("Missing first question");
    await userEvent.clear(first);
    await userEvent.type(first, "Do you deliver?");
    await click("Done");
    await click("Save design");
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    const [original, copy] = JSON.parse(saved ?? "null").sections;
    await expect(copy.id).not.toEqual(original.id);
    await expect(copy.document.content[0].id).not.toEqual(original.document.content[0].id);
    await expect(original.document.anchor).toBe("questions");
    await expect(copy.document.anchor).not.toBe("questions");
    await expect(copy.document.content[0].items[0].id).not.toEqual(
      original.document.content[0].items[0].id,
    );
    await expect(copy.document.content[0].items[0].question).toBe("Do you deliver?");
    await expect(original.document.content[0].items[0].question).toBe(
      "Can we book a private room?",
    );
  },
};

export const MoveAndRestore: StoryObj<typeof meta> = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const menu = within(canvasElement.ownerDocument.body);
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    const choose = async (name: string, option: string | RegExp) => {
      await userEvent.click(await canvas.findByRole("combobox", { name }));
      await userEvent.click(await menu.findByRole("option", { name: option }));
    };
    await click("Add");
    await click("Add services");
    await userEvent.click(canvas.getByText("Structure"));
    await choose("Cover image", "Illustrated journal");
    await userEvent.click(await canvas.findByRole("switch", { name: "Show cover" }));
    await userEvent.click(canvas.getByRole("switch", { name: "Show cover" }));
    await click("1 · Make it an occasion");
    await choose("Move to", /Group 1/);
    await click("Undo");
    await click("Redo");
    await click("Done");
    await click("Save design");
    await canvas.findByText("All changes saved");
    const saved = (args.save as typeof meta.args.save).mock.calls.at(-1)?.[2];
    const section = JSON.parse(saved ?? "null").sections[0].document;
    await expect(section.cover).toMatchObject({ assetId: assets[0]?.id, enabled: true });
    await expect(section.content).toHaveLength(1);
    await expect(section.content[0].children[2]).toMatchObject({
      heading: "Make it an occasion",
      kind: "text",
    });
  },
};
