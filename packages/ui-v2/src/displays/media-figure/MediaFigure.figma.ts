// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2572-3215
// source=packages/ui-v2/src/displays/media-figure/MediaFigure.tsx
// component=MediaFigure

import figma from "figma";

const instance = figma.selectedInstance;
const caption = instance.getString("Caption#2572:3");
const showCaption = instance.getBoolean("Show caption#2572:4");

export default {
  example: figma.code`<MediaFigure${showCaption ? ` caption={${JSON.stringify(caption)}}` : ""}>{/* media */}</MediaFigure>`,
  id: "mydevstudio-v2-media-figure",
  imports: ['import { MediaFigure } from "@shared/ui-v2/media-figure";'],
};
