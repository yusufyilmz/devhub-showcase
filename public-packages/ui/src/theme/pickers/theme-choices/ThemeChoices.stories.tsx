import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import type { ThemeChoicesProps } from "./ThemeChoices";
import { ThemeChoices } from "./ThemeChoices";

function Demo(props: ThemeChoicesProps) {
  const [value, setValue] = useState(props.value);
  return (
    <div className="mx-auto max-w-lg">
      <ThemeChoices
        {...props}
        onValueChange={(next) => {
          setValue(next);
          props.onValueChange(next);
        }}
        value={value}
      />
    </div>
  );
}

const meta = {
  component: ThemeChoices,
  render: (args) => <Demo {...args} />,
  title: "UI/Theme/Demo/Theme Choices",
} satisfies Meta<typeof ThemeChoices>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tiles: Story = {
  args: {
    label: "Storefront",
    onValueChange: fn(),
    options: [
      {
        description: "Serif headlines",
        label: "Print",
        sampleStyle: { background: "var(--muted)", fontFamily: "serif" },
        value: "print",
      },
      {
        description: "Bold titles",
        label: "Gallery",
        sampleStyle: { color: "var(--primary)", fontWeight: 700 },
        value: "gallery",
      },
    ],
    value: "print",
  },
  play: async ({ args, canvas, userEvent }) => {
    const item = canvas.getByRole("radio", { name: "Gallery" });
    await userEvent.click(item);
    await expect(item).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith("gallery");
  },
};

export const PortfolioThemes: Story = {
  args: {
    label: "Portfolio style",
    onValueChange: fn(),
    options: (["studio", "paper"] as const).map((id) => ({
      attributes: { "data-portfolio-theme": id },
      label: id === "paper" ? "Paper" : "Studio",
      sampleStyle: {
        background: "rgb(var(--portfolio-surface-light))",
        color: "rgb(var(--portfolio-text-light))",
        fontFamily: "var(--portfolio-display)",
      },
      value: id,
    })),
    value: "studio",
  },
  play: async ({ canvasElement }) => {
    const sample = canvasElement.querySelector('[data-portfolio-theme="paper"]');
    if (!sample) throw new Error("The Paper sample is missing its theme attribute");
    await expect(getComputedStyle(sample).backgroundColor).toBe("rgb(255, 252, 245)");
  },
};

export const Swatches: Story = {
  args: {
    label: "Accent",
    onValueChange: fn(),
    options: [
      { color: "var(--primary)", label: "Brand", value: "brand" },
      { color: "var(--foreground)", label: "Ink", value: "ink" },
    ],
    value: "brand",
    variant: "swatch",
  },
  play: async ({ args, canvas, userEvent }) => {
    const item = canvas.getByRole("radio", { name: "Ink" });
    await userEvent.click(item);
    await expect(item).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith("ink");
  },
};

export const AllVariants: StoryObj = {
  render: () => <StoryGallery stories={{ default: meta, PortfolioThemes, Swatches, Tiles }} />,
};
