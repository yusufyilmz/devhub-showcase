// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5420
// source=packages/ui/src/socials/activity/Activity.tsx
// component=ActivityItem

import figma from "figma";

const instance = figma.selectedInstance;
const read = instance.getEnum("State", { Read: true, Unread: false });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("read", read)}`;

export default {
  example: figma.code`<ActivityItem${props} time="Just now" title="Alex Rivera shared a new update" />`,
  id: "mydevstudio-activity-item",
  imports: ['import { ActivityItem } from "@shared/ui/socials";'],
};
