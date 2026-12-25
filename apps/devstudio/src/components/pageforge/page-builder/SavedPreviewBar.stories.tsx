import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SavedPreviewBar } from "./SavedPreviewBar";

const meta = {
  args: {
    editorId: "home",
    locale: "en",
    original: false,
    revision: 3,
    siteId: "olive",
    siteTitle: "Olive Kitchen",
    stale: false,
    title: "Home",
  },
  component: SavedPreviewBar,
} satisfies Meta<typeof SavedPreviewBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Original: Story = {
  args: { original: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Back to editor" })).toHaveAttribute(
      "href",
      "/studio/sites/olive/pages/home?builder=original",
    );
  },
};
export const SavedDesign: Story = { args: { designRevision: 4 } };
export const ChangedSource: Story = { args: { designRevision: 4, locale: "tr", stale: true } };
