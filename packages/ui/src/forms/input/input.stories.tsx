import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search } from "lucide-react";
import { expect, fn, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Input } from "./index";

const meta = {
  args: { "aria-label": "Project name", placeholder: "Project name" },
  component: Input,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Forms/Input",
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
};

export const LeadingIcon: Story = {
  args: { "aria-label": "Find a project", leadingIcon: <Search />, placeholder: "Find a project" },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("textbox", { name: "Find a project" });
    await userEvent.type(field, "Services");
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue("Services");
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Input {...args} />
      <Input {...args} defaultValue="Project name" />
      <Input {...args} aria-invalid defaultValue="Untitled project" />
      <Input {...args} disabled />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Input {...args} />
      <Input {...args} density="comfortable" />
      <Input {...args} size="portfolio" />
    </div>
  ),
};

const inputSizes = [
  { density: "compact", label: "Compact", size: "default" },
  { density: "comfortable", label: "Comfortable", size: "default" },
  { density: "compact", label: "Portfolio", size: "portfolio" },
] as const;

export const SizeStates: Story = {
  play: async ({ canvas, userEvent }) => {
    for (const { label } of inputSizes) {
      const field = canvas.getByRole("textbox", { name: `${label} focus example` });
      canvas.getByRole("textbox", { name: `${label} filled` }).focus();
      await userEvent.tab();
      await expect(field).toHaveFocus();
      await expect(canvas.getByRole("textbox", { name: `${label} disabled` })).toBeDisabled();
    }
  },
  render: () => (
    <div className="grid max-w-5xl gap-md md:grid-cols-3">
      {inputSizes.map(({ label, ...size }) => (
        <fieldset className="grid min-w-0 gap-s" key={label}>
          <legend className="text-sm font-medium">{label}</legend>
          <Input {...size} aria-label={`${label} empty`} placeholder="Project name" />
          <Input {...size} aria-label={`${label} filled`} defaultValue="DevHub" />
          <Input {...size} aria-label={`${label} focus example`} defaultValue="Portfolio" />
          <Input {...size} aria-invalid aria-label={`${label} invalid`} defaultValue="Untitled" />
          <Input {...size} aria-label={`${label} disabled`} disabled placeholder="Unavailable" />
        </fieldset>
      ))}
    </div>
  ),
};

export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "Untitled project" },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: { disabled: true },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
};

export const Interaction: Story = {
  args: { onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole("textbox", { name: "Project name" });
    await userEvent.click(field);
    await expect(field).toHaveFocus();
    await userEvent.type(field, "DevHub");
    await expect(field).toHaveValue("DevHub");
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={inputSizes.map(({ label, ...size }) => [
        label,
        <div className="grid gap-s" key={label}>
          <Input {...size} aria-label={`${label} empty`} placeholder="Project name" />
          <Input {...size} aria-label={`${label} filled`} defaultValue="DevHub" />
          <Input {...size} aria-invalid aria-label={`${label} invalid`} defaultValue="Untitled" />
          <Input {...size} aria-label={`${label} disabled`} disabled placeholder="Unavailable" />
        </div>,
      ])}
    />
  ),
};
