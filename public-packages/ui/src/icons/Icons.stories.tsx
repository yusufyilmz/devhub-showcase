import { type ComponentProps, type ReactNode, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { VariantGallery } from "../__mocks__/VariantGallery";
import { Button } from "../actions/button";
import { ThemeScopeProvider } from "../theme/providers/theme-scope";
import { type AppearanceValue, appearanceOptions } from "../theme/variables";
import {
  LoginOrbitArtwork,
  PrintArtwork,
  RangeArtwork,
  RidgeArtwork,
  RosetteArtwork,
} from "./Artwork";
import { BrandMark } from "./BrandMark";
import { DecorativeIcon } from "./DecorativeIcon";
import { GoogleIcon } from "./GoogleIcon";
import {
  ArrowRight,
  Check,
  ChevronDown,
  GitHubIcon,
  LinkedInIcon,
  LoaderCircle,
  LucideProvider,
  Mail,
  Moon,
  Pencil,
  Sun,
  TriangleAlert,
  useLucideContext,
} from "./index";
import { initialsIconSvg } from "./initials-icon-svg";
import { OrbitArtwork } from "./OrbitArtwork";
import { SocialIcon } from "./SocialIcon";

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

type IconSettings = Omit<ComponentProps<typeof LucideProvider>, "children" | "nonScalingStroke"> & {
  iconColor: "toolbar" | AppearanceValue<"icon-color">;
  nonScalingStroke: "toolbar" | "fixed" | "scaled";
};

function IconPlayground({ iconColor, ...overrides }: IconSettings) {
  const toolbar = useLucideContext();
  const settings = {
    ...overrides,
    nonScalingStroke:
      overrides.nonScalingStroke === "toolbar"
        ? toolbar.nonScalingStroke
        : overrides.nonScalingStroke === "fixed",
    size: overrides.size === "toolbar" ? toolbar.size : overrides.size,
    strokeWidth: overrides.strokeWidth === "toolbar" ? toolbar.strokeWidth : overrides.strokeWidth,
  };
  return (
    <div
      className="grid gap-md rounded-lg border bg-card p-lg text-card-foreground shadow-sm"
      data-icon-color={iconColor === "toolbar" ? undefined : iconColor}
    >
      <LucideProvider {...settings}>
        <div className="flex flex-wrap items-center gap-md">
          <Mail />
          <Pencil />
          <Sun />
          <GitHubIcon />
          <LinkedInIcon />
        </div>
      </LucideProvider>
      <p className="text-sm text-muted-foreground">
        {settings.size}px · {settings.strokeWidth}px stroke ·{" "}
        {settings.nonScalingStroke ? "fixed" : "scaled"} ·{" "}
        {settings.color === "currentColor" ? iconColor : settings.color}
      </p>
    </div>
  );
}

/** The toolbar sets defaults. Reset the story controls to follow the toolbar again. */
export const ProviderSettings: StoryObj<IconSettings> = {
  args: {
    absoluteStrokeWidth: false,
    className: "",
    color: "currentColor",
    iconColor: "toolbar",
    nonScalingStroke: "toolbar",
    size: "toolbar",
    strokeWidth: "toolbar",
  },
  argTypes: {
    absoluteStrokeWidth: { control: "boolean", description: "Legacy stroke sizing" },
    className: { control: "text" },
    color: { control: "color", description: "Use currentColor to follow the icon color setting." },
    iconColor: { control: "select", options: ["toolbar", ...appearanceOptions["icon-color"]] },
    nonScalingStroke: {
      control: "select",
      name: "Stroke scaling",
      options: ["toolbar", "scaled", "fixed"],
    },
    size: { control: "select", name: "Size", options: ["toolbar", 12, ...sizes, 40, 48, 64] },
    strokeWidth: {
      control: "select",
      name: "Stroke width",
      options: ["toolbar", 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4],
    },
  },
  render: (args, { globals }) => (
    <IconPlayground
      {...args}
      iconColor={args.iconColor === "toolbar" ? globals.iconColor : args.iconColor}
    />
  ),
};

const roleColors = {
  foreground: "text-foreground",
  inherit: "text-inherit",
  muted: "text-muted-foreground",
  primary: "text-primary",
};

export const ThemeDefaults: Story = {
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll("[data-mode] > [data-icon-color]");
    await expect(rows).toHaveLength(2 * appearanceOptions["icon-color"].length);
    for (const row of rows) {
      const [icon, label, status, action] = Array.from(row.children);
      const arrow = action?.querySelector("svg");
      if (!icon || !label || !status?.firstElementChild || !action || !arrow)
        throw new Error("Missing icon sample");
      await waitFor(() =>
        expect(getComputedStyle(icon).stroke).toBe(getComputedStyle(label).color),
      );
      await expect(getComputedStyle(status.firstElementChild).stroke).toBe(
        getComputedStyle(status).color,
      );
      await expect(getComputedStyle(arrow).stroke).toBe(getComputedStyle(action).color);
    }
  },
  render: () => (
    <div className="grid gap-md sm:grid-cols-2">
      {(["light", "dark"] as const).map((mode) => (
        <ThemeScopeProvider
          className="grid gap-sm rounded-lg border bg-card p-md text-card-foreground"
          key={mode}
          mode={mode}
        >
          {appearanceOptions["icon-color"].map((role) => (
            <div className="flex items-center gap-sm" data-icon-color={role} key={role}>
              <Mail />
              <span className={roleColors[role]}>{role}</span>
              <span className="ml-auto text-success">
                <Check className="text-success" />
              </span>
              <Button aria-label="Continue" presentation="icon">
                <ArrowRight />
              </Button>
            </div>
          ))}
        </ThemeScopeProvider>
      ))}
    </div>
  ),
};

