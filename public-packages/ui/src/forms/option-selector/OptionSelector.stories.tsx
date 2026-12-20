import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { OptionSelector, OptionSelectorOption } from "./index";

const colours = [
  { label: "Tomato", swatch: "#ea6852", value: "tomato" },
  { label: "Pea", swatch: "#6cad82", value: "pea" },
  { label: "Lemon", swatch: "#e8c654", value: "lemon" },
];

const unavailableColours = [
  ...colours.slice(0, 2),
  { disabled: true, label: "Lemon", swatch: "#e8c654", value: "lemon" },
];

const optionSelectorStory = {
  args: {
    defaultValue: "tomato",
    description: "Choose a variant",
    label: "Colour",
    options: colours,
  },
} satisfies Meta<typeof OptionSelector>;

const meta = {
  component: OptionSelector,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  subcomponents: { OptionSelectorOption },
  tags: ["autodocs"],
  title: "UI/Forms/Option Selector",
} satisfies Meta<typeof OptionSelector>;

export default meta;

type OptionSelectorStory = StoryObj<
  typeof optionSelectorStory & { component: typeof OptionSelector }
>;

export const Pills: OptionSelectorStory = {
  ...optionSelectorStory,
};

export const Swatches: OptionSelectorStory = {
  ...optionSelectorStory,
  args: { ...optionSelectorStory.args, variant: "swatches" },
};

export const UnavailableOption: OptionSelectorStory = {
  ...optionSelectorStory,
  args: { ...optionSelectorStory.args, options: unavailableColours },
};

export const Disabled: OptionSelectorStory = {
  ...optionSelectorStory,
  args: { ...optionSelectorStory.args, disabled: true },
};

export const Interaction: OptionSelectorStory = {
  ...optionSelectorStory,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("radio", { name: "Tomato" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "Pea" })).toBeChecked();
  },
};

export const AllVariants: OptionSelectorStory = {
  ...optionSelectorStory,
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Pills",
          <OptionSelector key="Pills" {...optionSelectorStory.args} name="gallery-pills" />,
        ],
        [
          "Swatches",
          <OptionSelector
            key="Swatches"
            {...optionSelectorStory.args}
            name="gallery-swatches"
            variant="swatches"
          />,
        ],
        [
          "Unavailable option",
          <OptionSelector
            key="Unavailable option"
            {...optionSelectorStory.args}
            name="gallery-unavailable"
            options={unavailableColours}
          />,
        ],
        [
          "Disabled",
          <OptionSelector
            key="Disabled"
            {...optionSelectorStory.args}
            disabled
            name="gallery-disabled"
          />,
        ],
      ]}
    />
  ),
};

const optionSelectorOptionStory = {
  args: { label: "Tomato", name: "colour", value: "tomato" },
  render: (args) => <OptionSelectorOption {...args} />,
} satisfies Meta<typeof OptionSelectorOption>;

type OptionSelectorOptionStory = StoryObj<
  typeof optionSelectorOptionStory & { component: typeof OptionSelectorOption }
>;

export const OptionSelectorOptionDefault: OptionSelectorOptionStory = {
  ...optionSelectorOptionStory,
};

export const OptionSelectorOptionSelected: OptionSelectorOptionStory = {
  ...optionSelectorOptionStory,
  args: { ...optionSelectorOptionStory.args, defaultChecked: true },
};

export const OptionSelectorOptionUnavailable: OptionSelectorOptionStory = {
  ...optionSelectorOptionStory,
  args: { ...optionSelectorOptionStory.args, disabled: true, label: "Lemon", value: "lemon" },
};

export const OptionSelectorOptionSwatch: OptionSelectorOptionStory = {
  ...optionSelectorOptionStory,
  args: { ...optionSelectorOptionStory.args, swatch: "#ea6852" },
};

export const OptionSelectorOptionInteraction: OptionSelectorOptionStory = {
  ...optionSelectorOptionStory,
  play: async ({ canvas, userEvent }) => {
    const radio = canvas.getByRole("radio", { name: "Tomato" });
    await userEvent.click(radio);
    await expect(radio).toBeChecked();
  },
};

export const OptionSelectorOptionAllVariants: OptionSelectorOptionStory = {
  ...optionSelectorOptionStory,
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Unselected",
          <OptionSelectorOption
            key="Unselected"
            {...optionSelectorOptionStory.args}
            name="gallery-unselected"
          />,
        ],
        [
          "Selected",
          <OptionSelectorOption
            key="Selected"
            {...optionSelectorOptionStory.args}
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
            {...optionSelectorOptionStory.args}
            name="gallery-swatch"
            swatch="#ea6852"
          />,
        ],
      ]}
    />
  ),
};
