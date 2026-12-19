import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";

import { DayTasks } from "./DayTasks";

const meta = {
  args: {
    date: "2026-12-19",
    mutate: fn(async () => true),
    tasks: [
      {
        completed: false,
        date: "2026-12-19",
        description: "Bring notes",
        id: "fixture",
        revision: 4,
        source: "studio",
        time: "11:00",
        title: "Review proofs",
        type: "task",
      },
    ],
  },
  component: DayTasks,
  title: "Studio/Calendar/Day tasks",
} satisfies Meta<typeof DayTasks>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Rename: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Rename Review proofs" }));
    const field = canvas.getByRole("textbox");
    await userEvent.clear(field);
    await userEvent.type(field, "Select prints");
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await waitFor(() =>
      expect(args.mutate).toHaveBeenCalledWith({
        action: "update",
        draft: {
          completed: false,
          date: args.date,
          description: "Bring notes",
          time: "11:00",
          title: "Select prints",
        },
        id: "fixture",
        revision: 4,
      }),
    );
  },
};
