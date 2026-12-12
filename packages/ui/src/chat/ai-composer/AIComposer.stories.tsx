import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { figmaDesign } from "../../story-helpers/figmaDesign";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { AIComposer } from "./AIComposer";

const prompts = ["Polish the hero copy for my portfolio", "Refine my project descriptions"];

const meta = {
  args: {
    onChange: fn(),
    onPickPrompt: fn(),
    onRetry: fn(),
    onSubmit: fn(),
    prompts,
    status: "idle",
    value: "",
  },
  component: AIComposer,
  parameters: { design: figmaDesign("990:20361"), layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/AI Composer",
} satisfies Meta<typeof AIComposer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const Retry: Story = {
  args: { status: "error", value: "Polish the hero copy" },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Retry" }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
    await expect(canvas.getByRole("textbox")).toHaveFocus();
    await expect(canvas.getByRole("textbox")).toHaveValue(args.value);
  },
};

export const States: Story = {
  render: (args) => (
    <div className="flex w-[640px] max-w-full flex-col gap-4">
      <AIComposer {...args} status="typing" value="Polish the hero copy" />
      <AIComposer {...args} status="generating" value="Polish the hero copy" />
      <AIComposer {...args} status="error" value="Polish the hero copy" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["desktop", 640],
          ["mobile", 390],
        ] as const
      ).flatMap(([viewport, width]) =>
        (
          [
            ["empty", "idle"],
            ["filled", "typing"],
            ["generating", "generating"],
            ["error", "error"],
          ] as const
        ).map(([state, status]) => {
          const label = `expanded · ${viewport} · ${state}`;
          return [
            label,
            <div className="w-full" key={label} style={{ maxWidth: width }}>
              <AIComposer
                {...args}
                status={status}
                value={state === "empty" ? "" : "Polish the hero copy"}
              />
            </div>,
          ] as const;
        }),
      )}
      wide
    />
  ),
};
