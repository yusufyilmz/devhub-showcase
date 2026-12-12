import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Resizable } from "./Resizable";

const panel = (label: string) => (
  <p className="grid h-full place-items-center px-2 text-center text-sm">{label}</p>
);

const meta = {
  args: {
    className: "overflow-hidden rounded-lg border border-border bg-card",
    first: panel("Navigation"),
    handleLabel: "Resize navigation",
    second: panel("Preview"),
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    split: { control: "inline-radio", options: ["default", "resized"] },
    withHandle: { control: "boolean" },
  },
  component: Resizable,
  decorators: [
    // The group fills its parent, so the frame sets the size.
    (Story, { args }) => (
      <div
        className={args.orientation === "vertical" ? "h-[14rem] w-[24rem]" : "h-[10rem] w-[24rem]"}
      >
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Resizable",
} satisfies Meta<typeof Resizable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = {
  args: {
    className: "overflow-hidden rounded-lg border border-border bg-card",
    first: panel("Navigation"),
    orientation: "vertical",
    second: panel("Preview"),
  },
};

export const Resized: Story = { args: { split: "resized" } };

export const WithoutHandle: Story = { args: { withHandle: false } };

export const Disabled: Story = { args: { disabled: true } };

export const VerticalResized: Story = { args: { ...Vertical.args, split: "resized" } };

export const KeyboardResize: Story = {
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("separator", { name: "Resize navigation" });
    await userEvent.tab();
    await expect(handle).toHaveFocus();
    const before = handle.getAttribute("aria-valuenow");
    await userEvent.keyboard("{ArrowRight}");
    await expect(handle).not.toHaveAttribute("aria-valuenow", before);
  },
};
