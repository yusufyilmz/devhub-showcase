import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { type EditorSaveStatus, EditorToolbar } from "./EditorToolbar";

const meta = {
  args: {
    onAddPage: fn(),
    onHome: fn(),
    onMenu: fn(),
    onPreview: fn(),
    onSave: fn(),
    pageName: "Home",
  },
  component: EditorToolbar,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24180",
    },
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "UI Old/Layout/Editor Toolbar",
} satisfies Meta<typeof EditorToolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

const statuses = [
  "draft",
  "unsaved",
  "saving",
  "saved",
  "failed",
  "stale",
] as const satisfies readonly EditorSaveStatus[];

function storyAtWidth(width: number, longName?: string): Story {
  return {
    render: (args) => (
      <div className="grid max-w-full gap-sm" style={{ width }}>
        {statuses.map((status) => (
          <EditorToolbar
            {...args}
            key={status}
            pageName={longName ?? args.pageName}
            status={status}
          />
        ))}
      </div>
    ),
  };
}

export const Wide: Story = storyAtWidth(1160);
export const Compact: Story = storyAtWidth(
  320,
  "İstanbul restoranları ve özel davetler için hazırlık sayfası",
);
export const Dark: Story = {
  ...storyAtWidth(734),
  globals: { brand: "default", mode: "dark", theme: "platform" },
};
export const Retry: Story = {
  args: { status: "failed" },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Failed");
    await userEvent.click(canvas.getByRole("button", { name: "Retry save" }));
    await expect(args.onSave).toHaveBeenCalledOnce();
  },
};
export const Stale: Story = {
  args: { status: "stale" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Save page" })).toBeDisabled();
  },
};
