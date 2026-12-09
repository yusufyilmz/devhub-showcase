// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=8-297
// source=packages/ui/src/core/avatar.tsx
// component=Avatar

import figma from "figma";

import { jsxText, text } from "../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const image = layer.getEnum("type", { "avatar image": true, "avatar initials": false });
const initials = jsxText(text(layer, "CN", "CN"));
const avatar = figma.code`
  <Avatar size="lg">
    ${image ? figma.code`<AvatarImage src={avatarUrl} alt="Profile photo" />` : null}
    <AvatarFallback>${initials}</AvatarFallback>
  </Avatar>
`;

export default {
  example: image
    ? figma.code`
    function ProfileAvatar({ avatarUrl }) {
      return (${avatar});
    }
  `
    : avatar,
  id: "shadcn-foundation-avatar",
  imports: image
    ? ['import { Avatar, AvatarFallback, AvatarImage } from "@shared/ui/core/avatar";']
    : ['import { Avatar, AvatarFallback } from "@shared/ui/core/avatar";'],
};
