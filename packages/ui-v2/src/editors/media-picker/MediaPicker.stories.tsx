import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { MediaPicker } from "./MediaPicker";

const samples = [
  { id: "studio", label: "Studio interior" },
  { id: "work", label: "Workspace" },
];
const meta = {
  args: {
    items: samples,
    onBrowse: fn(),
    onSelect: fn(),
    onUpload: fn(),
    selected: "studio",
    title: "Images",
  },
  component: MediaPicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27495",
    },
  },
  title: "UI V2/Editors/Media Picker",
} satisfies Meta<typeof MediaPicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Images: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Workspace" }));
    await expect(args.onSelect).toHaveBeenCalledWith("work");
    await userEvent.click(canvas.getByRole("button", { name: "Upload image" }));
    await expect(args.onUpload).toHaveBeenCalledOnce();
  },
};
export const Browse: Story = { args: { state: "browse", title: "Browse assets" } };
export const Empty: Story = { args: { items: [], state: "empty" } };
export const NeedsApproval: Story = { args: { state: "needs-approval" } };
