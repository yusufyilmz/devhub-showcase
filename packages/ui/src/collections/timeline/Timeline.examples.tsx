import { Timeline } from "./Timeline";
import { TimelineBody, TimelineHeader, TimelineItem } from "./TimelineItem";

export function ReviewTimeline() {
  return (
    <Timeline>
      <TimelineItem current>
        <TimelineHeader>Today</TimelineHeader>
        <TimelineBody>Your next chapter begins here.</TimelineBody>
      </TimelineItem>
      <TimelineItem>
        <TimelineHeader>2024</TimelineHeader>
        <TimelineBody>A fictional milestone.</TimelineBody>
      </TimelineItem>
    </Timeline>
  );
}
