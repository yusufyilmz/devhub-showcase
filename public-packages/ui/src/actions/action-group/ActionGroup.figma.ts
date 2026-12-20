// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2935-2666
// source=public-packages/ui/src/actions/action-group/ActionGroup.tsx
// component=ActionGroup

import figma from "figma";

import { actionGroupTemplate } from "./ActionGroup.figma.helpers";

export default {
  id: actionGroupTemplate.id,
  ...actionGroupTemplate.render(figma.selectedInstance),
};
