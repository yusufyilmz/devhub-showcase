import type { Meta, StoryObj } from "@storybook/react-vite";

import { Timeline } from "../timeline";
import { TimelineBody, TimelineHeader, TimelineItem } from "./TimelineItem";

const meta = {
  args: {
    children: [
      <TimelineHeader key="title">Today</TimelineHeader>,
      <TimelineBody key="body">Your next chapter begins here.</TimelineBody>,
    ],
    current: true,
  },
  component: TimelineItem,
  parameters: { layout: "padded" },
  render: (args) => (
    <Timeline>
      <TimelineItem {...args} />
    </Timeline>
  ),
  title: "UI V2/Displays/Timeline Item",
} satisfies Meta<typeof TimelineItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Current: Story = {};

export const Past: Story = {
  args: {
    children: [
      <TimelineHeader key="title">2024</TimelineHeader>,
      <TimelineBody key="body">A fictional milestone.</TimelineBody>,
    ],
    current: false,
  },
};
