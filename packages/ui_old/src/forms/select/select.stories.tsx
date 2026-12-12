import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./index";

const longLabel = "Geniş aralık ve daha rahat okunabilen görünüm ayarları";

function DensitySelect({
  name = "Display density",
  defaultValue,
  open = false,
  size = "default",
  disabled,
  invalid,
  wide,
}: {
  name?: string;
  defaultValue?: string;
  open?: boolean;
  size?: "default" | "sm";
  disabled?: boolean;
  invalid?: boolean;
  wide?: boolean;
}) {
  return (
    <Select defaultOpen={open} defaultValue={defaultValue} disabled={disabled}>
      <SelectTrigger
        aria-invalid={invalid}
        aria-label={name}
        className={wide ? "w-[240px]" : "w-[196px]"}
        size={size}
      >
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <SelectContent align="start" position="popper">
        <SelectGroup>
          <SelectLabel>Display density</SelectLabel>
          <SelectItem value="comfortable">Comfortable</SelectItem>
          <SelectItem value="compact">Compact</SelectItem>
          <SelectItem disabled value="extra-compact">
            Extra compact
          </SelectItem>
          {defaultValue === "long" ? <SelectItem value="long">{longLabel}</SelectItem> : null}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

const meta = {
  component: DensitySelect,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=209-2428",
    },
  },
  tags: ["autodocs"],
  title: "UI Old/Forms/Select",
} satisfies Meta<typeof DensitySelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedTriggers: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["default", "sm"] as const).map((size) => (
        <div className="flex flex-wrap gap-sm" key={size}>
          <DensitySelect name={`${size} placeholder`} size={size} />
          <DensitySelect defaultValue="comfortable" name={`${size} selected`} size={size} />
          <DensitySelect defaultValue="long" name={`${size} long selection`} size={size} />
        </div>
      ))}
    </div>
  ),
};

export const OpenDefault: Story = { args: { defaultValue: "comfortable", open: true } };
export const OpenSmall: Story = { args: { ...OpenDefault.args, size: "sm" } };

export const MigratedTriggerStates: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Disabled" })).toBeDisabled();
    await expect(canvas.getByRole("combobox", { name: "Invalid" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  },
  render: () => (
    <div className="grid gap-sm">
      <DensitySelect defaultValue="comfortable" name="Closed" wide />
      <DensitySelect defaultValue="comfortable" disabled name="Disabled" wide />
      <DensitySelect defaultValue="comfortable" invalid name="Invalid" wide />
    </div>
  ),
};

export const Keyboard: Story = {
  args: { defaultValue: "comfortable" },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("combobox", { name: "Display density" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(body.getByRole("listbox")).toBeVisible();
    await waitFor(() => expect(body.getByRole("option", { name: "Comfortable" })).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(body.getByRole("option", { name: /^Compact$/ })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(trigger).toHaveTextContent("Compact");

    await userEvent.keyboard("{Enter}{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(body.queryByRole("listbox")).not.toBeInTheDocument();
  },
};
