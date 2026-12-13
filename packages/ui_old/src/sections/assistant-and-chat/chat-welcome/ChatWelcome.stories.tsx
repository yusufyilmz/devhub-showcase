import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ChatWelcome, type ChatWelcomeProps } from "./ChatWelcome";

function EditableWelcome(args: ChatWelcomeProps) {
  const [value, setValue] = useState(args.composer.value);
  return (
    <ChatWelcome
      {...args}
      composer={{
        ...args.composer,
        onChange: setValue,
        onSubmit: () => {
          args.composer.onSubmit();
          setValue("");
        },
        value,
      }}
    />
  );
}

const meta = {
  args: { composer: { onChange: fn(), onSubmit: fn(), value: "" } },
  component: ChatWelcome,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-assistant-and-chat-chat-welcome",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1928-1672",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  render: (args) => <EditableWelcome {...args} />,
  title: "UI Old/Sections/Assistant And Chat/Chat Welcome",
} satisfies Meta<typeof ChatWelcome>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Studio: Story = {
  args: { content: { note: "Preview mode · Nothing is published." }, context: "studio" },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Refine my summary/ }));
    await expect(canvas.getByRole("textbox")).toHaveValue(
      "Help me refine my professional summary.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Send message" }));
    await expect(args.composer.onSubmit).toHaveBeenCalled();
    await expect(canvas.getByRole("textbox")).toHaveValue("");
  },
};

export const StudioPhone: Story = {
  args: Studio.args,
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 390 }}>
      <EditableWelcome {...args} />
    </div>
  ),
};

export const Visitor: Story = {
  args: { content: { badge: "Portfolio" }, context: "visitor", visitorName: "Yusuf Yılmaz" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { name: /about Yusuf Yılmaz/ })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: /Featured projects/ }));
    await expect(canvas.getByRole("textbox")).toHaveValue("What projects are featured?");
  },
};

export const VisitorPhone: Story = {
  args: Visitor.args,
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 375 }}>
      <EditableWelcome {...args} />
    </div>
  ),
};
