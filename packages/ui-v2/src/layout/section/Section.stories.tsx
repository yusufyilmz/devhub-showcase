import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { LayoutSurfacePatterns, ResponsiveLayoutReview } from "./LayoutReview.examples";
import { Section } from "./Section";

const meta = {
  args: {
    children: (
      <p className="m-0 text-base text-foreground">
        Fictional case studies in research, identity and publishing.
      </p>
    ),
    layout: "contained",
  },
  component: Section,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Section",
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-lg bg-muted">
      {(["contained", "compact", "reading", "bleed"] as const).map((layout) => (
        <Section className="bg-background" key={layout} layout={layout}>
          <p className="m-0 text-sm text-muted-foreground">Layout: {layout}</p>
        </Section>
      ))}
    </div>
  ),
};

export const WithHeaderAndFooter: Story = {
  args: {
    "aria-labelledby": "selected-work-heading",
    footer: (
      <footer className="flex flex-wrap items-center justify-between gap-lg border-t border-border pt-lg">
        <p className="m-0 text-sm text-muted-foreground">Have something in mind?</p>
        <Button variant="outline">Get in touch</Button>
      </footer>
    ),
    header: (
      <div className="flex flex-col gap-s">
        <h2 className="m-0 text-section font-semibold" id="selected-work-heading">
          Selected work
        </h2>
        <p className="m-0 text-muted-foreground">Projects that made things clearer.</p>
      </div>
    ),
  },
};

export const ResponsiveReview: Story = {
  parameters: { chromatic: { viewports: [390, 1440] } },
  play: async ({ canvas, userEvent }) => {
    const preview = within(canvas.getByRole("region", { name: "Wide website preview" }));
    const phone = preview.getByRole("button", { name: "Phone" });
    await expect(phone).toHaveAttribute("aria-pressed", "true");
    const desktop = preview.getByRole("button", { name: "Desktop" });
    await userEvent.click(desktop);
    await expect(desktop).toHaveAttribute("aria-pressed", "true");
    const appearance = within(preview.getByRole("group", { name: "Website appearance" }));
    const dark = appearance.getByRole("button", { name: "Dark" });
    await userEvent.click(dark);
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(desktop).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(appearance.getByRole("button", { name: "Light" }));
    await userEvent.click(phone);
  },
  render: () => <ResponsiveLayoutReview />,
};

export const SurfacePatterns: Story = {
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Copper · Light settings" });
    viewport.focus();
    await expect(viewport).toHaveFocus();
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await userEvent.click(
      canvas.getByRole("button", { name: "Return Copper · Light settings to top" }),
    );
    await expect(viewport.scrollTop).toBe(0);
    for (const [direction, key] of [
      ["horizontally", "{ArrowRight}"],
      ["vertically", "{ArrowDown}"],
    ] as const) {
      const handle = canvas.getByRole("separator", { name: `Resize Copper · Light ${direction}` });
      handle.focus();
      await expect(handle).toHaveFocus();
      const before = handle.getAttribute("aria-valuenow");
      await userEvent.keyboard(key);
      await expect(handle).not.toHaveAttribute("aria-valuenow", before);
    }
  },
  render: () => <LayoutSurfacePatterns />,
};
