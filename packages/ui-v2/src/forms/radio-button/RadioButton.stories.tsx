import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { RadioButton } from "./index";

const meta = {
  args: { label: "Public", name: "visibility", value: "public" },
  component: RadioButton,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Radio Button",
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function Group({ disabledOption = false }: { disabledOption?: boolean }) {
  const [selected, setSelected] = useState("public");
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
          name="visibility"
          onToggle={() => setSelected(option.value)}
          value={option.value}
        />
      ))}
      <RadioButton
        disabled={disabledOption}
        label="Password protected"
        name="visibility"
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
  play: async ({ canvas }) => {
    const publicOption = canvas.getByRole("radio", { name: "Public" });
    await userEvent.click(publicOption);
    await expect(publicOption).toBeChecked();
    const unlisted = canvas.getByRole("radio", { name: "Unlisted" });
    await userEvent.click(unlisted);
    await expect(unlisted).toBeChecked();
    await expect(publicOption).not.toBeChecked();
  },
  render: () => <Group />,
};
