// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18612
// source=packages/ui/src/displays/media/Media.tsx
// component=Media

import figma from "figma";

const instance = figma.selectedInstance;

const type = instance.getEnum("type", { image: "image", social: "social", video: "video" });
const hover = instance.getPropertyValue("state") === "cover-hover";
const caption = instance.getBoolean("Show caption#3368:136")
  ? instance.getString("Caption#3368:130")
  : undefined;
const showDetails = type === "image" && instance.getBoolean("Show details#3496:0");
const details = showDetails
  ? {
      description: instance.getString("Description#3496:18"),
      label: instance.getString("Category#3496:6"),
      link: instance.getBoolean("Show link#3496:30")
        ? { href: "/portfolio", label: instance.getString("Link label#3496:24") }
        : undefined,
      title: instance.getString("Heading#3496:12"),
    }
  : undefined;
const source =
  type === "image"
    ? showDetails
      ? 'imageUrl="/examples/orbit-brand.svg"'
      : 'imageUrl="/examples/atlas-interface.svg"'
    : type === "video"
      ? 'youtubeId="dQw4w9WgXcQ"'
      : 'sourceUrl="https://www.instagram.com/p/ABC123/"';
export default {
  example: figma.code`<Media title="Example project" ${source}${figma.helpers.react.renderProp("data-state", hover ? "cover-hover" : undefined)}${figma.helpers.react.renderProp("caption", caption)}${figma.helpers.react.renderProp("details", details)} />`,
  id: "mydevstudio-v2-media",
  imports: ['import { Media } from "@shared/ui/media";'],
  metadata: { nestable: true },
};
