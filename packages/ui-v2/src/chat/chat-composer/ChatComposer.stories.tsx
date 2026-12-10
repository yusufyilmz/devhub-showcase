import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Button } from "../../actions/button";
import { ChatContextBadge } from "../chat-context-badge";
import { ChatComposer, type ChatComposerProps } from "./ChatComposer";

const meta = {
  args: {
    badge: <ChatContextBadge />,
    hint: (
      <>
        <kbd>Enter</kbd> to send
      </>
    ),
    layout: "stacked",
    onChange: fn(),
    onSubmit: fn(),
    value: "",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["inline", "stacked"] },
  },
  component: ChatComposer,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[726px]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Chat/Chat Composer",
} satisfies Meta<typeof ChatComposer>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveComposer(args: ChatComposerProps) {
  const [value, setValue] = useState(args.value);
  const [busy, setBusy] = useState(args.busy ?? false);

  return (
    <ChatComposer
      {...args}
      busy={busy}
      onChange={(next) => {
        args.onChange(next);
        setValue(next);
      }}
      onStop={() => {
        args.onStop?.();
        setBusy(false);
      }}
      onSubmit={() => {
        args.onSubmit();
        setBusy(true);
      }}
      value={value}
    />
  );
}

export const Default: Story = {};

export const Inline: Story = {
  args: {
    controls: (
      <Button size="sm" variant="outline">
        Add a reference
      </Button>
    ),
    layout: "inline",
    value: "Compare my two project introductions.",
  },
  globals: { viewport: { isRotated: false, value: "phone" } },
};

export const Generating: Story = {
  args: { busy: true, onStop: fn(), value: "Help me refine my summary." },
};

export const Cancellation: Story = {
  args: { onStop: fn(), value: "Help me refine my summary." },
  globals: { mode: "dark", viewport: { isRotated: false, value: "phone" } },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole("textbox", { name: "Your message" });
    await userEvent.click(field);
    await userEvent.keyboard("{Enter}");
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await expect(field).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Stop generating" }));
    await expect(args.onStop).toHaveBeenCalledOnce();
    await expect(field).toHaveValue("Help me refine my summary.");
  },
  render: (args) => <InteractiveComposer {...args} />,
};
