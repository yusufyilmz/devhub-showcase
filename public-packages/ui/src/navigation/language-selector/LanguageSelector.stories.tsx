import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { LanguageSelector } from "./LanguageSelector";

const options = [
  { code: "EN", label: "English", value: "en" },
  { code: "TR", label: "Türkçe", value: "tr" },
];

const compactOptions = [...options, { code: "ES", label: "Español", value: "es" }].map(
  (option) => ({ ...option, label: `${option.code} · ${option.label}` }),
);

const meta = {
  args: { options, value: "en" },
  component: LanguageSelector,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Language Selector",
} satisfies Meta<typeof LanguageSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value ?? "en");
    return <LanguageSelector {...args} onValueChange={setValue} value={value} />;
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Compact: Story = {
  args: {
    onValueChange: fn(),
    options: compactOptions,
    presentation: "compact",
  },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Language: EN · English" });
    await expect(trigger.getBoundingClientRect().height).toBe(36);
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const spanish = await screen.findByRole("menuitemradio", { name: /Español/ });
    await expect(spanish.closest('[role="menu"]')).toHaveClass("shadow-xl");
    await userEvent.click(spanish);
    await expect(args.onValueChange).toHaveBeenCalledWith("es");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

function LanguageField() {
  const [value, setValue] = useState("en");
  return (
    <LanguageSelector
      label="Language field"
      onValueChange={setValue}
      options={options}
      value={value}
    />
  );
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Field", <LanguageField key="field" />],
        [
          "Compact",
          <LanguageSelector
            key="compact"
            label="Compact language selector"
            options={compactOptions}
            presentation="compact"
          />,
        ],
        [
          "Disabled field",
          <LanguageSelector
            key="disabled-field"
            {...args}
            disabled
            label="Disabled language field"
          />,
        ],
        [
          "Disabled compact",
          <LanguageSelector
            disabled
            key="disabled-compact"
            label="Disabled compact language selector"
            options={compactOptions}
            presentation="compact"
          />,
        ],
      ]}
    />
  ),
};
