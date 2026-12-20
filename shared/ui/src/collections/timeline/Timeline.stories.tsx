import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Timeline } from "./Timeline";
import { TimelineBody, TimelineHeader, TimelineItem } from "./TimelineItem";

const timelineStory = {
  args: {
    children: [
      <TimelineItem current key="today">
        <TimelineHeader>Today</TimelineHeader>
        <TimelineBody>Your next chapter begins here.</TimelineBody>
      </TimelineItem>,
      <TimelineItem key="2024">
        <TimelineHeader>2024</TimelineHeader>
        <TimelineBody>A fictional milestone.</TimelineBody>
      </TimelineItem>,
    ],
  },
} satisfies Meta<typeof Timeline>;

const meta = {
  component: Timeline,
  parameters: { layout: "padded" },
  subcomponents: { TimelineItem },
  title: "UI/Collections/Timeline",
} satisfies Meta<typeof Timeline>;

export default meta;

type TimelineStory = StoryObj<typeof timelineStory & { component: typeof Timeline }>;

export const Default: TimelineStory = {
  ...timelineStory,
};

export const Narrow: TimelineStory = {
  ...timelineStory,
  render: (args) => (
    <div className="max-w-[320px]">
      <Timeline {...args} />
    </div>
  ),
};

export const AllVariants: TimelineStory = {
  ...timelineStory,
  render: () => (
    <VariantGallery
      variants={[
        [
          "With current event",
          <Timeline aria-label="Current milestones" key="with-current-event">
            {timelineStory.args.children}
          </Timeline>,
        ],
        [
          "Completed events",
          <Timeline aria-label="Completed milestones" key="completed-events">
            <TimelineItem>
              <TimelineHeader>2025</TimelineHeader>
              <TimelineBody>The new design system launched.</TimelineBody>
            </TimelineItem>
            {timelineStory.args.children.slice(1)}
          </Timeline>,
        ],
      ]}
    />
  ),
};

const timelineItemStory = {
  args: {
    children: [
      <TimelineHeader key="title">Today</TimelineHeader>,
      <TimelineBody key="body">Your next chapter begins here.</TimelineBody>,
    ],
    current: true,
  },
  render: (args) => (
    <Timeline>
      <TimelineItem {...args} />
    </Timeline>
  ),
} satisfies Meta<typeof TimelineItem>;

type TimelineItemStory = StoryObj<typeof timelineItemStory & { component: typeof TimelineItem }>;

export const TimelineItemCurrent: TimelineItemStory = {
  ...timelineItemStory,
};

export const TimelineItemPast: TimelineItemStory = {
  ...timelineItemStory,
  args: {
    ...timelineItemStory.args,
    children: [
      <TimelineHeader key="title">2024</TimelineHeader>,
      <TimelineBody key="body">A fictional milestone.</TimelineBody>,
    ],
    current: false,
  },
};

export const TimelineItemAllVariants: TimelineItemStory = {
  ...timelineItemStory,
  render: () => (
    <VariantGallery
      variants={[
        [
          "Current",
          <Timeline key="current">
            <TimelineItem {...timelineItemStory.args} />
          </Timeline>,
        ],
        [
          "Past",
          <Timeline key="past">
            <TimelineItem {...timelineItemStory.args} {...TimelineItemPast.args} />
          </Timeline>,
        ],
      ]}
    />
  ),
};
