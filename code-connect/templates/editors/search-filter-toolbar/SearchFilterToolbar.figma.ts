// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18268
// source=packages/ui/src/editors/search-filter-toolbar/SearchFilterToolbar.tsx
// component=SearchFilterToolbar

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const loading = instance.getEnum("state", { filtered: false, idle: false, loading: true });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("layout", layout)}${renderProp("loading", loading)}`;

export default {
  example: figma.code`<SearchFilterToolbar${props} categories={categories} query="" selectedCategory="All" />`,
  id: "mydevstudio-search-filter-toolbar",
  imports: ['import { SearchFilterToolbar } from "@shared/ui/editors";'],
};
