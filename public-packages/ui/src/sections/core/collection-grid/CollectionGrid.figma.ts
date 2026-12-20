// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1385
// source=public-packages/ui/src/sections/core/collection-grid/CollectionGrid.tsx
// component=CollectionGrid

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const columns = instance.getEnum("Columns", { "1": 1, "2": 2, "3": 3, "4": 4 });

export default {
  example: figma.code`<CollectionGrid${renderProp("columns", columns)}>{/* Items */}</CollectionGrid>`,
  id: "mydevstudio-v2-collection-grid",
  imports: ['import { CollectionGrid } from "@mydevstudio/ui/collection-grid";'],
  metadata: { nestable: true },
};
