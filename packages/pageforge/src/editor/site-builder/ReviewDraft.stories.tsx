import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { pageEditor } from "../../pages";
import { instantiatePageForgeTemplate } from "../../templates/templates";
import { createPageForgeTransfer, readPageForgeTransfer } from "../../transfer/transfer";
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
  title: "PageForge/Site/Review Draft",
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
