import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { AnnouncementTicker } from "./AnnouncementTicker";

const meta = {
  args: {
    label: "Shop announcements",
    messages: [
      { id: "browse", text: "Free to look" },
      { id: "own", text: "Fun to own" },
      { id: "sample", text: "Sample store" },
      { id: "objects", text: "Small objects, big personalities" },
      { id: "cheer", text: "Good mood only" },
    ],
  },
  component: AnnouncementTicker,
  id: "ui-old-sections-announcement-ticker",
  parameters: { layout: "fullscreen" },
  title: "UI Old/Sections/Contact And Conversion/Announcement/Announcement Ticker",
} satisfies Meta<typeof AnnouncementTicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await userEvent.tab();
    await expect(canvas.getByRole("region", { name: "Shop announcements" })).toHaveFocus();
  },
};
