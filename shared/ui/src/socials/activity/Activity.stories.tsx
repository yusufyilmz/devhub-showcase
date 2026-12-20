import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ActivityReadReview } from "../SocialsReview.examples";
import { ActivityItem } from "./ActivityItem";
import { ActivityItemLoading } from "./ActivityItemLoading";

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
  subcomponents: { ActivityItemLoading },
  tags: ["autodocs"],
  title: "UI/Socials/Activity",
} satisfies Meta<typeof ActivityItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NewActivity: Story = { args: { isNew: true } };

const listClassName = "mx-auto flex w-full max-w-[328px] flex-col gap-xs";

export const Variants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div className={listClassName}>
      <p className="text-xs text-muted-foreground">Unread</p>
      <ActivityItem {...args} state="unread" />
      <p className="text-xs text-muted-foreground">Read</p>
      <ActivityItem {...args} state="read" />
    </div>
  ),
};

export const LongTitle: Story = {
  args: {
    onClick: fn(),
    title: "Alex shared portfolio_brand_guidelines_accessibility_review_december.pdf",
  },
  parameters: { layout: "padded" },
  play: async ({ args, canvas, userEvent }) => {
    const item = canvas.getByRole("button", { name: /Alex shared/ });
    const loading = canvas.getByRole("status", { name: "Loading activity" });
    await expect(loading.clientWidth).toBeLessThanOrEqual(288);
    await expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth);
    item.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[288px]">
      <div className={listClassName}>
        <ActivityItem {...args} />
        <ActivityItemLoading />
      </div>
    </div>
  ),
};

export const Interaction: Story = {
  args: { onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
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

const loadingStory = {
  args: { label: "Loading activity" },
  render: (args) => <ActivityItemLoading {...args} />,
} satisfies Meta<typeof ActivityItemLoading>;

type LoadingStory = StoryObj<typeof loadingStory & { component: typeof ActivityItemLoading }>;

export const Loading: LoadingStory = { ...loadingStory };

export const LoadingList: LoadingStory = {
  ...loadingStory,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className={listClassName}>
      <ActivityItemLoading {...args} />
      <ActivityItemLoading {...args} />
      <ActivityItemLoading {...args} />
    </div>
  ),
};
