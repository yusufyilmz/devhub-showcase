import styles from "../shared/builder-dock.module.css";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { SectionCatalog } from "./SectionCatalog";

const meta = {
  args: {
    assets: [],
    assetUrl: () => "/masonry/field-notes.svg",
    onAdd: fn(),
  },
  component: SectionCatalog,
  render: (args) => (
    <div className={styles.tools}>
      <div className="grid w-full max-w-xs gap-sm">
        <SectionCatalog {...args} />
      </div>
    </div>
  ),
  title: "PageForge/Section Builder/Section Catalog",
} satisfies Meta<typeof SectionCatalog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ImportSection: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Import shop or event" }));
    const back = canvas.getByRole("button", { name: "Back to catalog" });
    await expect(back).toHaveFocus();
    await expect(canvas.getByRole("textbox", { name: "Section JSON" })).toBeVisible();
    await userEvent.click(back);
    await expect(canvas.getByRole("searchbox", { name: "Find a section" })).toBeVisible();
  },
};

export const BrowseServices: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show more sections" }));
    await userEvent.click(canvas.getByRole("button", { name: "Service carousel" }));
    await expect(canvas.getByRole("button", { name: "Back to catalog" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("combobox", { name: "Service layout" }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Tabs" }),
    );
    await userEvent.click(
      await canvas.findByRole("button", { name: "Add Service carousel section" }),
    );
    await expect(args.onAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        document: expect.objectContaining({
          content: [expect.objectContaining({ collection: "tabs" })],
        }),
      }),
    );
  },
};

export const InsertFeatureBlocks: Story = {
  args: {
    assets: [
      {
        bytes: 190,
        id: "10000000-0000-4000-8000-000000000002",
        label: "Illustrated journal",
        status: "approved",
      },
    ],
    destination: {
      document: {
        content: [],
        header: { title: "Existing section" },
        kind: "composition",
        schemaVersion: 2,
      },
      id: "10000000-0000-4000-8000-000000000001",
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await expect(canvas.queryByRole("button", { name: "Import shop or event" })).toBeNull();
    await userEvent.type(canvas.getByRole("searchbox", { name: "Find a section" }), "Atlas");
    await userEvent.click(canvas.getByRole("button", { name: "Features · Product Bento" }));
    await userEvent.click(canvas.getByRole("combobox", { name: "Feature layout" }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Walkthrough" }),
    );
    await userEvent.click(
      await canvas.findByRole("button", { name: "Add Features · Product Bento blocks" }),
    );
    await expect(args.onAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        document: expect.objectContaining({
          content: [
            expect.objectContaining({ heading: "What Atlas can do", kind: "text" }),
            expect.objectContaining({ collection: "walkthrough" }),
          ],
        }),
      }),
    );
  },
};

export const FictionalConversation: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox", { name: "Find a section" }), "conversation");
    const conversation = canvas.getByRole("button", { name: "Assistant conversation" });
    await expect(within(conversation).getByText(/^Sample · Assistant conversation/)).toBeVisible();
    await userEvent.click(conversation);
    await expect(canvas.getByText(/Sample exchange between a fictional visitor/)).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Add Assistant conversation section" }),
    );
    await expect(args.onAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        document: expect.objectContaining({
          content: [
            expect.objectContaining({
              children: [
                expect.objectContaining({ kind: "card", title: "Visitor" }),
                expect.objectContaining({ kind: "card", title: "Assistant" }),
              ],
            }),
          ],
        }),
      }),
    );
  },
};
