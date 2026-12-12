import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { CatalogItemCard, type CatalogItemCardProps } from "./CatalogItemCard";

const preview = (
  <div className="flex min-h-42 items-stretch gap-sm rounded-lg border border-border bg-card p-sm">
    <div className="flex w-24 flex-col gap-xs">
      {["Hero", "Gallery", "Menu", "Pricing"].map((label) => (
        <span
          className="rounded-md border-t border-border px-s py-xs text-sm font-medium leading-5.25"
          key={label}
        >
          {label}
        </span>
      ))}
    </div>
    <div className="flex flex-1 flex-col gap-s">
      <span className="h-2 w-2/3 rounded-full bg-muted-foreground/50" />
      <span className="h-1.5 w-full rounded-full bg-muted-foreground/20" />
      <span className="flex-1 rounded-lg bg-primary/20" />
    </div>
  </div>
);

const meta = {
  args: {
    kind: "template",
    metadata: "Flexible layout · Shared styles",
    preview,
    primaryAction: { href: "#use", label: "Use template" },
    secondaryAction: { href: "#preview", label: "View preview" },
    summary: "Start with a flexible foundation and make it your own.",
    title: "Your next idea",
  },
  component: CatalogItemCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Catalog Item Card",
} satisfies Meta<typeof CatalogItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Template: Story = {};
export const Page: Story = {
  args: { kind: "page", primaryAction: { href: "#add", label: "Add page" } },
};
export const App: Story = {
  args: { kind: "app", primaryAction: { href: "#add", label: "Add app" } },
};
export const Content: Story = {
  args: {
    kind: "content",
    primaryAction: { href: "#edit", label: "Edit" },
    secondaryAction: { href: "#preview", label: "Preview" },
  },
};
export const Selected: Story = {
  args: { state: "selected" },
  play: async ({ canvas }) => {
    const surface = canvas.getByRole("article");
    const preview = surface.querySelector("[data-slot='catalog-item-preview']");
    if (!preview) throw new Error("Missing catalogue preview");
    await expect(preview.parentElement).toBe(surface);
    await expect(getComputedStyle(surface).borderTopWidth).toBe("2px");
    await expect(getComputedStyle(surface).boxShadow).not.toBe("none");
  },
};
export const Unavailable: Story = { args: { state: "unavailable" } };

export const MediaZoom: Story = {
  args: { zoomPreview: true },
  render: (args) => (
    <div className="max-w-96">
      <CatalogItemCard {...args} />
    </div>
  ),
};

function CatalogSelection(args: CatalogItemCardProps) {
  const [selected, setSelected] = useState(false);
  return (
    <div className="grid max-w-96 gap-s">
      <CatalogItemCard
        {...args}
        state={selected ? "selected" : "default"}
        statusLabel={selected ? "Selected" : "Ready"}
      />
      <Button onClick={() => setSelected(!selected)} variant="outline">
        {selected ? "Clear selection" : "Select for demo"}
      </Button>
    </div>
  );
}

export const SelectionPlayground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Select for demo" }));
    await expect(canvas.getByText("Selected")).toBeVisible();
  },
  render: (args) => <CatalogSelection {...args} />,
};

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Select for demo" }));
    await expect(canvas.getByRole("button", { name: "Clear selection" })).toBeVisible();
  },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Template", <CatalogItemCard key="Template" {...args} kind="template" />],
        ["Page", <CatalogItemCard key="Page" {...args} {...Page.args} />],
        ["App", <CatalogItemCard key="App" {...args} {...App.args} />],
        ["Content", <CatalogItemCard key="Content" {...args} {...Content.args} />],
        ["Selected", <CatalogItemCard key="Selected" {...args} state="selected" />],
        ["Unavailable", <CatalogItemCard key="Unavailable" {...args} state="unavailable" />],
        ["Preview zoom", <CatalogItemCard key="Preview zoom" {...args} zoomPreview />],
        ["Interactive selection", <CatalogSelection key="Interactive selection" {...args} />],
      ]}
    />
  ),
};
