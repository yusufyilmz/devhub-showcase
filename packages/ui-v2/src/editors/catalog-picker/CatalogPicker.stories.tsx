import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { EditorTreeItem } from "../editor-tree-item";
import { PreviewFrame } from "../preview-frame";
import { CatalogPicker, type CatalogPickerProps } from "./CatalogPicker";

const meta = {
  args: { filterLabel: "Find a section", query: "" },
  component: CatalogPicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-5501",
    },
  },
  title: "UI V2/Editors/Catalog Picker",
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
  const selected = results.includes(item) ? item : results[0];
  return (
    <CatalogPicker
      filterLabel="Find a section"
      onQueryChange={setQuery}
      preview={
        <PreviewFrame address="portfolio.example/library">
          <p>{selected} preview</p>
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
          selected={selected === type}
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
