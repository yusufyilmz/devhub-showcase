import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Button } from "@mystudio/ui/button";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { foundations, GuidePage, guideParameters, StoryLink } from "../guide";
import { repository } from "../links";

const meta = {
  parameters: guideParameters,
  title: "Storybook/Foundations",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const tokenGrid = "grid grid-cols-2 gap-md sm:grid-cols-3 lg:grid-cols-4";
const foundationSource = `${repository}/tree/main/public-packages/ui/src/styles/tokens`;

export const Overview: Story = {
  render: () => (
    <GuidePage
      description="MyStudio’s shared design tokens, grouped as they are in Figma. The live specimens render from the shared theme CSS."
      figma="1173-1040"
      title="Tokens & themes"
    >
      <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
        {foundations.map(({ id, label, description }) => (
          <li className="grid content-start gap-s rounded-lg border bg-card p-md" key={id}>
            <StoryLink id={`storybook-foundations--${id}`}>{label}</StoryLink>
            <span className="text-sm text-muted-foreground">{description}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        <a className="text-primary underline" href={foundationSource}>
          Browse token source
        </a>
        {" · "}
        <StoryLink id="ui-section-section-heading--default">Typography specimens</StoryLink>
      </p>
    </GuidePage>
  ),
};

const semanticColors = [
  "background",
  "foreground",
  "card",
  "primary",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "border",
  "input",
  "ring",
];
const primitiveColors = ["clr-sand-300", "clr-sand-800", "clr-slate-400", "clr-slate-900"];

function ColorSwatches({ tokens }: { tokens: string[] }) {
  return (
    <ul className={tokenGrid}>
      {tokens.map((token) => (
        <li className="min-w-0 rounded-lg border bg-card p-sm" key={token}>
          <div
            aria-hidden="true"
            className="h-14 rounded-md border"
            style={{ backgroundColor: `var(--${token})` }}
          />
          <code className="mt-s block text-xs wrap-anywhere">--{token}</code>
        </li>
      ))}
    </ul>
  );
}

export const Colors: Story = {
  render: () => (
    <GuidePage
      description="Use semantic roles for UI. Change brand or mode in the toolbar to inspect their resolved colors. Primitive ramps supply the palette."
      figma={foundations[0].node}
      title="Colors"
    >
      <section className="grid gap-md">
        <h2 className="text-xl font-semibold">Semantic roles</h2>
        <ColorSwatches tokens={semanticColors} />
      </section>
      <section className="grid gap-md">
        <h2 className="text-xl font-semibold">Primitive samples</h2>
        <ColorSwatches tokens={primitiveColors} />
      </section>
    </GuidePage>
  ),
};

export const Geometry: Story = {
  render: () => (
    <GuidePage
      description="Density changes the semantic spacing scale. Radius and border preferences shape the same components across themes."
      figma={foundations[1].node}
      title="Geometry"
    >
      <section className="grid gap-md">
        <h2 className="text-xl font-semibold">Spacing scale</h2>
        <dl className="grid gap-sm">
          {["xs", "s", "sm", "md", "lg", "xl", "2xl", "3xl"].map((size) => (
            <div className="grid grid-cols-[8rem_1fr] items-center gap-sm" key={size}>
              <dt>
                <code className="text-sm">--spacing-{size}</code>
              </dt>
              <dd>
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `var(--spacing-${size})` }}
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="grid gap-md">
        <h2 className="text-xl font-semibold">Radius and borders</h2>
        <ul className={tokenGrid}>
          {["rounded-sm", "rounded-md", "rounded-lg", "rounded-full"].map((radius) => (
            <li className="grid gap-sm" key={radius}>
              <div aria-hidden="true" className={`h-14 border bg-secondary ${radius}`} />
              <code className="text-xs">{radius}</code>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          Tailwind radius utilities use the active radius scale. Use the viewport menu to review
          layouts at 390, 768, and 1440 pixels.
        </p>
        <dl className={tokenGrid}>
          {(["none", "thin", "base", "thick"] as const).map((border) => (
            <div className="grid gap-s rounded-lg border p-sm" key={border}>
              <dt className="text-sm capitalize">{border}</dt>
              <dd>
                <ThemeScopeProvider appearance={{ border }}>
                  <div
                    className="rounded-md border-solid border-primary bg-secondary p-md"
                    style={{ borderWidth: "var(--border-width)" }}
                  />
                </ThemeScopeProvider>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </GuidePage>
  ),
};

export const VisualEffects: Story = {
  render: () => (
    <GuidePage
      description="Elevation separates surfaces. Blur, opacity, and gradients are appearance preferences scoped to the current preview."
      figma={foundations[2].node}
      title="Visual effects"
    >
      <ul className={tokenGrid}>
        {["shadow-none", "shadow-sm", "shadow-md", "shadow-lg"].map((elevation) => (
          <li className={`min-w-0 rounded-lg border bg-card p-md ${elevation}`} key={elevation}>
            <code className="text-xs">{elevation}</code>
          </li>
        ))}
      </ul>
      <div className="grid gap-md sm:grid-cols-2">
        <ThemeScopeProvider
          appearance={{ gradient: "subtle" }}
          className="grid gap-sm rounded-lg border p-md"
        >
          <div
            aria-hidden="true"
            className="h-14 rounded-md"
            style={{ background: "var(--gradient)" }}
          />
          <code className="text-xs">Subtle gradient</code>
        </ThemeScopeProvider>
        <ThemeScopeProvider
          appearance={{ gradient: "vivid" }}
          className="grid gap-sm rounded-lg border p-md"
        >
          <div
            aria-hidden="true"
            className="h-14 rounded-md"
            style={{ background: "var(--gradient)" }}
          />
          <code className="text-xs">Vivid gradient</code>
        </ThemeScopeProvider>
      </div>
      <div className="grid gap-md sm:grid-cols-2">
        <ThemeScopeProvider
          appearance={{ blur: "medium" }}
          className="grid gap-sm rounded-lg border p-md"
        >
          <div aria-hidden="true" className="grid h-14 grid-cols-2 overflow-hidden rounded-md">
            <div className="bg-primary" />
            <div className="bg-secondary" />
            <div className="col-span-2 -mt-7 bg-background/30 backdrop-blur-(--blur-level)" />
          </div>
          <code className="text-xs">--blur-level · medium</code>
        </ThemeScopeProvider>
        <ThemeScopeProvider
          appearance={{ opacity: "medium" }}
          className="grid gap-sm rounded-lg border p-md"
        >
          <div aria-hidden="true" className="grid h-14 grid-cols-2 overflow-hidden rounded-md">
            <div className="bg-primary" />
            <div className="bg-primary" style={{ opacity: "var(--opacity-level)" }} />
          </div>
          <code className="text-xs">--opacity-level · medium</code>
        </ThemeScopeProvider>
      </div>
    </GuidePage>
  ),
};

function MotionSample() {
  const [replay, setReplay] = useState(0);
  return (
    <div className="grid w-fit gap-md">
      <Button onClick={() => setReplay((previous) => previous + 1)}>Replay entrance</Button>
      <p className="motion-reveal rounded-md border bg-card p-md" key={replay}>
        A new section is ready.
      </p>
    </div>
  );
}

export const Motion: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Replay entrance" }));
    // The entrance starts at zero opacity, so wait for it.
    await waitFor(() => expect(canvas.getByText("A new section is ready.")).toBeVisible());
  },
  render: () => (
    <GuidePage
      description="Use timing and easing tokens for state changes. Replay the entrance with the Motion toolbar set to System and Reduced."
      figma={foundations[3].node}
      title="Motion & animation"
    >
      <dl className="grid gap-md rounded-lg border bg-card p-md sm:grid-cols-3">
        {["fast", "medium", "slow"].map((speed) => (
          <div className="grid gap-s p-s" key={speed}>
            <dt className="font-semibold capitalize">{speed}</dt>
            <dd>
              <code className="text-xs">--transition-{speed}</code>
            </dd>
          </div>
        ))}
      </dl>
      <MotionSample />
      <StoryLink id="ui-motion--default">Browse interactive motion presets</StoryLink>
    </GuidePage>
  ),
};

export const Themes: Story = {
  render: () => (
    <GuidePage
      description="The toolbar changes the document theme. These specimens apply their own brand and mode so you can compare two previews at once."
      figma={foundations[4].node}
      title="Themes"
    >
      <div className="grid gap-md sm:grid-cols-2">
        <ThemeScopeProvider
          appearance={{ spacing: "compact" }}
          brand="sand"
          className="grid gap-md rounded-lg border p-md"
          mode="light"
        >
          <h2 className="text-lg font-semibold">Sand · light · compact</h2>
          <ColorSwatches tokens={["primary", "secondary", "background", "foreground"]} />
        </ThemeScopeProvider>
        <ThemeScopeProvider
          appearance={{ spacing: "spacious" }}
          brand="aqua"
          className="grid gap-md rounded-lg border p-md"
          mode="dark"
        >
          <h2 className="text-lg font-semibold">Aqua · dark · spacious</h2>
          <ColorSwatches tokens={["primary", "secondary", "background", "foreground"]} />
        </ThemeScopeProvider>
      </div>
      <StoryLink id="storybook-themes--playground">Open the theme playground</StoryLink>
    </GuidePage>
  ),
};
