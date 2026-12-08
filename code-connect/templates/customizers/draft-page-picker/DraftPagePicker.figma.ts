// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1533-6400
// source=packages/ui/src/customizers/draft-page-picker/DraftPagePicker.tsx
// component=DraftPagePicker

import figma from "figma";

const instance = figma.selectedInstance;
const switches = instance.findConnectedInstances(
  (item) => item.codeConnectId() === "mydevstudio-switch",
);
const pages = [1, 2, 3].map((number) => ({
  detail: instance.getString(`Page ${number} detail`) ?? "",
  id: `page-${number}`,
  included:
    number === 1 ||
    switches.length !== 3 ||
    switches[number - 1]?.getPropertyValue("state") === "on",
  name: instance.getString(`Page ${number} name`) ?? "",
  ...(number === 1 ? { required: true } : {}),
}));

export default {
  example: figma.code`<DraftPagePicker onIncludedChange={setPageIncluded} pages={${JSON.stringify(pages)}} />`,
  id: "mydevstudio-draft-page-picker",
  imports: ['import { DraftPagePicker } from "@shared/ui/customizers";'],
};
