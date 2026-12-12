import { type ComponentProps, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ChatInput } from "./ChatInput";

const meta = {
  args: {
    disabled: false,
    maxLength: 1000,
    onChange: fn(),
    onSend: fn(),
    placeholder: "Type a message...",
    value: "",
  },
  component: ChatInput,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Input",
} satisfies Meta<typeof ChatInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[600px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

type ControlledInputArgs = Partial<ComponentProps<typeof ChatInput>>;

function ControlledInput(args: ControlledInputArgs) {
  const [value, setValue] = useState(args.disabled ? "Hello! Could you help me?" : "");
  return (
    <div className="w-[600px] max-w-full">
      <ChatInput {...args} onChange={setValue} onSend={() => setValue("")} value={value} />
    </div>
  );
}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <ChatInput {...args} value="" />
      <ChatInput {...args} value="Hello! Could you help me?" />
      <ChatInput {...args} disabled value="Hello! Could you help me?" />
    </div>
  ),
};

export const Filled: Story = {
  args: { value: "Hello! Could you help me?" },
  decorators: [
    (Story) => (
      <div className="w-[600px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: { disabled: true, value: "Hello! Could you help me?" },
  decorators: [
    (Story) => (
      <div className="w-[600px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("textbox", { name: "Message" });
    await userEvent.type(field, "Hello{Shift>}{Enter}{/Shift}there");
    await expect(field).toHaveValue("Hello\nthere");
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue("");
    await expect(canvas.getByRole("button", { name: "Send" })).toBeDisabled();
    await userEvent.keyboard("Ready{Enter}");
    await expect(field).toHaveValue("");
  },
  render: (args) => <ControlledInput {...args} />,
};
