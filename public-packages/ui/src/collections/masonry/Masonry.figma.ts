// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1372-3010
// source=public-packages/ui/src/collections/masonry/Masonry.tsx
// component=Masonry

import figma from "figma";

const instance = figma.selectedInstance;
const columns = instance.getEnum("Viewport", {
  Compact: 1,
  Wide: 3,
});

export default {
  example: figma.code`<Masonry columns={${JSON.stringify(columns)}}>
  {/* cards */}
</Masonry>`,
  id: "mydevstudio-v2-masonry",
  imports: ['import { Masonry } from "@mydevstudio/ui/masonry";'],
};
