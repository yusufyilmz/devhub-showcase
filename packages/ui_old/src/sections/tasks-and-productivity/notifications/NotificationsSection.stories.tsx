import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { NotificationsSection } from "./NotificationsSection";

const meta = {
  args: {
    closeLabel: "Close",
    items: [
      { id: "portfolio", initials: "MS", time: "Just now", title: "Your portfolio was published" },
      {
        id: "comment",
        initials: "AR",
        read: true,
        time: "12 minutes ago",
        title: "Alex Rivera commented on your project",
      },
      {
        id: "workspace",
        initials: "MS",
        read: true,
        time: "2 hours ago",
        title: "A new member joined your workspace",
      },
      {
        id: "summary",
        initials: "MS",
        read: true,
        time: "Yesterday",
        title: "Your weekly summary is ready",
      },
    ],
    onItemClick: fn(),
    onRetry: fn(),
    title: "Notifications",
  },
  component: NotificationsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-notifications",
  tags: ["autodocs"],
} satisfies Meta<typeof NotificationsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BellAndDialog: Story = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const body = within(canvasElement.ownerDocument.body);
    const bell = canvas.getByRole("button", { name: "Notifications" });
    await userEvent.click(bell);
    const dialog = within(await body.findByRole("dialog", { name: "Notifications" }));
    await userEvent.click(dialog.getByRole("button", { name: /Your portfolio was published/ }));
    await expect(args.onItemClick).toHaveBeenCalledWith("portfolio");
    await userEvent.click(dialog.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(bell).toHaveFocus());
  },
};

export const OpenDialog: Story = { args: { defaultOpen: true } };

export const LoadingFailed: Story = {
  args: { items: [], state: "error" },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Notifications" }));
    const dialog = within(await body.findByRole("dialog"));
    await expect(dialog.getByRole("alert")).toHaveTextContent("Could not load notifications");
    await userEvent.click(dialog.getByRole("button", { name: "Try again" }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
    await userEvent.keyboard("{Escape}");
  },
};
