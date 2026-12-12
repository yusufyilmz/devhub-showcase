import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import type { SegmentedControlOption } from "./SegmentedControl";
import { SegmentedControl } from "./SegmentedControl";

const options: SegmentedControlOption[] = [
  { label: "All", value: "all" },
  { label: "Drafts", value: "drafts" },
  { label: "Published", value: "published" },
];

const optionsWithDisabled = [
  ...options.slice(0, 2),
  { disabled: true, label: "Published", value: "published" },
];

const segmentedControlStory = {
  args: {
    "aria-label": "Show",
    defaultValue: "all",
    onValueChange: fn(),
    options,
  },
} satisfies Meta<typeof SegmentedControl>;

const meta = {
  component: SegmentedControl,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Segmented Control",
} satisfies Meta<typeof SegmentedControl>;

export default meta;

type SegmentedControlStory = StoryObj<
  typeof segmentedControlStory & { component: typeof SegmentedControl }
>;

export const Default: SegmentedControlStory = {
  ...segmentedControlStory,
};

export const Variants: SegmentedControlStory = {
  ...segmentedControlStory,
  render: (args) => (
    <div className="flex flex-col items-start gap-(--spacing-md)">
      {["all", "drafts", "published"].map((value) => (
        <SegmentedControl {...args} aria-label={`Show ${value}`} defaultValue={value} key={value} />
      ))}
    </div>
  ),
};

export const WithDisabledOption: SegmentedControlStory = {
  ...segmentedControlStory,
  args: { ...segmentedControlStory.args, options: optionsWithDisabled },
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

export const InContext: SegmentedControlStory = {
  ...segmentedControlStory,
  render: () => <Filter />,
};

export const Interaction: SegmentedControlStory = {
  ...segmentedControlStory,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Drafts" }));
    expect(args.onValueChange).toHaveBeenCalledWith("drafts");
    expect(canvas.getByRole("radio", { name: "Drafts" })).toHaveAttribute("aria-checked", "true");
  },
};

export const ToggleGroupPresentation: SegmentedControlStory = {
  ...segmentedControlStory,
  args: {
    ...segmentedControlStory.args,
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

export const AllVariants: SegmentedControlStory = {
  ...segmentedControlStory,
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

const segmentedToggleGroupOptions = [
  { label: "List", value: "list" },
  { label: "Board", value: "board" },
  { label: "Calendar", value: "calendar" },
  { disabled: true, label: "Archive", value: "archive" },
];

const segmentedToggleGroupStory = {
  args: {
    "aria-label": "View",
    defaultValue: "list",
    onValueChange: fn(),
    options: segmentedToggleGroupOptions,
    presentation: "toggle-group",
  },
  render: (args) => <SegmentedControl {...args} />,
} satisfies Meta<typeof SegmentedControl>;

type SegmentedToggleGroupStory = StoryObj<
  typeof segmentedToggleGroupStory & { component: typeof SegmentedControl }
>;

export const SegmentedToggleGroupDefault: SegmentedToggleGroupStory = {
  ...segmentedToggleGroupStory,
};

export const SegmentedToggleGroupDisabled: SegmentedToggleGroupStory = {
  ...segmentedToggleGroupStory,
  args: {
    ...segmentedToggleGroupStory.args,
    options: segmentedToggleGroupOptions.map((option) => ({ ...option, disabled: true })),
  },
};

export const SegmentedToggleGroupSelected: SegmentedToggleGroupStory = {
  ...segmentedToggleGroupStory,
  args: { ...segmentedToggleGroupStory.args, defaultValue: "board" },
};

export const SegmentedToggleGroupInteraction: SegmentedToggleGroupStory = {
  ...segmentedToggleGroupStory,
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

export const SegmentedToggleGroupAlignmentVariants: SegmentedToggleGroupStory = {
  ...segmentedToggleGroupStory,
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

export const SegmentedToggleGroupAllVariants: SegmentedToggleGroupStory = {
  ...segmentedToggleGroupStory,
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...segmentedToggleGroupOptions
          .filter((option) => !option.disabled)
          .map(
            ({ label, value }) =>
              [
                `${label} selected`,
                <SegmentedControl
                  {...segmentedToggleGroupStory.args}
                  aria-label={`View with ${value} selected`}
                  defaultValue={value}
                  key={`${label} selected`}
                />,
              ] as const,
          ),
        [
          "Disabled group",
          <SegmentedControl
            {...segmentedToggleGroupStory.args}
            aria-label="View disabled group"
            disabled
            key="Disabled group"
          />,
        ],
      ]}
    />
  ),
};
