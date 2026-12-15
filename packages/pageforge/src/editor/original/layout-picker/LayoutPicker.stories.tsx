import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import type { PageForgePage } from "@shared/types";

import { PageForgeLayoutPicker } from "./LayoutPicker";

const split: PageForgePage = {
  layout: "split-scroll",
  placements: [
    {
      id: "10000000-0000-4000-8000-000000000001",
      presentation: { surface: "plain", variant: "prose", width: "contained" },
      region: "aside",
      sectionId: "10000000-0000-4000-8000-000000000002",
      visible: true,
    },
  ],
  schemaVersion: 1,
  title: "Featured work",
};
const meta = {
  args: { document: { ...split, layout: "flow", placements: [] }, onChange: fn() },
  component: PageForgeLayoutPicker,
  id: "ui-old-pageforge-layout-picker",
  title: "PageForge/Original/Layout Picker",
} satisfies Meta<typeof PageForgeLayoutPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  render: (args) => (
    <div className="w-[652px] max-w-full">
      <PageForgeLayoutPicker {...args} />
    </div>
  ),
};
export const Compact: Story = {
  render: (args) => (
    <div className="w-[343px] max-w-full">
      <PageForgeLayoutPicker {...args} />
    </div>
  ),
};
export const DarkWide: Story = {
  ...Wide,
  globals: { brand: "default", mode: "dark", theme: "platform" },
};
export const ConfirmMove: Story = {
  ...Compact,
  args: { document: split },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Cover"));
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "1 section will move from Aside to Main.",
    );
    await expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Move and switch" }));
    await expect(args.onChange).toHaveBeenCalledWith({
      layout: "cover",
      relocateAside: true,
      type: "layout",
    });
  },
};
