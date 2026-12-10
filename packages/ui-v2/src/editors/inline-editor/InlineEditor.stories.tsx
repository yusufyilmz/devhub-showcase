import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { InlineEditor } from "./InlineEditor";

const meta = {
  args: { label: "Headline", state: "selected", value: "Our services" },
  component: InlineEditor,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1344-2852",
    },
  },
  title: "UI V2/Editors/Inline Editor",
} satisfies Meta<typeof InlineEditor>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Selected: Story = { args: { onEdit: fn() } };
export const Editing: Story = {
  args: { draft: "How we can help", onCancel: fn(), onSave: fn(), state: "editing" },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(args.onSave).toHaveBeenCalledWith("How we can help");
  },
};
export const ReadOnly: Story = { args: { state: "read-only" } };
