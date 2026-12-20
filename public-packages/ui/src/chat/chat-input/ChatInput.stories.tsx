import { useState } from "react";
import { flushSync } from "react-dom";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Button } from "../../actions/button";
import { figmaDesign } from "../../story-helpers/figmaDesign";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ChatContextBadge } from "../chat-context-badge";
import { ChatInput, type ChatInputProps } from "./ChatInput";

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
  component: ChatInput,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[726px]">
        <Story />
      </div>
    ),
  ],
  parameters: { design: figmaDesign("990:20361"), layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Input",
} satisfies Meta<typeof ChatInput>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveComposer(args: ChatInputProps) {
  const [value, setValue] = useState(args.value);
  const [busy, setBusy] = useState(args.busy ?? false);

  return (
    <ChatInput
      {...args}
      busy={busy}
      onChange={(next) => {
        args.onChange(next);
        setValue(next);
      }}
      onStop={() => {
        args.onStop?.();
        // A real click can restore Send before the browser runs its default action.
        flushSync(() => setBusy(false));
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

export const AllVariants: Story = {
  play: async ({ canvas, canvasElement }) => {
    for (const form of canvasElement.querySelectorAll("form")) {
      await expect(form).toHaveClass("shadow-md");
      await expect(form).toHaveAttribute("data-effect-border", "shimmer");
      const border = getComputedStyle(form);
      const shimmer = getComputedStyle(form, "::before");
      const edgeOffset = Number.parseFloat(shimmer.top) + Number.parseFloat(border.borderTopWidth);
      await expect(shimmer.backgroundImage).toContain("conic-gradient");
      await expect(Math.abs(edgeOffset)).toBeLessThan(1 / window.devicePixelRatio);
    }
    for (const field of canvas.getAllByRole("textbox", { name: "Your message" })) {
      await expect(field).toHaveAttribute("rows", "3");
      const lineHeight = Number.parseFloat(getComputedStyle(field).lineHeight);
      await expect(field.clientHeight).toBeCloseTo(3 * lineHeight, 0);
    }
  },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["desktop", 726],
          ["mobile", 390],
        ] as const
      ).flatMap(([viewport, width]) =>
        (["stacked", "inline"] as const).flatMap((layout) =>
          (["empty", "filled", "generating"] as const).map((state) => {
            const label = `${layout} · ${viewport} · ${state}`;
            return [
              label,
              <div className="w-full" key={label} style={{ maxWidth: width }}>
                <InteractiveComposer
                  {...args}
                  busy={state === "generating"}
                  layout={layout}
                  value={state === "empty" ? "" : "Help me refine my summary."}
                />
              </div>,
            ] as const;
          }),
        ),
      )}
      wide
    />
  ),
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
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await expect(field).not.toHaveAttribute("readonly");
    await expect(field).toHaveFocus();
    await userEvent.keyboard("{Shift>}{Enter}{/Shift}Next line");
    await expect(field).toHaveValue("Help me refine my summary.\nNext line");
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await userEvent.clear(field);
    await expect(canvas.getByRole("button", { name: "Send message" })).toBeDisabled();
  },
  render: (args) => <InteractiveComposer {...args} />,
};
