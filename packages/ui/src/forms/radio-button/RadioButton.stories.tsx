import { useId, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { RadioButton } from "./index";

const meta = {
  args: { label: "Public", name: "visibility", value: "public" },
  component: RadioButton,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Radio Button",
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function Group({ disabledOption = false }: { disabledOption?: boolean }) {
  const [selected, setSelected] = useState("public");
  const name = useId();
  return (
    <fieldset className="grid justify-items-start gap-(--spacing-sm)">
      <legend className="mb-(--spacing-s) text-sm font-medium">Portfolio visibility</legend>
      {[
        { label: "Public", value: "public" },
        { label: "Unlisted", value: "unlisted" },
      ].map((option) => (
        <RadioButton
          isChecked={selected === option.value}
          key={option.value}
          label={option.label}
          name={name}
          onToggle={() => setSelected(option.value)}
          value={option.value}
        />
      ))}
      <RadioButton
        disabled={disabledOption}
        label="Password protected"
        name={name}
        value="password"
      />
    </fieldset>
  );
}

export const Variants: Story = { render: () => <Group /> };

export const Disabled: Story = {
  args: { disabled: true },
};

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    const publicOption = canvas.getByRole("radio", { name: "Public" });
    await userEvent.click(publicOption);
    await expect(publicOption).toBeChecked();
    const unlisted = canvas.getByRole("radio", { name: "Unlisted" });
    await userEvent.keyboard("{ArrowDown}");
    await expect(unlisted).toBeChecked();
    await expect(publicOption).not.toBeChecked();
  },
  render: () => <Group disabledOption />,
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Unselected",
          <RadioButton
            key="Unselected"
            label="Unlisted"
            name="gallery-unselected"
            value="unlisted"
          />,
        ],
        [
          "Selected",
          <RadioButton
            defaultChecked
            key="Selected"
            label="Public"
            name="gallery-selected"
            value="public"
          />,
        ],
        [
          "Disabled",
          <RadioButton
            disabled
            key="Disabled"
            label="Password protected"
            name="gallery-disabled"
            value="password"
          />,
        ],
        ["Controlled group", <Group disabledOption key="Controlled group" />],
      ]}
    />
  ),
};
