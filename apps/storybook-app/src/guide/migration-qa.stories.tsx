import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { SectionHeading } from "@shared/ui/section-heading";
import { ThemeScope } from "@shared/ui/theme-scope";
import { StudioButton } from "@shared/ui_old/studio-button";
import { SectionHeading as LegacySectionHeading } from "@shared/ui_old/typography";

const meta = {
  parameters: { a11y: { test: "error" }, layout: "fullscreen" },
  title: "Storybook/Guide/Migration Qa",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const sample = {
  description: "Independent work in research and publishing.",
  eyebrow: "Portfolio",
  level: 2,
  title: "Selected work",
} as const;

export const MixedComposition: Story = {
  parameters: { chromatic: { viewports: [390, 1440] } },
  play: async ({ canvas }) => {
    const legacy = canvas.getByRole("region", { name: "UI v1" });
    const current = canvas.getByRole("region", { name: "UI v2" });
    const alternate = canvas.getByRole("region", { name: "Independent theme" });
    for (const scope of [legacy, current, alternate]) {
      await expect(within(scope).getByRole("heading", { name: sample.title })).toBeVisible();
    }
    await expect(window.getComputedStyle(legacy).backgroundColor).toBe(
      window.getComputedStyle(current).backgroundColor,
    );
    await expect(window.getComputedStyle(alternate).backgroundColor).not.toBe(
      window.getComputedStyle(current).backgroundColor,
    );
    await expect(window.getComputedStyle(alternate).paddingTop).not.toBe(
      window.getComputedStyle(legacy).paddingTop,
    );
  },
  render: () => (
    <main className="mx-auto grid max-w-5xl min-w-0 gap-md">
      <h1 className="text-2xl font-semibold">UI v1 and v2 composition</h1>
      <div className="grid gap-md md:grid-cols-2">
        <ThemeScope
          appearance={{ spacing: "comfortable" }}
          aria-label="UI v1"
          brand="sand"
          className="grid min-w-0 gap-md rounded-lg border p-md"
          mode="light"
          role="region"
        >
          <p className="text-sm text-muted-foreground">UI v1 · Sand light</p>
          <LegacySectionHeading {...sample} id="legacy-work" />
        </ThemeScope>
        <ThemeScope
          appearance={{ spacing: "comfortable" }}
          aria-label="UI v2"
          brand="sand"
          className="grid min-w-0 gap-md rounded-lg border p-md"
          mode="light"
          role="region"
        >
          <p className="text-sm text-muted-foreground">UI v2 · Sand light</p>
          <SectionHeading
            {...sample}
            actions={<StudioButton variant="outline">View projects</StudioButton>}
            id="current-work"
          />
        </ThemeScope>
      </div>
      <ThemeScope
        appearance={{ spacing: "spacious" }}
        aria-label="Independent theme"
        brand="platform"
        className="grid min-w-0 gap-md rounded-lg border p-md"
        mode="dark"
        role="region"
      >
        <p className="text-sm text-muted-foreground">UI v2 · Platform dark · spacious</p>
        <SectionHeading {...sample} id="alternate-work" layout="responsive" />
      </ThemeScope>
    </main>
  ),
};

function ActionComposition() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="mx-auto grid max-w-3xl gap-md rounded-lg border p-lg">
      <SectionHeading
        actions={
          <>
            <StudioButton onClick={() => setSubmitted(true)}>Save example</StudioButton>
            <StudioButton disabled variant="outline">
              Unavailable
            </StudioButton>
            <StudioButton loading loadingLabel="Saving example" variant="outline">
              Save
            </StudioButton>
          </>
        }
        description="Review the action slot with keyboard navigation."
        id="edit-section"
        level={1}
        title="Edit portfolio section"
      />
      <p className="text-sm text-muted-foreground" role="status">
        {submitted ? "Example saved" : "Ready to save"}
      </p>
    </main>
  );
}

export const KeyboardActions: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Save example" });
    const busy = canvas.getByRole("button", { name: "Saving example" });
    await expect(canvas.getByRole("button", { name: "Unavailable" })).toBeDisabled();
    await expect(busy).toBeDisabled();
    await expect(busy).toHaveAttribute("aria-busy", "true");
    await userEvent.tab();
    await expect(save).toHaveFocus();
    await expect(save.matches(":focus-visible")).toBe(true);
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("Example saved");
  },
  render: () => <ActionComposition />,
};

export const ReducedMotion: Story = {
  globals: { motion: "reduced" },
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const busy = canvas.getByRole("button", { name: "Saving example" });
    const spinner = busy.querySelector("svg");
    await expect(spinner).toBeVisible();
    await expect(spinner).toHaveStyle({ animationName: "none" });
    await expect(busy).toHaveAttribute("aria-busy", "true");
  },
  render: () => <ActionComposition />,
};
