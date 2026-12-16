import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Resizable, type ResizableProps } from "./Resizable";

const panel = (label: string) => (
  <p className="grid h-full place-items-center px-s text-center text-sm">{label}</p>
);

const meta = {
  args: {
    className: "overflow-hidden rounded-lg border border-border bg-card",
    first: <div className="h-full bg-muted">{panel("Navigation")}</div>,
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
    (Story, { args, id }) =>
      id.endsWith("--all-variants") ? (
        <Story />
      ) : (
        <div
          className={
            args.orientation === "vertical"
              ? "h-[7.375rem] w-60 max-w-full"
              : "h-22 w-60 max-w-full"
          }
        >
          <Story />
        </div>
      ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Resizable",
} satisfies Meta<typeof Resizable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  play: async ({ canvas }) => {
    const handle = canvas.getByRole("separator", { name: "Resize navigation" });
    const grip = handle.querySelector("span");
    if (!grip) throw new Error("Missing grip");
    // The shared surface rule raises the grip to the shadow-sm minimum.
    await expect(getComputedStyle(grip).boxShadow).toContain("0px 1px 3px 0px");
    await expect(grip.getBoundingClientRect().height).toBe(18);
    await expect(getComputedStyle(handle, "::before").width).toBe("1px");
  },
};

export const Vertical: Story = {
  args: {
    className: "overflow-hidden rounded-lg border border-border bg-card",
    first: <div className="h-full bg-muted">{panel("Navigation")}</div>,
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

const resizeVariants = {
  Disabled: { disabled: true },
  Horizontal: { orientation: "horizontal" },
  "Horizontal · resized": { orientation: "horizontal", split: "resized" },
  Vertical: { orientation: "vertical" },
  "Vertical · resized": { orientation: "vertical", split: "resized" },
  "Without a grip": { withHandle: false },
} as const satisfies Record<string, Partial<ResizableProps>>;

function ResizableGallery(args: ResizableProps) {
  const [selected, setSelected] = useState<keyof typeof resizeVariants>("Horizontal");

  return (
    <VariantGallery
      variants={[
        [
          "Panel layout",
          <div className="grid w-full max-w-sm gap-sm" key="panel-layout">
            <label className="grid gap-xs text-sm">
              Variant
              <select
                className="rounded-md border border-border bg-background px-sm py-xs"
                onChange={(event) => setSelected(event.target.value as keyof typeof resizeVariants)}
                value={selected}
              >
                {Object.keys(resizeVariants).map((variant) => (
                  <option key={variant}>{variant}</option>
                ))}
              </select>
            </label>
            <div className="h-56 w-full">
              <Resizable {...args} {...resizeVariants[selected]} key={selected} />
            </div>
          </div>,
        ],
      ]}
      wide
    />
  );
}

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Variant" }), "Vertical");
    const handle = canvas.getByRole("separator", { name: "Resize navigation" });
    await expect(handle).toHaveAttribute("aria-orientation", "horizontal");
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Variant" }), "Horizontal");
  },
  render: (args) => <ResizableGallery {...args} />,
};
