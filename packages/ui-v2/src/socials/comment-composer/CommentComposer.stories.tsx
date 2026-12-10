import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { CommentComposer } from "./CommentComposer";

const meta = {
  args: {
    initials: "AR",
    onAddEmoji: fn(),
    onAddMedia: fn(),
    onSubmit: fn(),
    placeholder: "Write a comment...",
  },
  component: CommentComposer,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Socials/Comment Composer",
} satisfies Meta<typeof CommentComposer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[720px] max-w-full">
      <CommentComposer {...args} />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[720px] max-w-full flex-col gap-(--spacing-lg)">
      <p className="text-xs text-muted-foreground">Desktop</p>
      <CommentComposer {...args} />
      <p className="text-xs text-muted-foreground">Compact (mobile)</p>
      <div className="w-[343px] max-w-full">
        <CommentComposer {...args} compact />
      </div>
    </div>
  ),
};

export const Submitting: Story = {
  args: { defaultValue: "Really like this new design.", submitting: true },
  render: (args) => (
    <div className="w-[720px] max-w-full">
      <CommentComposer {...args} />
    </div>
  ),
};

export const WithError: Story = {
  args: {
    defaultValue: "Really like this new design.",
    error: "Could not post your comment. Try again.",
  },
  render: (args) => (
    <div className="w-[720px] max-w-full">
      <CommentComposer {...args} />
    </div>
  ),
};

function ControlledComposer() {
  const [value, setValue] = useState("");
  return (
    <div className="w-[720px] max-w-full">
      <CommentComposer onSubmit={() => setValue("")} onValueChange={setValue} value={value} />
    </div>
  );
}

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Write a comment" });
    const post = canvas.getByRole("button", { name: "Post comment" });
    await expect(post).toBeDisabled();
    await userEvent.type(input, "Thanks for sharing");
    await expect(post).toBeEnabled();
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveValue("");
  },
  render: () => <ControlledComposer />,
};
