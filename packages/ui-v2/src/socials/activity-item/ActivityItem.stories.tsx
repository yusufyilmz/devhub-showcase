import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { ActivityReadReview } from "../SocialsReview.examples";
import { ActivityItem } from "./ActivityItem";

const meta = {
  args: {
    initials: "AR",
    state: "unread",
    time: "Just now",
    title: "Alex Rivera shared a new update",
  },
  argTypes: {
    state: { control: "inline-radio", options: ["unread", "read"] },
  },
  component: ActivityItem,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Socials/Activity Item",
} satisfies Meta<typeof ActivityItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[328px] flex-col gap-(--spacing-xs)">
      <p className="text-xs text-muted-foreground">Unread</p>
      <ActivityItem {...args} state="unread" />
      <p className="text-xs text-muted-foreground">Read</p>
      <ActivityItem {...args} state="read" />
    </div>
  ),
};

export const Interaction: Story = {
  args: { onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByRole("button", { name: /Alex Rivera/ });
    item.focus();
    await expect(item).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const ReadTransition: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Unread", { exact: true })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Simulate mark read" }));
    await expect(canvas.queryByText("Unread", { exact: true })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Restore unread specimen" }));
    await expect(canvas.getByText("Unread", { exact: true })).toBeInTheDocument();
  },
  render: () => <ActivityReadReview />,
};
