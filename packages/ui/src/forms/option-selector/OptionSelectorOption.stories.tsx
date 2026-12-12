import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { OptionSelectorOption } from "./index";

const meta = {
  args: { label: "Tomato", name: "colour", value: "tomato" },
  component: OptionSelectorOption,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Option Selector/Option Selector Option",
} satisfies Meta<typeof OptionSelectorOption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { defaultChecked: true } };

export const Unavailable: Story = { args: { disabled: true, label: "Lemon", value: "lemon" } };

export const Swatch: Story = { args: { swatch: "#ea6852" } };

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    const radio = canvas.getByRole("radio", { name: "Tomato" });
    await userEvent.click(radio);
    await expect(radio).toBeChecked();
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Unselected",
          <OptionSelectorOption key="Unselected" {...meta.args} name="gallery-unselected" />,
        ],
        [
          "Selected",
          <OptionSelectorOption
            key="Selected"
            {...meta.args}
            defaultChecked
            name="gallery-selected"
          />,
        ],
        [
          "Unavailable",
          <OptionSelectorOption
            disabled
            key="Unavailable"
            label="Lemon"
            name="gallery-unavailable"
            value="lemon"
          />,
        ],
        [
          "Swatch",
          <OptionSelectorOption
            key="Swatch"
            {...meta.args}
            name="gallery-swatch"
            swatch="#ea6852"
          />,
        ],
      ]}
    />
  ),
};
