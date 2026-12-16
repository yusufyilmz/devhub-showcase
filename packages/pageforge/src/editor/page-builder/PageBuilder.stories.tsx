import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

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
  title: "PageForge/Editor/Page Builder",
} satisfies Meta<typeof PageBuilder>;
export default meta;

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
      await userEvent.click(canvas.getByRole("combobox", { name: "Gallery layout" }));
      await userEvent.click(await menu.findByRole("option", { name }));
      await expect(canvas.getByText("Field notes").closest("[data-renderer]")).toHaveAttribute(
        "data-renderer",
        name.toLowerCase(),
      );
    }
    await userEvent.click(canvas.getByRole("button", { name: "Done" }));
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
