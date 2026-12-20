// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18268
// source=public-packages/ui/src/navigation/search-bar/SearchBar.tsx
// component=SearchBar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const state = instance.getEnum("state", { filtered: "filtered", idle: "idle", loading: "loading" });
const filters = instance.getBoolean("Show filters")
  ? " categories={categories} selectedCategory={category} onCategoryChange={setCategory}"
  : "";
const showStatus = instance.getBoolean("Show result status");
const resultCount = showStatus && state !== "loading" ? " resultCount={resultCount}" : "";
const statusProp = showStatus ? "" : " showResultStatus={false}";

export default {
  example: figma.code`<SearchBar${renderProp("layout", layout)}${state === "loading" ? " loading" : ""}${state === "filtered" ? " onReset={clearFilters}" : ""}${filters}${resultCount}${statusProp} aria-label="Search" placeholder="Search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} />`,
  id: "mydevstudio-v2-search-filter-toolbar",
  imports: ['import { SearchBar } from "@mydevstudio/ui/search-bar";'],
};
