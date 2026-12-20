import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Toggle } from "./Toggle";

const toggleStory = {
  args: { "aria-label": "Bold", children: "B", onPressedChange: fn() },
} satisfies Meta<typeof Toggle>;

const meta = {
  component: Toggle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Toggle",
} satisfies Meta<typeof Toggle>;

export default meta;

type ToggleStory = StoryObj<typeof toggleStory & { component: typeof Toggle }>;

export const Default: ToggleStory = {
  ...toggleStory,
};

export const Pressed: ToggleStory = {
  ...toggleStory,
  args: { ...toggleStory.args, defaultPressed: true },
};

export const Disabled: ToggleStory = {
  ...toggleStory,
  args: { ...toggleStory.args, disabled: true },
};

export const Label: ToggleStory = {
  ...toggleStory,
  args: { ...toggleStory.args, "aria-label": undefined, children: "Weekly", presentation: "label" },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Weekly" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
  },
};

export const Outline: ToggleStory = {
  args: {
    children: "Weekly",
    defaultPressed: true,
    presentation: "label",
    size: "lg",
    variant: "outline",
  },
};

export const AllVariants: ToggleStory = {
  ...toggleStory,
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

const toggleLabelStory = {
  args: { children: "Weekly", presentation: "label" },
  render: (args) => <Toggle {...args} />,
} satisfies Meta<typeof Toggle>;

type ToggleLabelStory = StoryObj<typeof toggleLabelStory & { component: typeof Toggle }>;

export const ToggleLabelDefault: ToggleLabelStory = {
  ...toggleLabelStory,
};

export const ToggleLabelSelected: ToggleLabelStory = {
  ...toggleLabelStory,
  args: { ...toggleLabelStory.args, pressed: true },
};

export const ToggleLabelDisabled: ToggleLabelStory = {
  ...toggleLabelStory,
  args: { ...toggleLabelStory.args, disabled: true },
};

export const ToggleLabelAllVariants: ToggleLabelStory = {
  ...toggleLabelStory,
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Default",
          <Toggle key="Default" presentation="label">
            Weekly
          </Toggle>,
        ],
        [
          "Selected",
          <Toggle defaultPressed key="Selected" presentation="label">
            Monthly
          </Toggle>,
        ],
        [
          "Disabled",
          <Toggle disabled key="Disabled" presentation="label">
            Yearly
          </Toggle>,
        ],
      ]}
    />
  ),
};
