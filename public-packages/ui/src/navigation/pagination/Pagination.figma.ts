// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4786
// source=public-packages/ui/src/navigation/pagination/Pagination.tsx
// component=Pagination

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("viewport", {
  narrow: "narrow",
  wide: "wide",
});

export default {
  example: figma.code`<Pagination${renderProp("viewport", viewport)} page={1} pageCount={12} />`,
  id: "mydevstudio-v2-pagination",
  imports: ['import { Pagination } from "@mydevstudio/ui/pagination";'],
  metadata: { nestable: true },
};
