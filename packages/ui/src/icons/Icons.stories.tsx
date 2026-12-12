import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../actions/button";
import { VariantGallery } from "../story-helpers/VariantGallery";
import {
  ArrowRight,
  Check,
  ChevronDown,
  GitHubIcon,
  LinkedInIcon,
  LoaderCircle,
  Mail,
  Moon,
  Pencil,
  Sun,
  TriangleAlert,
} from "./index";

const sizes = [16, 20, 24, 32];

function Sizes() {
  return (
    <ul className="flex items-end gap-6 text-foreground">
      {sizes.map((size) => (
        <li className="flex flex-col items-center gap-2" key={size}>
          <Mail size={size} />
          <GitHubIcon size={size} />
          <LinkedInIcon size={size} />
          <span className="text-xs text-muted-foreground">{size}px</span>
        </li>
      ))}
    </ul>
  );
}

const meta = {
  component: Sizes,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Icons",
} satisfies Meta<typeof Sizes>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ColourRoles: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <Button presentation="expressive">
          Continue <ArrowRight />
        </Button>
        <Button presentation="expressive" variant="outline">
          <Pencil /> Edit
        </Button>
        <Button presentation="expressive" variant="ghost">
          <Mail /> Email
        </Button>
        <Button disabled presentation="expressive">
          <Pencil /> Edit
        </Button>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <span className="flex items-center gap-1">
          <Check className="size-4 text-success" /> Saved
        </span>
        <span className="flex items-center gap-1">
          <TriangleAlert className="size-4 text-warning" /> Review
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Mail className="size-4" /> Optional
        </span>
      </div>
    </div>
  ),
};

export const IconOnlyActions: Story = {
  play: async ({ canvas }) => {
    const github = canvas.getByRole("button", { name: "Open GitHub" });
    await expect(github.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await expect(canvas.getByRole("button", { name: "Edit profile" })).toBeEnabled();
    await expect(canvas.getByRole("button", { name: "Open LinkedIn" })).toBeDisabled();
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Button aria-label="Edit profile" presentation="icon">
        <Pencil />
      </Button>
      <Button aria-label="Open GitHub" presentation="icon" variant="outline">
        <GitHubIcon />
      </Button>
      <Button aria-label="Open LinkedIn" disabled presentation="icon" variant="ghost">
        <LinkedInIcon />
      </Button>
    </div>
  ),
};

function MotionExample() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  return (
    <div className="flex items-center gap-4 text-foreground">
      <Button
        aria-expanded={open}
        aria-label="Details"
        onClick={() => setOpen(!open)}
        presentation="icon"
      >
        <ChevronDown
          className={`transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </Button>
      <Button
        aria-label="Dark theme"
        aria-pressed={dark}
        onClick={() => setDark(!dark)}
        presentation="icon"
      >
        {dark ? <Moon /> : <Sun />}
      </Button>
      <span className="flex items-center gap-2 text-sm" role="status">
        <LoaderCircle className="size-4 motion-spin" /> Saving
      </span>
    </div>
  );
}

export const Motion: Story = {
  play: async ({ canvas, userEvent }) => {
    const details = canvas.getByRole("button", { name: "Details" });
    await userEvent.click(details);
    await expect(details).toHaveAttribute("aria-expanded", "true");
    const theme = canvas.getByRole("button", { name: "Dark theme" });
    await userEvent.click(theme);
    await expect(theme).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving");
  },
  render: () => <MotionExample />,
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Sizes and brand marks", <Sizes key="sizes-and-brand-marks" />],
        [
          "Navigation",
          <div className="flex gap-4" key="navigation">
            <ArrowRight />
            <ChevronDown />
            <Pencil />
            <Mail />
          </div>,
        ],
        [
          "Feedback",
          <div className="flex gap-4" key="feedback">
            <Check className="text-success" />
            <TriangleAlert className="text-warning" />
            <LoaderCircle className="motion-safe:animate-spin" />
          </div>,
        ],
        [
          "Appearance",
          <div className="flex gap-4" key="appearance">
            <Sun />
            <Moon />
          </div>,
        ],
        ["Motion preference", <MotionExample key="motion-preference" />],
      ]}
    />
  ),
};
