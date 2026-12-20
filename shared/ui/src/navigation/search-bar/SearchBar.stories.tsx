import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SearchBar, type SearchBarProps } from "./SearchBar";

const meta = {
  args: { "aria-label": "Search", placeholder: "Search" },
  component: SearchBar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Search Bar",
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: { onChange: () => {}, onClear: () => {}, value: "Design system" },
};

export const ClearSearch: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("searchbox", { name: "Search templates" });
    await userEvent.type(field, "Services");
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(field).toHaveValue("");
    await expect(canvas.queryByRole("button", { name: "Clear search" })).toBeNull();
  },
  render: () => <SearchExample label="Search templates" />,
};

function SearchExample({ label, initialValue = "" }: { label: string; initialValue?: string }) {
  const [value, setValue] = useState(initialValue);
  return (
    <SearchBar
      aria-label={label}
      onChange={(event) => setValue(event.target.value)}
      onClear={() => setValue("")}
      placeholder="Search"
      value={value}
    />
  );
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Empty", <SearchExample key="empty" label="Search components" />],
        [
          "Filled with clear action",
          <SearchExample
            initialValue="Design system"
            key="filled-with-clear-action"
            label="Search patterns"
          />,
        ],
        ["Disabled", <SearchBar key="disabled" {...args} aria-label="Search themes" disabled />],
      ]}
    />
  ),
};

const filterDesign = {
  design: {
    type: "figma",
    url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=868-18268",
  },
  layout: "padded",
};

function FilterExample({ value, selectedCategory = "All", ...args }: SearchBarProps) {
  const [query, setQuery] = useState(String(value ?? ""));
  const [category, setCategory] = useState(selectedCategory);
  return (
    <SearchBar
      {...args}
      onCategoryChange={setCategory}
      onChange={(event) => setQuery(event.currentTarget.value)}
      onReset={() => {
        setQuery("");
        setCategory("All");
      }}
      selectedCategory={category}
      value={query}
    />
  );
}

const filters = { categories: ["All", "Content", "Media"], layout: "wide" } as const;

export const Idle: Story = {
  args: filters,
  parameters: filterDesign,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("searchbox");
    await expect(field.closest('[data-slot="search-bar"]')).toHaveClass("shadow-xs");
    const chip = canvas.getByRole("button", { name: "Media" }).closest('[data-slot="tag"]');
    await expect(chip).toHaveClass("shadow-sm");
    await userEvent.type(field, "gallery");
    await userEvent.click(canvas.getByRole("button", { name: "Media" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Media filter active");
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(field).toHaveValue("");
    await expect(canvas.getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
  render: (args) => <FilterExample {...args} />,
};

export const SearchOnly: Story = {
  args: { layout: "wide" },
  parameters: filterDesign,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("searchbox");
    await userEvent.type(field, "Projects");
    await expect(field).toHaveValue("Projects");
    await expect(canvas.queryByRole("group")).toBeNull();
    await expect(canvas.queryByRole("status")).toBeNull();
  },
};

export const Filtered: Story = {
  args: { ...filters, resultCount: 1, selectedCategory: "Media", value: "gallery" },
  parameters: filterDesign,
  render: (args) => <FilterExample {...args} />,
};
export const Loading: Story = {
  args: { ...filters, loading: true },
  parameters: filterDesign,
  render: (args) => <FilterExample {...args} />,
};
export const Compact: Story = {
  args: { ...filters, layout: "compact" },
  parameters: filterDesign,
  render: (args) => (
    <div className="grid max-w-[343px] gap-sm">
      <FilterExample {...args} aria-label="Search templates" resultCount={24} />
      <FilterExample
        {...args}
        aria-label="Search media"
        resultCount={1}
        selectedCategory="Media"
        value="gallery"
      />
      <FilterExample {...args} aria-label="Search pages" loading />
    </div>
  ),
};
