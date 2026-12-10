// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5456
// source=packages/ui-v2/src/socials/comment-composer/CommentComposer.tsx
// component=CommentComposer

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const compact =
  instance.getEnum("Viewport", {
    Desktop: "desktop",
    Mobile: "mobile",
  }) === "mobile";

export default {
  example: figma.code`<CommentComposer${renderProp("compact", compact)} />`,
  id: "mydevstudio-v2-comment-composer",
  imports: ['import { CommentComposer } from "@shared/ui-v2/comment-composer";'],
  metadata: { nestable: true },
};
