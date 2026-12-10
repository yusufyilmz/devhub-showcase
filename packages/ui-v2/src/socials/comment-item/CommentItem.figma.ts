// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5437
// source=packages/ui-v2/src/socials/comment-item/CommentItem.tsx
// component=CommentItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<CommentItem${renderProp("author", instance.getString("Author#709:27"))}${renderProp("time", instance.getString("Time#709:28"))}${renderProp("body", instance.getString("Body#709:29"))} />`,
  id: "mydevstudio-v2-comment-item",
  imports: ['import { CommentItem } from "@shared/ui-v2/comment-item";'],
  metadata: { nestable: true },
};
