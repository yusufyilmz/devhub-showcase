// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5375
// source=packages/ui/src/navigation/search-field/SearchField.tsx
// component=SearchField

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<SearchField aria-label="Search"${figma.helpers.react.renderProp("defaultValue", instance.getString("Value#709:8"))} />`,
  id: "mydevstudio-v2-search-field",
  imports: ['import { SearchField } from "@shared/ui/search-field";'],
  metadata: { nestable: true },
};
