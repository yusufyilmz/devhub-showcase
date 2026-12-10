// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18527
// source=packages/ui-v2/src/displays/timeline-item/TimelineItem.tsx
// component=TimelineItem

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title#947:48");
const body = instance.getString("Body#947:49");

export default {
  example: figma.code`<TimelineItem>
  <TimelineHeader>{${JSON.stringify(title)}}</TimelineHeader>
  <TimelineBody>{${JSON.stringify(body)}}</TimelineBody>
</TimelineItem>`,
  id: "mydevstudio-v2-timeline-item",
  imports: [
    'import { TimelineBody, TimelineHeader, TimelineItem } from "@shared/ui-v2/timeline-item";',
  ],
};
