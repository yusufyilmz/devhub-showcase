// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2572-3215
// source=public-packages/ui/src/displays/media/Media.tsx
// component=Media

import figma from "figma";

const instance = figma.selectedInstance;
const caption = instance.getString("Caption");
const showCaption = instance.getBoolean("Show caption");

export default {
  example: figma.code`<Media${showCaption ? ` caption={${JSON.stringify(caption)}}` : ""}>{/* media */}</Media>`,
  id: "mydevstudio-v2-media-caption",
  imports: ['import { Media } from "@mydevstudio/ui/media";'],
};
