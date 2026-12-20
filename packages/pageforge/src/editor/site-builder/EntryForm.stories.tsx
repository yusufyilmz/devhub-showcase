import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { EntryForm } from "./EntryForm";

const meta = {
  args: {
    collection: {
      entries: [],
      kind: "post",
      pageIds: [],
      revision: 1,
      slug: "notes",
      title: "Notes",
    },
    save: fn(async () => {}),
  },
  component: EntryForm,
} satisfies Meta<typeof EntryForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NewPost: Story = {
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "Entry title" });
    await userEvent.type(title, "Studio update");
    await expect(title).toHaveValue("Studio update");
    await expect(canvas.getByRole("textbox", { name: "Byline" })).toBeVisible();
  },
};

export const NewProduct: Story = {
  args: {
    collection: { ...meta.args.collection, kind: "product", slug: "prints", title: "Prints" },
  },
};

export const EditProperty: Story = {
  args: {
    collection: { ...meta.args.collection, kind: "property", slug: "studios", title: "Studios" },
    entry: {
      availability: "available",
      body: "A bright studio with a separate workspace.",
      location: "Riverside",
      price: { amount: 1250, currency: "EUR" },
      revision: 2,
      slug: "garden-studio",
      status: "draft",
      summary: "Ground-floor studio",
      tags: ["studio", "garden"],
      title: "Garden studio",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "URL slug" })).toHaveAttribute("readonly");
    await expect(canvas.getByRole("textbox", { name: "Location" })).toHaveValue("Riverside");
  },
};
