import type { Meta, StoryObj } from "@storybook/react-vite";

import { Agenda } from "./Agenda";

const meta = {
  args: {
    date: "Wednesday, 9 December",
    entries: [
      {
        detail: "Project Atlas · Studio",
        id: "1",
        state: "pending",
        time: "09:00",
        title: "Design review",
      },
      { id: "2", state: "pending", time: "11:00", title: "Focus time" },
    ],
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

export const Empty: Story = { args: { entries: [] } };
