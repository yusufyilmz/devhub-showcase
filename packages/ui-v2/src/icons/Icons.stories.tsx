import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { IconButton } from "../actions/icon-button";
import { StudioButton } from "../actions/studio-button";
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
  title: "UI v2/Icons/Icons",
} satisfies Meta<typeof Sizes>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ColourRoles: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <StudioButton>
          Continue <ArrowRight />
        </StudioButton>
        <StudioButton variant="outline">
          <Pencil /> Edit
        </StudioButton>
        <StudioButton variant="ghost">
          <Mail /> Email
        </StudioButton>
        <StudioButton disabled>
          <Pencil /> Edit
        </StudioButton>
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
      <IconButton aria-label="Edit profile">
        <Pencil />
      </IconButton>
      <IconButton aria-label="Open GitHub" variant="outline">
        <GitHubIcon />
      </IconButton>
      <IconButton aria-label="Open LinkedIn" disabled variant="ghost">
        <LinkedInIcon />
      </IconButton>
    </div>
  ),
};

function MotionExample() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  return (
    <div className="flex items-center gap-4 text-foreground">
      <IconButton aria-expanded={open} aria-label="Details" onClick={() => setOpen(!open)}>
        <ChevronDown
          className={`transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </IconButton>
      <IconButton aria-label="Dark theme" aria-pressed={dark} onClick={() => setDark(!dark)}>
        {dark ? <Moon /> : <Sun />}
      </IconButton>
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
