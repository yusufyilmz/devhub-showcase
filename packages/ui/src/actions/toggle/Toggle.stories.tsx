import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Toggle } from "./Toggle";

const meta = {
  args: { "aria-label": "Bold", children: "B", onPressedChange: fn() },
  component: Toggle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Toggle",
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Pressed: Story = { args: { defaultPressed: true } };

export const Disabled: Story = { args: { disabled: true } };

export const Label: Story = {
  args: { "aria-label": undefined, children: "Weekly", presentation: "label" },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Weekly" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Icon",
          <Toggle aria-label="Bold" key="Icon">
            B
          </Toggle>,
        ],
        [
          "Icon · pressed",
          <Toggle aria-label="Bold enabled" defaultPressed key="Icon · pressed">
            B
          </Toggle>,
        ],
        [
          "Icon · disabled",
          <Toggle aria-label="Bold unavailable" disabled key="Icon · disabled">
            B
          </Toggle>,
        ],
        [
          "Label",
          <Toggle key="Label" presentation="label">
            Weekly
          </Toggle>,
        ],
        [
          "Label · pressed",
          <Toggle defaultPressed key="Label · pressed" presentation="label">
            Monthly
          </Toggle>,
        ],
        [
          "Label · disabled",
          <Toggle disabled key="Label · disabled" presentation="label">
            Yearly
          </Toggle>,
        ],
      ]}
    />
  ),
};
