import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, within } from "storybook/test";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./index";

function DensityOptions() {
  return (
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Display density</SelectLabel>
        <SelectItem value="comfortable">Comfortable</SelectItem>
        <SelectItem value="compact">Compact</SelectItem>
        <SelectSeparator />
        <SelectItem disabled value="extra-compact">
          Extra compact
        </SelectItem>
      </SelectGroup>
    </SelectContent>
  );
}

const meta = {
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Select",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Placeholder: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Display density">
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <DensityOptions />
    </Select>
  ),
};

export const Selected: Story = {
  render: () => (
    <Select defaultValue="comfortable">
      <SelectTrigger aria-label="Display density">
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <DensityOptions />
    </Select>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-(--spacing-s)">
      <Select>
        <SelectTrigger aria-label="Default size">
          <SelectValue placeholder="Select a density" />
        </SelectTrigger>
        <DensityOptions />
      </Select>
      <Select defaultValue="compact">
        <SelectTrigger aria-label="Small size" size="sm">
          <SelectValue placeholder="Select a density" />
        </SelectTrigger>
        <DensityOptions />
      </Select>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Display density" invalid>
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <DensityOptions />
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger aria-label="Display density">
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <DensityOptions />
    </Select>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox", { name: "Display density" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
  render: () => (
    <Select>
      <SelectTrigger aria-label="Display density">
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <DensityOptions />
    </Select>
  ),
};

export const NarrowLocalized: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Görünüm yoğunluğu" });
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Kompakt" }));
    await expect(trigger).toHaveTextContent("Kompakt");
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: /uluslararası portfolyo/i }));
  },
  render: () => (
    <div className="w-49 max-w-full">
      <Select defaultValue="comfortable">
        <SelectTrigger aria-label="Görünüm yoğunluğu" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="comfortable">Uluslararası portfolyo ve yayın ayarları</SelectItem>
          <SelectItem value="compact">Kompakt</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};
