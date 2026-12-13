import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Plus } from "lucide-react";
import { expect } from "storybook/test";

import { StudioButton } from "./StudioButton";
import type { StudioButtonSize } from "./types";

const sizes = ["sm", "md", "lg", "xl"] as const satisfies readonly StudioButtonSize[];

const meta = {
  args: { children: "Save changes" },
  argTypes: {
    size: { control: "select", options: sizes },
    variant: {
      control: "select",
      options: [
        "primary",
        "subtle",
        "default",
        "secondary",
        "outline",
        "destructive",
        "ghost",
        "link",
        "text",
        "unstyled",
      ],
    },
  },
  component: StudioButton,
  tags: ["autodocs"],
  title: "UI Old/Actions/Studio Button",
} satisfies Meta<typeof StudioButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Subtle: Story = { args: { variant: "subtle" } };
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Text: Story = { args: { variant: "text" } };
export const DangerOutline: Story = { args: { colorScheme: "danger", variant: "secondary" } };
export const Loading: Story = { args: { loading: true } };
export const WithIcons: Story = {
  render: (args) => (
    <StudioButton {...args} endIcon={<ArrowRight />} startIcon={<Plus />}>
      Continue
    </StudioButton>
  ),
};
export const StableLoadingWidth: Story = {
  play: async ({ canvas }) => {
    const readyButton = canvas.getByRole("button", { name: "Continue" });
    const loadingButton = canvas.getByRole("button", { name: "Working…" });
    const spinner = loadingButton.querySelector("svg");
    await expect(loadingButton).toBeDisabled();
    await expect(loadingButton).toHaveAttribute("aria-busy", "true");
    await expect(spinner?.getBoundingClientRect().height).toBe(16);
    await expect(loadingButton.getBoundingClientRect().width).toBe(
      readyButton.getBoundingClientRect().width,
    );
    await expect(loadingButton.getBoundingClientRect().height).toBe(46);
  },
  render: () => (
    <div className="flex flex-wrap gap-md">
      <StudioButton style={{ minHeight: 46, width: 143 }}>Continue</StudioButton>
      <StudioButton loading loadingLabel="Working…" style={{ minHeight: 46, width: 143 }}>
        Continue
      </StudioButton>
    </div>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
export const Sizes: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["primary", "subtle", "outline"] as const).map((variant) => (
        <div className="flex flex-wrap items-center gap-sm" key={variant}>
          {sizes.map((size) => (
            <StudioButton key={size} size={size} variant={variant}>
              {size.toUpperCase()}
            </StudioButton>
          ))}
        </div>
      ))}
    </div>
  ),
};
export const Link: Story = { args: { fullWidth: true, href: "#destination", variant: "subtle" } };
export const LoadingLink: Story = { args: { href: "#destination", loading: true } };

export const Back: Story = { args: { children: undefined, kind: "back", variant: "outline" } };
export const Home: Story = { args: { children: undefined, kind: "home", variant: "outline" } };
export const Add: Story = { args: { children: undefined, kind: "add" } };
export const DownloadCV: Story = {
  args: { children: undefined, download: "cv.pdf", href: "/cv.pdf", kind: "download" },
};
export const Project: Story = {
  args: { children: "See projects", href: "#projects", kind: "project", variant: "outline" },
};

export const ApprovedVariants: Story = {
  render: () => (
    <div className="grid w-full gap-sm">
      {(
        [
          "default",
          "destructive",
          "ghost",
          "link",
          "outline",
          "secondary",
          "primary",
          "subtle",
          "text",
          "unstyled",
        ] as const
      ).map((variant) => (
        <div className="flex flex-wrap gap-s" key={variant}>
          <StudioButton variant={variant}>Continue</StudioButton>
          <StudioButton disabled variant={variant}>
            Continue
          </StudioButton>
          <StudioButton loading loadingLabel="Working…" variant={variant}>
            Continue
          </StudioButton>
        </div>
      ))}
    </div>
  ),
};
