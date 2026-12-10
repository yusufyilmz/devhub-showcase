// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18532
// source=packages/ui-v2/src/displays/timeline/Timeline.tsx
// component=Timeline

import figma from "figma";

export default {
  example: figma.code`<Timeline>
  <TimelineItem current>
    <TimelineHeader>Today</TimelineHeader>
    <TimelineBody>Your next chapter begins here.</TimelineBody>
  </TimelineItem>
  <TimelineItem>
    <TimelineHeader>2024</TimelineHeader>
    <TimelineBody>A fictional milestone.</TimelineBody>
  </TimelineItem>
</Timeline>`,
  id: "mydevstudio-v2-timeline",
  imports: [
    'import { Timeline } from "@shared/ui-v2/timeline";',
    'import { TimelineBody, TimelineHeader, TimelineItem } from "@shared/ui-v2/timeline-item";',
  ],
};
