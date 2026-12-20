import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import type { PageForgeCollectionProjection, PageForgeSectionNode } from "@internal/types/page";

import { BindingFields } from "./BindingFields";

const journal = {
  entries: [{ slug: "spring", summary: "Lunch on the terrace", tags: [], title: "Spring menu" }],
  kind: "post",
  page: 1,
  slug: "news",
  tags: [],
  title: "News",
  total: 1,
} satisfies PageForgeCollectionProjection;
const card = {
  body: "Check back soon",
  id: "10000000-0000-4000-8000-000000000001",
  kind: "card",
  title: "At our table",
} satisfies PageForgeSectionNode;
const source = { collection: "news", entry: "spring", kind: "post" } as const;

const meta = {
  args: { collections: [journal], node: card, refresh: fn() },
  component: BindingFields,
  render: function Editor(args) {
    const [current, setCurrent] = useState(args.node);
    const draft = structuredClone(current);
    return (
      <div className="grid w-full max-w-xs gap-sm">
        <BindingFields
          {...args}
          node={draft}
          refresh={() => {
            setCurrent(draft);
            args.refresh();
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof BindingFields>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CardFields: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const menu = within(canvasElement.ownerDocument.body);
    const title = canvas.getByRole("combobox", { name: "Title source" });
    const body = canvas.getByRole("combobox", { name: "Body source" });
    await userEvent.click(title);
    await userEvent.click(await menu.findByRole("option", { name: "News · Spring menu" }));
    await waitFor(() => expect(title).toHaveFocus());
    await userEvent.click(body);
    await userEvent.click(
      await menu.findByRole("option", { name: "News · Spring menu · Summary" }),
    );
    await waitFor(() => expect(body).toHaveFocus());
    await expect(title).toHaveTextContent("Spring menu");
    await expect(body).toHaveTextContent("Summary");
    await userEvent.click(title);
    await userEvent.click(await menu.findByRole("option", { name: "Use my text" }));
    await expect(title).toHaveTextContent("Use my text");
    await expect(body).toHaveTextContent("Summary");
    await expect(args.refresh).toHaveBeenCalledTimes(3);
  },
};

export const MissingEntry: Story = {
  args: {
    collections: [],
    node: { ...card, titleSource: { binding: { ...source, field: "title" } } },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("unavailable");
    await expect(canvas.getByRole("combobox", { name: "Title source" })).toBeEnabled();
  },
};

export const EmptyCollection: Story = {
  args: { collections: [{ ...journal, entries: [], total: 0 }] },
};

export const TextField: Story = {
  args: {
    node: { binding: { ...source, field: "title" }, body: card.body, id: card.id, kind: "text" },
  },
};
