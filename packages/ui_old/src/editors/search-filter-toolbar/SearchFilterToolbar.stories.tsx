import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchFilterToolbar } from "./SearchFilterToolbar";

const categories = ["All", "Business", "Portfolio", "Content"];

function Example({
  initialQuery = "",
  initialCategory = "All",
  loading = false,
  layout = "wide",
}: {
  initialQuery?: string;
  initialCategory?: string;
  loading?: boolean;
  layout?: "wide" | "compact";
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  return (
    <SearchFilterToolbar
      categories={categories}
      layout={layout}
      loading={loading}
      onCategoryChange={setCategory}
      onQueryChange={setQuery}
      onReset={() => {
        setQuery("");
        setCategory("All");
      }}
      query={query}
      resultCount={8}
      selectedCategory={category}
    />
  );
}

const meta = {
  args: {},
  component: Example,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Editors/Search Filter Toolbar",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
export const Filtered: Story = {
  args: { initialCategory: "Business", initialQuery: "coffee shop" },
};
export const Loading: Story = { args: { loading: true } };
export const Compact: Story = { args: { initialCategory: "Portfolio", layout: "compact" } };
