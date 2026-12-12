import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { OptionSelector } from "./index";

const colours = [
  { label: "Tomato", swatch: "#ea6852", value: "tomato" },
  { label: "Pea", swatch: "#6cad82", value: "pea" },
  { label: "Lemon", swatch: "#e8c654", value: "lemon" },
];

const unavailableColours = [
  ...colours.slice(0, 2),
  { disabled: true, label: "Lemon", swatch: "#e8c654", value: "lemon" },
];

const meta = {
  args: {
    defaultValue: "tomato",
    description: "Choose a variant",
    label: "Colour",
    options: colours,
  },
  component: OptionSelector,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Option Selector",
} satisfies Meta<typeof OptionSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pills: Story = {};

export const Swatches: Story = { args: { variant: "swatches" } };

export const UnavailableOption: Story = {
  args: {
    options: unavailableColours,
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("radio", { name: "Tomato" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "Pea" })).toBeChecked();
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Pills", <OptionSelector key="Pills" {...meta.args} name="gallery-pills" />],
        [
          "Swatches",
          <OptionSelector
            key="Swatches"
            {...meta.args}
            name="gallery-swatches"
            variant="swatches"
          />,
        ],
        [
          "Unavailable option",
          <OptionSelector
            key="Unavailable option"
            {...meta.args}
            name="gallery-unavailable"
            options={unavailableColours}
          />,
        ],
        [
          "Disabled",
          <OptionSelector key="Disabled" {...meta.args} disabled name="gallery-disabled" />,
        ],
      ]}
    />
  ),
};
