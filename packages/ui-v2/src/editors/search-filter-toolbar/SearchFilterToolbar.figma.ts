// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18268
// source=packages/ui-v2/src/editors/search-filter-toolbar/SearchFilterToolbar.tsx
// component=SearchFilterToolbar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const state = instance.getEnum("state", { filtered: "filtered", idle: "idle", loading: "loading" });

export default {
  example: figma.code`<SearchFilterToolbar${renderProp("layout", layout)}${state === "loading" ? " loading" : ""}${state === "filtered" ? " onReset={clearFilters}" : ""} categories={categories} query={query} selectedCategory={category} onQueryChange={setQuery} onCategoryChange={setCategory} />`,
  id: "mydevstudio-v2-search-filter-toolbar",
  imports: ['import { SearchFilterToolbar } from "@shared/ui-v2/search-filter-toolbar";'],
};
