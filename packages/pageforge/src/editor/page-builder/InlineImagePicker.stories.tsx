import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { InlineImagePicker } from "./InlineImagePicker";

const assets = [
  { bytes: 190, id: "journal", label: "Illustrated journal", status: "approved" as const },
  { bytes: 220, id: "palette", label: "Color palette", status: "approved" as const },
];

const meta = {
  args: {
    anchor: { height: 120, left: 40, top: 40, width: 200 },
    assets,
    assetUrl: (id) => (id === "journal" ? "/masonry/field-notes.svg" : "/masonry/color-study.svg"),
    choose: fn(),
    close: fn(),
    current: "journal",
  },
  component: InlineImagePicker,
} satisfies Meta<typeof InlineImagePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ChoosesAPhoto: Story = {
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole("button", { name: "Color palette" }));
    await expect(args.choose).toHaveBeenCalledWith(assets[1]);
    await expect(args.close).toHaveBeenCalled();
  },
};
