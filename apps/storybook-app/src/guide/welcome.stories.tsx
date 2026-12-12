import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { figmaNode, repository, StoryLink } from "./guide";

const meta = {
  parameters: {
    chromatic: { disableSnapshot: true },
    controls: { disable: true },
    layout: "fullscreen",
  },
  title: "Storybook/Guide/Welcome",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Welcome: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "MyDevStudio design system" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Explore foundations" })).toHaveAttribute(
      "href",
      "./?path=/story/storybook-guide-foundations--overview",
    );
  },
  render: () => (
    <main className="mx-auto grid max-w-5xl min-w-0 gap-2xl py-lg">
      <header className="grid gap-lg rounded-xl border bg-card p-lg sm:p-xl lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div className="grid min-w-0 gap-md">
          <h1 className="max-w-xl text-display font-semibold tracking-tight [overflow-wrap:anywhere]">
            MyDevStudio design system
          </h1>
          <p className="max-w-prose text-lg text-muted-foreground">
            The tokens, components, and page patterns behind MyDevStudio and PageForge.
          </p>
          <div className="flex flex-wrap gap-md text-sm">
            <StoryLink id="storybook-guide-foundations--overview">Explore foundations</StoryLink>
            <a className="underline underline-offset-4" href={figmaNode("1174-1041")}>
              Open Figma library
            </a>
          </div>
        </div>
        <div aria-hidden="true" className="grid gap-md rounded-lg border bg-background p-lg">
          <div className="font-semibold tracking-tight text-display-sm">Aa</div>
          <div className="grid grid-cols-4 gap-s">
            <span className="h-10 rounded-md bg-primary" />
            <span className="h-10 rounded-md bg-accent" />
            <span className="h-10 rounded-md bg-secondary" />
            <span className="h-10 rounded-md border bg-muted" />
          </div>
          <div className="h-2 w-3/4 rounded-full bg-muted" />
          <div className="h-2 w-1/2 rounded-full bg-muted" />
        </div>
      </header>
      <section aria-label="Explore the design system" className="grid gap-md sm:grid-cols-3">
        <article className="grid content-start gap-sm rounded-lg border p-md">
          <h2 className="text-lg font-semibold">Foundations</h2>
          <p className="text-sm text-muted-foreground">
            Inspect live color, geometry, effects, motion, and theme tokens.
          </p>
          <StoryLink id="storybook-guide-foundations--colors">Browse color tokens</StoryLink>
        </article>
        <article className="grid content-start gap-sm rounded-lg border p-md">
          <h2 className="text-lg font-semibold">Components</h2>
          <p className="text-sm text-muted-foreground">
            See the current UI v2 heading variants across three content widths.
          </p>
          <StoryLink id="ui-sections-section-heading--responsive-compositions">
            Compare responsive headings
          </StoryLink>
        </article>
        <article className="grid content-start gap-sm rounded-lg border p-md">
          <h2 className="text-lg font-semibold">Visual QA</h2>
          <p className="text-sm text-muted-foreground">
            Review v1 and v2 together, then check controls with a keyboard.
          </p>
          <StoryLink id="storybook-guide-migration-qa--mixed-composition">
            Open the QA fixture
          </StoryLink>
        </article>
      </section>
      <p className="text-sm text-muted-foreground">
        Use the toolbar to change brand, mode, density, radius, viewport, or motion. See the{" "}
        <a
          className="text-primary underline underline-offset-4"
          href={`${repository}/blob/main/DESIGN.md`}
        >
          design contract
        </a>{" "}
        for implementation guidance.
      </p>
    </main>
  ),
};
