import type { Meta, StoryObj } from "@storybook/react-vite";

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
  title: "UI v2/Displays/Timeline",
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
