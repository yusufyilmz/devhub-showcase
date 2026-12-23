import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ChatTypingIndicator } from "./ChatTypingIndicator";

const meta = {
  args: { users: ["Alex"] },
  component: ChatTypingIndicator,
  title: "UI/Chat/Chat Typing Indicator",
} satisfies Meta<typeof ChatTypingIndicator>;

export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <VariantGallery
      variants={[
        ["One person", <ChatTypingIndicator key="one" users={["Alex"]} />],
        ["Two people", <ChatTypingIndicator key="two" users={["Alex", "Sara"]} />],
        ["Several people", <ChatTypingIndicator key="many" users={["Alex", "Sara", "Jordan"]} />],
        ["Own label", <ChatTypingIndicator key="label" label="Writing" users={["Alex"]} />],
      ]}
    />
  ),
};
