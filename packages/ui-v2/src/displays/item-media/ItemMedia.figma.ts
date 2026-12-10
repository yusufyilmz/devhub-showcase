// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18660
// source=packages/ui-v2/src/displays/item-media/ItemMedia.tsx
// component=ItemMedia

import figma from "figma";

const instance = figma.selectedInstance;
const type = instance.getEnum("type", {
  image: "image",
  social: "social",
  video: "video",
});

export default {
  example: figma.code`<ItemMedia title="Example project" type=${JSON.stringify(type)} youtubeId="dQw4w9WgXcQ" />`,
  id: "mydevstudio-v2-item-media",
  imports: ['import { ItemMedia } from "@shared/ui-v2/item-media";'],
};
