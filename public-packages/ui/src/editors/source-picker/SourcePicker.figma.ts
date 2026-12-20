// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3080-48138
// source=public-packages/ui/src/editors/source-picker/SourcePicker.tsx
// component=SourcePicker

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  "All items": "all",
  "No saved items": "empty",
  "None selected": "none",
  "Own content": "own",
  "Selected items": "selected",
});
const source = state === "own" ? "" : " source={source}";
const items = state === "own" || state === "empty" ? "" : " items={sourceItems}";
const itemIds =
  state === "none" ? " itemIds={[]}" : state === "selected" ? " itemIds={selectedIds}" : "";

export default {
  example: figma.code`<SourcePicker${renderProp("showHeading", instance.getBoolean("Show heading"))}${source}${items}${itemIds} options={sourceOptions} onSourceChange={setSource} onItemIdsChange={setItemIds} />`,
  id: "mydevstudio-v2-source-picker",
  imports: ['import { SourcePicker } from "@mydevstudio/ui/source-picker";'],
};
