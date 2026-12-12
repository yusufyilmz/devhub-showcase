import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SegmentedControl, type SegmentedControlOption } from "./SegmentedControl";

const options: SegmentedControlOption[] = [
  { label: "All", value: "all" },
  { label: "Drafts", value: "drafts" },
  { label: "Published", value: "published" },
];

const optionsWithDisabled = [
  ...options.slice(0, 2),
  { disabled: true, label: "Published", value: "published" },
];

const meta = {
  args: {
    "aria-label": "Show",
    defaultValue: "all",
    onValueChange: fn(),
    options,
  },
  component: SegmentedControl,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Segmented Control",
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-(--spacing-md)">
      {["all", "drafts", "published"].map((value) => (
        <SegmentedControl {...args} aria-label={`Show ${value}`} defaultValue={value} key={value} />
      ))}
    </div>
  ),
};

export const WithDisabledOption: Story = {
  args: {
    options: optionsWithDisabled,
  },
};

function Filter() {
  const [value, setValue] = useState("all");
  return (
    <div className="flex flex-col items-start gap-(--spacing-sm)">
      <SegmentedControl
        aria-label="Show"
        onValueChange={setValue}
        options={options}
        value={value}
      />
      <p className="text-muted-foreground text-sm">Showing {value}</p>
    </div>
  );
}

export const InContext: Story = {
  render: () => <Filter />,
};

export const Interaction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Drafts" }));
    expect(args.onValueChange).toHaveBeenCalledWith("drafts");
    expect(canvas.getByRole("radio", { name: "Drafts" })).toHaveAttribute("aria-checked", "true");
  },
};

export const ToggleGroupPresentation: Story = {
  args: {
    options: optionsWithDisabled,
    presentation: "toggle-group",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    const all = canvas.getByRole("button", { name: "All" });
    const drafts = canvas.getByRole("button", { name: "Drafts" });
    await expect(all).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(drafts).toHaveFocus();
    await expect(all).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("drafts");
    await expect(drafts).toHaveAttribute("aria-pressed", "true");
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...options.map(
          ({ label, value }) =>
            [
              `${label} selected`,
              <SegmentedControl
                aria-label={`Show ${value} selected`}
                defaultValue={value}
                key={`${label} selected`}
                name={`gallery-show-${value}`}
                options={options}
              />,
            ] as const,
        ),
        [
          "Disabled option",
          <SegmentedControl
            aria-label="Show with disabled option"
            key="Disabled option"
            name="gallery-show-option-disabled"
            options={optionsWithDisabled}
          />,
        ],
        [
          "Disabled group",
          <SegmentedControl
            aria-label="Show disabled group"
            disabled
            key="Disabled group"
            name="gallery-show-disabled"
            options={options}
          />,
        ],
        [
          "Toggle group presentation",
          <SegmentedControl
            aria-label="Show with toggles"
            key="Toggle group presentation"
            options={optionsWithDisabled}
            presentation="toggle-group"
          />,
        ],
        ["Controlled filter", <Filter key="Controlled filter" />],
      ]}
    />
  ),
};
