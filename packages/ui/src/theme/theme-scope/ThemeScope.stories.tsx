import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Eyebrow } from "../../typography/eyebrow";
import { Body2, Heading3 } from "../../typography/typography";
import { ThemeScope, useThemeScope } from "./index";

function Sample({ label }: { label: string }) {
  return (
    <div className="grid gap-s rounded-lg border bg-card p-md text-card-foreground shadow-md">
      <Eyebrow className="text-card-foreground">{label}</Eyebrow>
      <Heading3>Selected work</Heading3>
      <Body2>The same content under its own theme.</Body2>
      <span className="w-fit rounded-md bg-primary px-sm py-s text-sm text-primary-foreground">
        Primary
      </span>
      <span className="text-sm dark:underline">Underlined in dark only</span>
    </div>
  );
}

const meta = {
  component: ThemeScope,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Theme/Theme Scope",
} satisfies Meta<typeof ThemeScope>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { brand: "emerald", className: "max-w-sm p-md", mode: "light" },
  render: (args) => (
    <ThemeScope {...args}>
      <Sample label="One scope" />
    </ThemeScope>
  ),
};

export const IndependentPreviews: Story = {
  render: () => (
    <div className="grid gap-md sm:grid-cols-2">
      <ThemeScope
        appearance={{ radius: "square", spacing: "compact" }}
        brand="emerald"
        className="p-md"
        mode="light"
      >
        <Sample label="Editor · light · compact" />
      </ThemeScope>
      <ThemeScope
        appearance={{ radius: "rounded", spacing: "spacious" }}
        brand="violet"
        className="p-md"
        mode="dark"
      >
        <Sample label="Published · dark · spacious" />
      </ThemeScope>
    </div>
  ),
};

/** Direct CSS values and utilities should agree even inside a different parent theme. */
export const ScopedTokens: Story = {
  play: async ({ canvas }) => {
    for (const pair of canvas.getAllByRole("group")) {
      const [utility, direct] = Array.from(pair.children, (node) => getComputedStyle(node));
      if (!utility || !direct) throw new Error("Missing token comparison");
      await expect(utility.boxShadow.endsWith(direct.boxShadow)).toBe(true);
      await expect(direct.borderRadius).toBe(utility.borderRadius);
      await expect(direct.fontSize).toBe(utility.fontSize);
    }
  },
  render: () => (
    <ThemeScope appearance={{ shadow: "soft" }} className="grid gap-xl p-lg">
      {(
        [
          { radius: "square", scale: "small", shadow: "none" },
          { radius: "small", scale: "95", shadow: "soft" },
          { radius: "base", scale: "base", shadow: "medium" },
          { radius: "rounded", scale: "large", shadow: "strong" },
        ] as const
      ).map((appearance) => (
        <ThemeScope
          appearance={appearance}
          aria-label={appearance.shadow}
          className="grid gap-md sm:grid-cols-2"
          key={appearance.shadow}
          role="group"
        >
          <div className="rounded-md border bg-card p-md text-sm shadow-md">
            {appearance.shadow} · Tailwind
          </div>
          <div
            className="border bg-card p-md"
            style={{
              borderRadius: "var(--radius-md)",
              boxShadow: "var(--shadow-md)",
              fontSize: "var(--text-sm)",
            }}
          >
            {appearance.shadow} · CSS
          </div>
        </ThemeScope>
      ))}
    </ThemeScope>
  ),
};

export const NestedInheritance: Story = {
  render: () => (
    <ThemeScope
      appearance={{ radius: "rounded" }}
      brand="sand"
      className="grid gap-md p-md"
      mode="dark"
    >
      <Sample label="Page · dark sand" />
      <ThemeScope appearance={{ spacing: "compact" }} className="p-md" mode="light">
        <Sample label="Section · inherits sand and radius" />
      </ThemeScope>
    </ThemeScope>
  ),
};

function Portal() {
  const [open, setOpen] = useState(false);
  const scope = useThemeScope();
  return (
    <div className="grid gap-s">
      <button
        className="w-fit rounded-md border px-sm py-s"
        onClick={() => setOpen(!open)}
        type="button"
      >
        {open ? "Hide" : "Show"} detached surface
      </button>
      {open && (
        <div {...scope} data-testid="detached">
          <div className="rounded-md bg-popover p-md text-popover-foreground">
            Carries the scope's theme.
          </div>
        </div>
      )}
    </div>
  );
}

/** Portal content mounts outside the scope, so spread `useThemeScope()` on it. */
export const PortalAttributes: Story = {
  render: () => (
    <ThemeScope brand="blue" className="max-w-sm p-md" mode="dark">
      <Portal />
    </ThemeScope>
  ),
};
