import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { AssistantFeedbackItem } from "./AssistantFeedbackItem";

const meta = {
  args: {
    field: "Summary",
    issue: "No audience supplied",
    onEdit: fn(),
    recommendation: "Describe who benefits from your work.",
    resolution: "needs-input",
  },
  component: AssistantFeedbackItem,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Assistant Feedback Item",
} satisfies Meta<typeof AssistantFeedbackItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <ul className="w-[560px] max-w-full">
        <Story />
      </ul>
    ),
  ],
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("listitem")).toHaveClass("shadow-xs");
    await userEvent.click(canvas.getByRole("button", { name: "Open editor to review summary" }));
    await expect(args.onEdit).toHaveBeenCalledOnce();
  },
};

export const Supported: Story = {
  args: {
    field: "Summary",
    issue: "Supported improvement; review any proposed edit below",
    recommendation: "Open the editor to compare the proposed change.",
    resolution: "supported",
  },
  decorators: [
    (Story) => (
      <ul className="w-[560px] max-w-full">
        <Story />
      </ul>
    ),
  ],
};
