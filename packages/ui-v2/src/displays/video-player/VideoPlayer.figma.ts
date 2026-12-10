// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2572-3245
// source=packages/ui-v2/src/displays/video-player/VideoPlayer.tsx
// component=VideoPlayer

import figma from "figma";

const instance = figma.selectedInstance;
const caption = instance.getString("Caption#2572:9");
const showCaption = instance.getBoolean("Show caption#2572:13");
const source = instance.getEnum("Source", { Embed: "embed", Native: "native" });
const viewport = instance.getEnum("Viewport", { Narrow: "narrow", Wide: "wide" });

export default {
  example: figma.code`<VideoPlayer title="Example project video" source=${JSON.stringify(source)} viewport=${JSON.stringify(viewport)} youtubeId="dQw4w9WgXcQ" src="https://example.com/walkthrough.mp4"${showCaption ? ` caption={${JSON.stringify(caption)}}` : ""} />`,
  id: "mydevstudio-v2-video-player",
  imports: ['import { VideoPlayer } from "@shared/ui-v2/video-player";'],
};
