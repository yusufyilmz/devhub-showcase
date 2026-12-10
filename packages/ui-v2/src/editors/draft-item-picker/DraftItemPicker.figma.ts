// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1533-6400
// source=packages/ui-v2/src/editors/draft-item-picker/DraftItemPicker.tsx
// component=DraftItemPicker

import figma from "figma";

const instance = figma.selectedInstance;
const firstLabel = instance.getString("Page 1 name");
const secondLabel = instance.getString("Page 2 name");
const thirdLabel = instance.getString("Page 3 name");
const firstDetail = instance.getString("Page 1 detail");
const secondDetail = instance.getString("Page 2 detail");
const thirdDetail = instance.getString("Page 3 detail");

export default {
  example: figma.code`<DraftItemPicker label="Pages" items={[{ id: homeId, label: ${JSON.stringify(firstLabel)}, detail: ${JSON.stringify(firstDetail)}, included: true, required: true }, { id: menuId, label: ${JSON.stringify(secondLabel)}, detail: ${JSON.stringify(secondDetail)}, included: isMenuIncluded }, { id: diningId, label: ${JSON.stringify(thirdLabel)}, detail: ${JSON.stringify(thirdDetail)}, included: isDiningIncluded }]} onIncludedChange={setIncluded} />`,
  id: "mydevstudio-v2-draft-item-picker",
  imports: ['import { DraftItemPicker } from "@shared/ui-v2/draft-item-picker";'],
};
