import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { id, services } from "../../__mocks__/fixtures";
import { PageBuilder, type PageBuilderProps } from "./PageBuilder";

const pageId = id(91);
const section = services();
const meta = {
  args: {
    assets: [{ bytes: 190, id: id(90), label: "Garden sketch", status: "approved" }],
    assetUrl: () => "/masonry/field-notes.svg",
    initial: {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "Gatherings" },
      revision: 1,
      sections: [],
      slug: "gatherings",
    },
    links: { original: "#original", preview: "#preview", release: "#release", site: "#site" },
    navigationLabels: { [pageId]: "Gatherings" },
    pageId,
    save: fn<PageBuilderProps["save"]>(async (_base, revision) => ({ revision: revision + 1 })),
    settings: {
      homePageId: pageId,
      navigation: [pageId],
      schemaVersion: 1,
      theme: "light",
      title: "The Garden",
    },
    snapshot: {
      base: 1,
      page: {
        document: {
          groups: [
            {
              id: id(81),
              slots: [
                {
                  id: id(82),
                  placements: [
                    {
                      id: id(83),
                      presentation: {
                        surface: "plain",
                        variant: "composition",
                        width: "contained",
                      },
                      sectionId: section.id,
                      visible: true,
                    },
                  ],
                },
              ],
            },
          ],
          schemaVersion: 2,
          title: "Gatherings",
        },
        sections: [section],
      },
      revision: 1,
    },
  },
  component: PageBuilder,
  id: "studio-pageforge-row-design",
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof PageBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ReadingHero: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const menu = within(canvasElement.ownerDocument.body);
    async function choose(label: string, value: string) {
      await userEvent.click(await canvas.findByRole("combobox", { name: label }));
      await userEvent.click(await menu.findByRole("option", { name: value }));
      await waitFor(() =>
        expect(menu.queryByRole("listbox", { hidden: true })).not.toBeInTheDocument(),
      );
    }
    await userEvent.click(canvas.getByRole("button", { name: "Page" }));
    await choose("Page heading", "First section heading");
    await choose("Site header", "Compact");
    await userEvent.click(canvas.getByText("Row 1"));
    await choose("Row width", "Full width");
    await choose("Row surface", "Gradient");
    await choose("Background image", "Garden sketch");
    const hero = canvasElement.querySelector('[data-page-width="bleed"]');
    if (!hero) throw new Error("Missing full-width row");
    const layers = getComputedStyle(hero).backgroundImage;
    await expect(layers).toMatch(/linear-gradient\(.*0\.76.*url\(.*field-notes\.svg/);
    await choose("Minimum height", "Half screen");
    await choose("Row spacing", "Tight");
    await choose("Row spacing", "Inherit");
    await choose("Content width", "Reading");
    await choose("Inner padding", "Roomy");
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    await expect(args.save).toHaveBeenCalledOnce();
    const saved = JSON.parse((args.save as typeof meta.args.save).mock.calls[0]?.[2] ?? "null");
    await expect(saved.document).toMatchObject({
      groups: [
        {
          backgroundAssetId: id(90),
          minHeight: "half",
          slots: [{ placements: [{ presentation: { padding: "roomy", width: "reading" } }] }],
          surface: "gradient",
          width: "bleed",
        },
      ],
      header: "compact",
      heading: "hero",
    });
    await expect(saved.document.groups[0]).not.toHaveProperty("gap");
  },
};

export const MotionPoster: Story = {
  args: {
    assets: [{ bytes: 190, id: id(90), label: "Garden film", motion: true, status: "approved" }],
    snapshot: {
      ...meta.args.snapshot,
      page: {
        ...meta.args.snapshot.page,
        document: {
          ...meta.args.snapshot.page.document,
          backgroundAssetId: id(90),
          backgroundMotion: true,
        },
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Page" }));
    await expect(await canvas.findByRole("combobox", { name: "Playback" })).toHaveTextContent(
      "Play on request",
    );
    for (const name of ["Crop", "Focal point", "Overlay"]) {
      await expect(canvas.getByRole("combobox", { name })).toBeVisible();
    }
  },
};

export const HideOnPhone: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    await userEvent.click(button("Phone"));
    await userEvent.click(button("Page"));
    await userEvent.click(canvas.getByText("Row 1"));
    const phone = canvas.getByRole("switch", { name: "Services · Phone" });
    phone.focus();
    await userEvent.keyboard(" ");
    await expect(canvas.queryByRole("heading", { name: "Services" })).toBeNull();
    await userEvent.click(button("Outline"));
    await userEvent.click(button("Show on all devices · Services"));
    await expect(canvas.getByRole("heading", { name: "Services" })).toBeVisible();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

export const InheritedColumnTheme: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Page" }));
    await userEvent.click(canvas.getByText("Row 1"));
    await userEvent.click(canvas.getByText("Column theme"));
    const reset = await canvas.findByRole("button", {
      name: "Reset Color mode to inherited value",
    });
    await expect(reset).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Mode: dark" }));
    await expect(reset).toBeEnabled();
    await expect(canvas.getByText("Dark · Column")).toBeVisible();
    await userEvent.click(reset);
    await expect(canvas.getByText("Light · Site")).toBeVisible();
  },
};
