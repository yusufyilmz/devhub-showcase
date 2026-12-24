import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { instantiatePageForgeTemplate } from "../../catalog/templates/templates";
import { pageEditor } from "../../document/pages";
import { createPageForgeTransfer, readPageForgeTransfer } from "../../document/transfer/transfer";
import { ReviewDraft } from "./ReviewDraft";

const site = instantiatePageForgeTemplate({
  choices: ["intro"],
  home: "intro",
  key: "portfolio@1",
  title: "Studio",
});
const [first] = site.pages;
if (!first) throw new Error("Missing example page");
const design = pageEditor.groupOriginal({ ...structuredClone(first), revision: 1 });
pageEditor.insertPageSection(design, pageEditor.createStarterSection([], "faq"));
const listId = crypto.randomUUID();
design.sections.push({
  document: {
    items: [{ title: "Opening hours", url: "https://example.com/hours" }],
    kind: "list",
    schemaVersion: 1,
  },
  id: listId,
});
design.document.groups.push({
  id: crypto.randomUUID(),
  slots: [
    {
      id: crypto.randomUUID(),
      placements: [
        {
          id: crypto.randomUUID(),
          presentation: { surface: "plain", variant: "links", width: "contained" },
          sectionId: listId,
          visible: true,
        },
      ],
    },
  ],
});
const raw = JSON.stringify(
  createPageForgeTransfer({ ...site, pages: [{ ...first, design }] }, true),
);
const meta = {
  args: {
    apply: async () => {},
    result: {
      ...readPageForgeTransfer(raw),
      digest: "sample",
      fields: [],
      mode: "file",
      raw,
      requestId: "demo",
    },
  },
  component: ReviewDraft,
  title: "PageForge/Site Builder/Review Draft",
} satisfies Meta<typeof ReviewDraft>;
export default meta;
export const SavedDesign: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/Opening hours/)).toBeVisible();
    await expect(canvas.getByText(/https:\/\/example\.com\/hours/)).toBeVisible();
    await expect(canvas.queryByRole("link")).toBeNull();
    await userEvent.click(canvas.getByText(/Review content and links/));
    await expect(canvas.getByText(/Can we book a private room/)).toBeVisible();
  },
};

const photo = crypto.randomUUID();
const illustrated = structuredClone(design);
const firstGroup = illustrated.document.groups[0];
if (!firstGroup) throw new Error("Missing example group");
firstGroup.backgroundAssetId = photo;
const content = JSON.stringify(
  createPageForgeTransfer(
    {
      ...site,
      pages: [{ ...first, design: illustrated }],
      resources: {
        assets: [
          {
            id: photo,
            label: "Beach at dusk",
            png: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
          },
        ],
        collections: [
          {
            entries: [
              {
                body: "https://example.com/private",
                slug: "summer",
                status: "draft",
                summary: "Trip",
                tags: ["weekend"],
                title: "Summer",
              },
              {
                body: "Unpublished notes",
                slug: "spring",
                status: "withdrawn",
                summary: "Trip",
                tags: [],
                title: "Spring",
              },
            ],
            kind: "post",
            pageIds: [first.id],
            slug: "journal",
            title: "Travel journal",
          },
        ],
      },
    },
    true,
  ),
);

export const WithResources: StoryObj<typeof meta> = {
  args: { result: { ...meta.args.result, ...readPageForgeTransfer(content), raw: content } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Beach at dusk")).toBeVisible();
    await userEvent.click(canvas.getByText(/Travel journal/));
    await expect(canvas.getByText(/Summer · draft/)).toBeVisible();
    await expect(canvas.getByText(/Spring · withdrawn/)).toBeVisible();
    await expect(canvas.getByText(/Linked pages/)).toBeVisible();
    await expect(canvas.queryByRole("link")).toBeNull();
  },
};
