import type { Meta, StoryObj } from "@storybook/react-vite";

import { Agenda } from "./Agenda";

const meta = {
  args: {
    date: "Wednesday, 9 December",
    entries: [
      {
        completable: false,
        detail: "Project Atlas · Studio",
        id: "1",
        time: "09:00",
        title: "Design review",
      },
      {
        completable: false,
        detail: "Next sprint · Studio",
        id: "2",
        time: "11:00",
        title: "Project planning",
      },
      {
        completable: false,
        detail: "Product explorations",
        id: "3",
        time: "14:00",
        title: "Focus time",
      },
      {
        detail: "Shared with the team",
        id: "4",
        state: "completed",
        time: "16:00",
        title: "Send project notes",
      },
      { detail: "Release checklist", id: "5", time: "Anytime", title: "Prepare release" },
    ],
    onNewEvent: () => {},
    onOpenEntry: () => {},
    onViewCalendar: () => {},
    timezone: "Europe/Madrid",
    title: "Agenda",
  },
  component: Agenda,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/Agenda",
} satisfies Meta<typeof Agenda>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Compact: Story = {
  args: { layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const Empty: Story = { args: { entries: [] } };
