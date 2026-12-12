// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2572-3215
// source=packages/ui-v2/src/displays/media/Media.tsx
// component=Media

import figma from "figma";

const instance = figma.selectedInstance;
const caption = instance.getString("Caption#2572:3");
const showCaption = instance.getBoolean("Show caption#2572:4");

export default {
  example: figma.code`<Media${showCaption ? ` caption={${JSON.stringify(caption)}}` : ""}>{/* media */}</Media>`,
  id: "mydevstudio-v2-media-caption",
  imports: ['import { Media } from "@shared/ui-v2/media";'],
};