export const ColourRoles: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <Button>
          Continue <ArrowRight />
        </Button>
        <Button variant="outline">
          <Pencil /> Edit
        </Button>
        <Button variant="ghost">
          <Mail /> Email
        </Button>
        <Button disabled>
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

const initialsSrc = `data:image/svg+xml,${encodeURIComponent(
  initialsIconSvg({ color: "#22d3ee", initials: "ME", title: "Mira Ellis" }),
)}`;

/** Every icon and drawing this package draws itself, without the lucide glyphs. */
export const AllCustomIcons: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const items: Record<string, ReactNode> = {
      BrandMark: <BrandMark className="size-8" />,
      DecorativeIcon: <DecorativeIcon icon={Mail} size={24} />,
      GitHubIcon: <GitHubIcon />,
      GoogleIcon: <GoogleIcon />,
      // biome-ignore lint/performance/noImgElement: previews an SVG data URL; the package has no next/image.
      initialsIconSvg: <img alt="" className="size-16" src={initialsSrc} />,
      LinkedInIcon: <LinkedInIcon />,
      LoginOrbitArtwork: <LoginOrbitArtwork />,
      OrbitArtwork: <OrbitArtwork />,
      PrintArtwork: <PrintArtwork className="w-48" />,
      RangeArtwork: <RangeArtwork />,
      RidgeArtwork: <RidgeArtwork fill="fill-primary" sky="fill-muted" />,
      RosetteArtwork: <RosetteArtwork className="size-32" />,
      "SocialIcon email": <SocialIcon kind="email" />,
      "SocialIcon github": <SocialIcon kind="github" />,
      "SocialIcon linkedin": <SocialIcon kind="linkedin" />,
      "SocialIcon pdf": <SocialIcon kind="pdf" />,
      "SocialIcon phone": <SocialIcon kind="phone" />,
    };
    return (
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-md text-primary">
        {Object.entries(items).map(([name, art]) => (
          <li className="grid content-between gap-sm rounded-lg border bg-card p-md" key={name}>
            <div className="grid h-40 place-items-center overflow-hidden [&>svg]:max-h-full [&>svg]:max-w-full">
              {art}
            </div>
            <span className="text-center text-xs text-muted-foreground">{name}</span>
          </li>
        ))}
      </ul>
    );
  },
};
