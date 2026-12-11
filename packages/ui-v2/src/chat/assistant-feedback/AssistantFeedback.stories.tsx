import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AssistantFeedbackItem } from "../assistant-feedback-item";
import { AssistantFeedback } from "./AssistantFeedback";

const meta = {
  args: { heading: "Feedback by section" },
  component: AssistantFeedback,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Chat/Assistant Feedback",
} satisfies Meta<typeof AssistantFeedback>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: [
      <AssistantFeedbackItem
        field="Summary"
        issue="No audience supplied"
        key="summary"
        onEdit={fn()}
        recommendation="Describe who benefits from your work."
      />,
      <AssistantFeedbackItem
        field="Projects"
        issue="Clear outcomes"
        key="projects"
        recommendation="Supported improvement; review any proposed edit below."
        resolution="supported"
      />,
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-[560px] max-w-full">
        <Story />
      </div>
    ),
  ],
};
