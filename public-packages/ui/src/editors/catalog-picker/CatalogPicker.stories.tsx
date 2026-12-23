import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { PreviewFrame } from "../preview-frame";
import { CatalogPicker, type CatalogPickerProps } from "./CatalogPicker";
import { EditorTreeItem } from "./EditorTreeItem";

const meta = {
  args: { filterLabel: "Find a section", query: "" },
  component: CatalogPicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1355-5501",
    },
  },
  title: "UI/Editors/Catalog Picker",
} satisfies Meta<typeof CatalogPicker>;
export default meta;
type Story = StoryObj<typeof meta>;
const types = ["Services", "Gallery", "Timeline"];

function CatalogFixture({
  initial = "",
  viewport,
}: {
  initial?: string;
  viewport: CatalogPickerProps["viewport"];
}) {
  const [query, setQuery] = useState(initial);
  const [item, setItem] = useState("Services");
  const results = types.filter((type) => type.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <CatalogPicker
      filterLabel="Find a section"
      onQueryChange={setQuery}
      preview={
        <PreviewFrame address="portfolio.example/library">
          <p>{item} preview</p>
        </PreviewFrame>
      }
      query={query}
      state={results.length > 0 ? "results" : "empty"}
      viewport={viewport}
    >
      {results.map((type) => (
        <EditorTreeItem
          key={type}
          onSelect={() => setItem(type)}
          selected={item === type}
          title={type}
        />
      ))}
    </CatalogPicker>
  );
}

export const Wide: Story = { render: () => <CatalogFixture viewport="wide" /> };
export const Desktop: Story = { render: () => <CatalogFixture viewport="desktop" /> };
export const WideEmpty: Story = {
  render: () => <CatalogFixture initial="missing" viewport="wide" />,
};
export const DesktopEmpty: Story = {
  render: () => <CatalogFixture initial="missing" viewport="desktop" />,
};
export const Compact: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox", { name: "Find a section" }), "missing");
    await expect(canvas.getByRole("status")).toHaveTextContent("No matches.");
    await expect(canvas.getByText("Services preview")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Clear filter" }));
    await userEvent.click(canvas.getByRole("button", { name: "Gallery" }));
    await expect(canvas.getByText("Gallery preview")).toBeVisible();
  },
  render: () => (
    <div className="max-w-[343px]">
      <CatalogFixture viewport="compact" />
    </div>
  ),
};
export const CompactEmpty: Story = {
  render: () => (
    <div className="max-w-[343px]">
      <CatalogFixture initial="missing" viewport="compact" />
    </div>
  ),
};
export const Mobile: Story = {
  render: () => (
    <div className="max-w-[375px]">
      <CatalogFixture viewport="mobile" />
    </div>
  ),
};
export const MobileEmpty: Story = {
  render: () => (
    <div className="max-w-[375px]">
      <CatalogFixture initial="missing" viewport="mobile" />
    </div>
  ),
};

export const TreeStates: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=863-16828",
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Gallery" })).toHaveFocus();
    await expect(
      canvas.getByText("Services").closest('[data-slot="editor-tree-item"]'),
    ).toHaveClass("shadow-lg");
  },
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <EditorTreeItem key="default" title="Intro" />],
        ["Selected", <EditorTreeItem key="selected" selected title="About" />],
        ["Hidden", <EditorTreeItem hidden key="hidden" title="Draft" />],
        ["Locked", <EditorTreeItem key="locked" locked title="Contact" />],
        ["Dragging", <EditorTreeItem dragging key="dragging" title="Services" />],
        ["Focused", <EditorTreeItem key="focused" onSelect={() => {}} title="Gallery" />],
      ]}
    />
  ),
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        Compact,
        CompactEmpty,
        Desktop,
        DesktopEmpty,
        default: meta,
        Mobile,
        MobileEmpty,
        TreeStates,
        Wide,
        WideEmpty,
      }}
    />
  ),
};
