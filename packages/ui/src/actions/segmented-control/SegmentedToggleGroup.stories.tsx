import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SegmentedControl } from "./SegmentedControl";

const options = [
  { label: "List", value: "list" },
  { label: "Board", value: "board" },
  { label: "Calendar", value: "calendar" },
  { disabled: true, label: "Archive", value: "archive" },
];

const meta = {
  args: {
    "aria-label": "View",
    defaultValue: "list",
    onValueChange: fn(),
    options,
    presentation: "toggle-group",
  },
  component: SegmentedControl,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Segmented Control/Segmented Toggle Group",
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { options: options.map((option) => ({ ...option, disabled: true })) },
};

export const Selected: Story = { args: { defaultValue: "board" } };

export const Interaction: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Board" }));
    await expect(args.onValueChange).toHaveBeenCalledWith("board");
    await expect(canvas.getByRole("button", { name: "Board" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const AlignmentVariants: Story = {
  render: () => {
    const alignment = [
      { label: "Left", value: "left" },
      { label: "Center", value: "center" },
      { label: "Right", value: "right" },
    ];
    return (
      <div className="grid gap-md sm:grid-cols-3">
        {[false, true].flatMap((disabled) =>
          alignment.map(({ label, value }) => (
            <SegmentedControl
              aria-label={`Alignment: ${label}`}
              defaultValue={value}
              disabled={disabled}
              key={`${value}-${disabled}`}
              options={alignment}
              presentation="toggle-group"
            />
          )),
        )}
      </div>
    );
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...options
          .filter((option) => !option.disabled)
          .map(
            ({ label, value }) =>
              [
                `${label} selected`,
                <SegmentedControl
                  {...meta.args}
                  aria-label={`View with ${value} selected`}
                  defaultValue={value}
                  key={`${label} selected`}
                />,
              ] as const,
          ),
        [
          "Disabled group",
          <SegmentedControl
            {...meta.args}
            aria-label="View disabled group"
            disabled
            key="Disabled group"
          />,
        ],
      ]}
    />
  ),
};
