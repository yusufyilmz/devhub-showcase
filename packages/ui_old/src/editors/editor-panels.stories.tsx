import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { cardStoryImages } from "../storybook/card-story-images";
import { CollectionEntryEditor } from "./collection-entry-editor/CollectionEntryEditor";
import { ImportReview } from "./import-review/ImportReview";
import { InlineEditor } from "./inline-editor/InlineEditor";
import { MediaPicker } from "./media-picker/MediaPicker";
import { SectionInspector } from "./section-inspector/SectionInspector";

const meta = { title: "UI Old/Editors/Editor Panels" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const addAsset = fn();
export const Media: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add Morning landscape" }));
    await expect(addAsset).toHaveBeenCalledWith("morning");
    await expect(canvas.getByText(/Upload images to your site/)).toBeVisible();
  },
  render: () => (
    <div className="grid gap-md">
      <MediaPicker
        assets={[
          {
            alt: "Illustrated morning landscape",
            id: "morning",
            src: cardStoryImages.morning,
            title: "Morning landscape",
          },
        ]}
        description="Choose an image from this site’s assets."
        onAdd={addAsset}
        title="Browse assets"
      />
      <MediaPicker
        assets={[]}
        description="Your approved images appear here."
        onAdd={addAsset}
        title="Media library"
      />
    </div>
  ),
};

const cancelImport = fn();
export const Import: Story = {
  play: async ({ canvas, userEvent }) => {
    for (const apply of canvas.getAllByRole("button", { name: "Apply" }))
      await expect(apply).toBeDisabled();
    await userEvent.click(
      within(canvas.getByRole("region", { name: "Nothing selected" })).getByRole("button", {
        name: "Cancel",
      }),
    );
    await expect(cancelImport).toHaveBeenCalled();
  },
  render: () => (
    <div className="grid gap-md">
      <ImportReview
        onCancel={cancelImport}
        onSelectItem={fn()}
        options={[{ id: "headline", label: "Headline" }]}
        state="unselected"
      />
      <ImportReview onCancel={cancelImport} state="empty" />
      <ImportReview onCancel={cancelImport} state="invalid" />
    </div>
  ),
};

const editText = fn();
export const InlineText: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Edit text" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(editText).toHaveBeenCalled();
  },
  render: () => (
    <div className="grid gap-md">
      <InlineEditor
        currentText="Build a page for your next project."
        onEdit={editText}
        state="selected"
      />
      <InlineEditor currentText="This section is read only." />
    </div>
  ),
};

export const SectionDetails: Story = {
  render: () => (
    <div className="grid gap-md">
      <SectionInspector
        fields={[
          { label: "Section name", value: "Introduction" },
          { label: "Heading", value: "Share your work with the world" },
          { label: "Visible", value: "Shown on the page" },
        ]}
        onEdit={fn()}
        title="Section inspector"
      />
      <SectionInspector title="Section inspector" />
    </div>
  ),
};

const addItem = fn();
export const CollectionEmpty: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add item" }));
    await expect(addItem).toHaveBeenCalled();
  },
  render: () => (
    <CollectionEntryEditor
      description="Add an item to start this collection."
      onAdd={addItem}
      onCancel={fn()}
      title="Collection entries"
    />
  ),
};
