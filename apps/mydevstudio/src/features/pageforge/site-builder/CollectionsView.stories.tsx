import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { CollectionsView } from "./CollectionsView";

const entry = {
  body: "",
  revision: 1,
  slug: "spring-menu",
  status: "published" as const,
  summary: "",
  tags: [],
  title: "A short spring menu",
};
const collection = {
  entries: [
    entry,
    { ...entry, slug: "pantry-shelf", status: "withdrawn" as const, title: "The pantry shelf" },
    { ...entry, slug: "table", status: "draft" as const, title: "At the kitchen table" },
  ],
  kind: "post" as const,
  pageIds: ["home"],
  revision: 1,
  slug: "journal",
  title: "Kitchen journal",
};
const meta = {
  args: {
    collection,
    collections: [collection],
    live: {
      entries: [
        { changed: true, slug: "spring-menu" },
        { changed: false, slug: "pantry-shelf" },
      ],
      slug: "journal",
    },
    locale: "en",
    pages: [{ id: "home", title: "Home" }],
    publicUrl: "https://kitchen.example.com/journal",
    save: fn(async () => {}),
    saveEntry: fn(async () => {}),
    siteId: "olive",
    staged: true,
  },
  component: CollectionsView,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-22087",
    },
  },
} satisfies Meta<typeof CollectionsView>;
export default meta;
type Story = StoryObj<typeof meta>;
export const CurrentAndStaged: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Live · Changes pending")).toBeVisible();
    await expect(canvas.getByText("Live · Removal pending")).toBeVisible();
    await expect(canvas.getByText("Draft only")).toBeVisible();
  },
};
export const Empty: Story = {
  args: { collection: undefined, collections: [], live: undefined, publicUrl: undefined },
};
export const NoEntries: Story = {
  args: { collection: { ...collection, entries: [] }, live: undefined, publicUrl: undefined },
};
export const Saved: Story = { args: { entry, result: "saved" } };
export const PrivatePages: Story = { args: { locale: "tr", staged: false } };
export const Stale: Story = { args: { entry, result: "stale" } };
export const Invalid: Story = { args: { result: "invalid" } };
