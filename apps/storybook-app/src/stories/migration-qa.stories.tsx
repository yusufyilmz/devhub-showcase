import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { Button } from "@mystudio/ui/button";
import { SectionHeading } from "@mystudio/ui/section-heading";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

const meta = {
  parameters: { a11y: { test: "error" }, layout: "fullscreen" },
  title: "Storybook/Migration Qa",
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
    const plain = canvas.getByRole("region", { name: "Heading only" });
    const withActions = canvas.getByRole("region", { name: "Heading with actions" });
    const alternate = canvas.getByRole("region", { name: "Independent theme" });
    for (const scope of [plain, withActions, alternate]) {
      await expect(within(scope).getByRole("heading", { name: sample.title })).toBeVisible();
    }
    await expect(window.getComputedStyle(plain).backgroundColor).toBe(
      window.getComputedStyle(withActions).backgroundColor,
    );
    await expect(window.getComputedStyle(alternate).backgroundColor).not.toBe(
      window.getComputedStyle(withActions).backgroundColor,
    );
    await expect(window.getComputedStyle(alternate).paddingTop).not.toBe(
      window.getComputedStyle(plain).paddingTop,
    );
  },
  render: () => (
    <main className="mx-auto grid max-w-5xl min-w-0 gap-md">
      <h1 className="text-2xl font-semibold">Section headings and actions</h1>
      <div className="grid gap-md md:grid-cols-2">
        <ThemeScopeProvider
          appearance={{ spacing: "comfortable" }}
          aria-label="Heading only"
          brand="sand"
          className="grid min-w-0 gap-md rounded-lg border p-md"
          mode="light"
          role="region"
        >
          <p className="text-sm text-muted-foreground">Heading only · Sand light</p>
          <SectionHeading {...sample} id="plain-work" />
        </ThemeScopeProvider>
        <ThemeScopeProvider
          appearance={{ spacing: "comfortable" }}
          aria-label="Heading with actions"
          brand="sand"
          className="grid min-w-0 gap-md rounded-lg border p-md"
          mode="light"
          role="region"
        >
          <p className="text-sm text-muted-foreground">Heading with actions · Sand light</p>
          <SectionHeading
            {...sample}
            actions={<Button variant="outline">View projects</Button>}
            id="actions-work"
          />
        </ThemeScopeProvider>
      </div>
      <ThemeScopeProvider
        appearance={{ spacing: "spacious" }}
        aria-label="Independent theme"
        className="grid min-w-0 gap-md rounded-lg border p-md"
        mode="dark"
        role="region"
        theme="platform"
      >
        <p className="text-sm text-muted-foreground">Platform dark · spacious</p>
        <SectionHeading {...sample} id="alternate-work" layout="responsive" />
      </ThemeScopeProvider>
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
            <Button onClick={() => setSubmitted(true)}>Save example</Button>
            <Button disabled variant="outline">
              Unavailable
            </Button>
            <Button loading loadingLabel="Saving example" variant="outline">
              Save
            </Button>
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
    await expect(canvas.getByText("Example saved")).toHaveTextContent("Example saved");
  },
  render: () => <ActionComposition />,
};

export const ReducedMotion: Story = {
  globals: { motion: "reduced" },
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const busy = canvas.getByRole("button", { name: "Saving example" });
    const spinner = within(busy).getByRole("status", { name: "Saving example" });
    await expect(spinner).toBeVisible();
    await expect(spinner).toHaveStyle({ animationName: "none" });
    await expect(busy).toHaveAttribute("aria-busy", "true");
  },
  render: () => <ActionComposition />,
};
