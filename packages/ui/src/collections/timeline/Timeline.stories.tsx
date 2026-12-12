import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { TimelineBody, TimelineHeader, TimelineItem } from "../timeline-item";
import { Timeline } from "./Timeline";

const meta = {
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
  component: Timeline,
  parameters: { layout: "padded" },
  title: "UI/Collections/Timeline",
} satisfies Meta<typeof Timeline>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = {
  render: (args) => (
    <div className="max-w-[320px]">
      <Timeline {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "With current event",
          <Timeline aria-label="Current milestones" key="with-current-event">
            {meta.args.children}
          </Timeline>,
        ],
        [
          "Completed events",
          <Timeline aria-label="Completed milestones" key="completed-events">
            <TimelineItem>
              <TimelineHeader>2025</TimelineHeader>
              <TimelineBody>The new design system launched.</TimelineBody>
            </TimelineItem>
            {meta.args.children.slice(1)}
          </Timeline>,
        ],
      ]}
    />
  ),
};
