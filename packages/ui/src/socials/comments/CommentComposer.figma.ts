// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5456
// source=packages/ui/src/socials/comments/Comments.tsx
// component=CommentComposer

import figma from "figma";

const viewport = figma.selectedInstance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
});
const emoji = viewport === "desktop" ? figma.code` onEmoji={openEmojiPicker}` : null;

export default {
  example: figma.code`<CommentComposer onSubmit={sendComment}${emoji} />`,
  id: "mydevstudio-comment-composer",
  imports: ['import { CommentComposer } from "@shared/ui/socials";'],
};
