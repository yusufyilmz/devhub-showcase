// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5375
// source=public-packages/ui/src/navigation/search-bar/SearchBar.tsx
// component=SearchBar

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<SearchBar aria-label="Search"${figma.helpers.react.renderProp("defaultValue", instance.getString("Value"))} />`,
  id: "mydevstudio-v2-search-field",
  imports: ['import { SearchBar } from "@mydevstudio/ui/search-bar";'],
  metadata: { nestable: true },
};
