import type React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { SectionFrame } from "../../sections/section/section-frame";
import { Typography } from "../../typography";
import { SectionHeading } from "../../typography/section-heading/SectionHeading";
import { FlexCol } from "../flex";
import {
  Background,
  CardBackground,
  GlowBackground,
  GradientBackground,
  PatternBackground,
  PrimaryBackground,
} from "./Background";

/**
 * Demo component showcasing the Background component with theme integration
 */
const BackgroundDemo: React.FC = () => {
  return (
    <FlexCol gap="xl" padding="lg" width="full">
      <Typography variant="h1">Background Component Demo</Typography>

      {/* Basic Background Variants */}
      <FlexCol gap="lg">
        <Typography variant="h2">Basic Background Variants</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Background className="p-4 rounded-lg" variant="default">
            <Typography variant="h6">Default</Typography>
            <Typography variant="body2">Default background variant</Typography>
          </Background>

          <Background className="p-4 rounded-lg" variant="primary">
            <Typography variant="h6">Primary</Typography>
            <Typography variant="body2">Primary background variant</Typography>
          </Background>

          <Background className="p-4 rounded-lg" variant="secondary">
            <Typography variant="h6">Secondary</Typography>
            <Typography variant="body2">Secondary background variant</Typography>
          </Background>

          <Background className="p-4 rounded-lg" variant="accent">
            <Typography variant="h6">Accent</Typography>
            <Typography variant="body2">Accent background variant</Typography>
          </Background>

          <Background className="p-4 rounded-lg" variant="card">
            <Typography variant="h6">Card</Typography>
            <Typography variant="body2">Card background variant</Typography>
          </Background>

          <Background className="p-4 rounded-lg" variant="muted">
            <Typography variant="h6">Muted</Typography>
            <Typography variant="body2">Muted background variant</Typography>
          </Background>
        </div>
      </FlexCol>

      {/* Pattern Backgrounds */}
      <FlexCol gap="lg">
        <Typography variant="h2">Pattern Backgrounds</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Background className="p-6 rounded-lg" pattern="dots" variant="card">
            <Typography variant="h6">Dots Pattern</Typography>
            <Typography variant="body2">Background with dots pattern</Typography>
          </Background>

          <Background className="p-6 rounded-lg" pattern="grid" variant="card">
            <Typography variant="h6">Grid Pattern</Typography>
            <Typography variant="body2">Background with grid pattern</Typography>
          </Background>

          <Background className="p-6 rounded-lg" pattern="diagonal" variant="card">
            <Typography variant="h6">Diagonal Pattern</Typography>
            <Typography variant="body2">Background with diagonal pattern</Typography>
          </Background>

          <Background className="p-6 rounded-lg" pattern="stripes" variant="card">
            <Typography variant="h6">Stripes Pattern</Typography>
            <Typography variant="body2">Background with stripes pattern</Typography>
          </Background>
        </div>
      </FlexCol>

      {/* Gradient Backgrounds */}
      <FlexCol gap="lg">
        <Typography variant="h2">Gradient Backgrounds</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Background className="p-6 rounded-lg" gradient="rainbow">
            <Typography className="text-white" variant="h6">
              Rainbow Gradient
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Beautiful rainbow gradient
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" gradient="sunset">
            <Typography className="text-white" variant="h6">
              Sunset Gradient
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Warm sunset colors
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" gradient="ocean">
            <Typography className="text-white" variant="h6">
              Ocean Gradient
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Cool ocean blues
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" gradient="forest">
            <Typography className="text-white" variant="h6">
              Forest Gradient
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Natural forest greens
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" gradient="fire">
            <Typography className="text-white" variant="h6">
              Fire Gradient
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Hot fire colors
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" gradient="cosmic">
            <Typography className="text-white" variant="h6">
              Cosmic Gradient
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Mysterious cosmic colors
            </Typography>
          </Background>
        </div>
      </FlexCol>

      {/* Overlay Effects */}
      <FlexCol gap="lg">
        <Typography variant="h2">Overlay Effects</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Background className="p-6 rounded-lg" overlay="subtle" variant="default">
            <Typography className="text-white" variant="h6">
              Subtle Overlay
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Subtle overlay effect
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" overlay="medium" variant="default">
            <Typography className="text-white" variant="h6">
              Medium Overlay
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Medium overlay effect
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" overlay="strong" variant="default">
            <Typography className="text-white" variant="h6">
              Strong Overlay
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Strong overlay effect
            </Typography>
          </Background>

          <Background className="p-6 rounded-lg" overlay="gradient" variant="default">
            <Typography className="text-white" variant="h6">
              Gradient Overlay
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Gradient overlay effect
            </Typography>
          </Background>
        </div>
      </FlexCol>

      {/* Animations */}
      <FlexCol gap="lg">
        <Typography variant="h2">Animated Backgrounds</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Background animation="pulse" className="p-6 rounded-lg" variant="default">
            <Typography className="text-white" variant="h6">
              Pulsing
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Pulsing animation
            </Typography>
          </Background>

          <Background animation="bounce" className="p-6 rounded-lg" variant="accent">
            <Typography className="text-white" variant="h6">
              Bouncing
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Bouncing animation
            </Typography>
          </Background>

          <Background animation="ping" className="p-6 rounded-lg" variant="success">
            <Typography className="text-white" variant="h6">
              Pinging
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Pinging animation
            </Typography>
          </Background>

          <Background animation="glow" className="p-6 rounded-lg" variant="warning">
            <Typography className="text-white" variant="h6">
              Glowing
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Glowing animation
            </Typography>
          </Background>
        </div>
      </FlexCol>

      {/* Blur Effects */}
      <FlexCol gap="lg">
        <Typography variant="h2">Blur Effects</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Background
            blur="sm"
            className="p-6 rounded-lg border border-white/20"
            variant="transparent"
          >
            <Typography variant="h6">Small Blur</Typography>
            <Typography variant="body2">Small backdrop blur effect</Typography>
          </Background>

          <Background
            blur="md"
            className="p-6 rounded-lg border border-white/20"
            variant="transparent"
          >
            <Typography variant="h6">Medium Blur</Typography>
            <Typography variant="body2">Medium backdrop blur effect</Typography>
          </Background>

          <Background
            blur="lg"
            className="p-6 rounded-lg border border-white/20"
            variant="transparent"
          >
            <Typography variant="h6">Large Blur</Typography>
            <Typography variant="body2">Large backdrop blur effect</Typography>
          </Background>

          <Background
            blur="xl"
            className="p-6 rounded-lg border border-white/20"
            variant="transparent"
          >
            <Typography variant="h6">Extra Large Blur</Typography>
            <Typography variant="body2">Extra large backdrop blur effect</Typography>
          </Background>
        </div>
      </FlexCol>

      {/* Convenience Components */}
      <FlexCol gap="lg">
        <Typography variant="h2">Convenience Components</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PrimaryBackground className="p-6 rounded-lg">
            <Typography className="text-white" variant="h6">
              Primary Background
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Pre-configured primary background
            </Typography>
          </PrimaryBackground>

          <CardBackground className="p-6 rounded-lg">
            <Typography variant="h6">Card Background</Typography>
            <Typography variant="body2">Pre-configured card background</Typography>
          </CardBackground>

          <GradientBackground className="p-6 rounded-lg">
            <Typography className="text-white" variant="h6">
              Gradient Background
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Pre-configured gradient background
            </Typography>
          </GradientBackground>

          <PatternBackground className="p-6 rounded-lg">
            <Typography variant="h6">Pattern Background</Typography>
            <Typography variant="body2">Pre-configured pattern background</Typography>
          </PatternBackground>
        </div>
      </FlexCol>

      {/* Real-world Examples */}
      <FlexCol gap="lg">
        <Typography variant="h2">Real-world Examples</Typography>

        {/* Hero Section */}
        <Background
          animation="pulse"
          className="p-12 rounded-lg text-center"
          gradient="sunset"
          overlay="gradient"
          variant="default"
        >
          <Typography className="text-white mb-4" variant="h1">
            Welcome to Our Platform
          </Typography>
          <Typography className="text-white/90 mb-6" variant="body1">
            Discover amazing features and start your journey with us
          </Typography>
          <Button size="lg" variant="secondary">
            Get Started
          </Button>
        </Background>

        {/* Glass Card */}
        <Background
          blur="xl"
          className="p-8 border border-white/20"
          overlay="subtle"
          radius="lg"
          shadow="lg"
          variant="transparent"
        >
          <Typography className="text-white mb-4" variant="h3">
            Glass Morphism Card
          </Typography>
          <Typography className="text-white/90" variant="body1">
            This is a glass morphism effect with backdrop blur and subtle overlay. Perfect for
            modern UI designs.
          </Typography>
        </Background>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Background className="p-6" pattern="dots" radius="lg" shadow="md" variant="card">
            <Typography className="mb-2" variant="h6">
              Feature 1
            </Typography>
            <Typography variant="body2">
              Description of the first feature with dot pattern background.
            </Typography>
          </Background>

          <Background
            className="p-6"
            gradient="ocean"
            overlay="medium"
            radius="lg"
            shadow="md"
            variant="card"
          >
            <Typography className="text-white mb-2" variant="h6">
              Feature 2
            </Typography>
            <Typography className="text-white/90" variant="body2">
              Description of the second feature with ocean gradient.
            </Typography>
          </Background>

          <Background animation="float" className="p-6" radius="lg" shadow="md" variant="card">
            <Typography className="mb-2" variant="h6">
              Feature 3
            </Typography>
            <Typography variant="body2">
              Description of the third feature with floating animation.
            </Typography>
          </Background>
        </div>
      </FlexCol>
    </FlexCol>
  );
};

const meta = {
  component: BackgroundDemo,
  parameters: { layout: "fullscreen" },
  title: "UI Old/Layout/Background",
} satisfies Meta<typeof BackgroundDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {};

export const NarrowCanvas: StoryObj<typeof meta> = {
  ...Demo,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320, width: "100%" }}>
        <Story />
      </div>
    ),
  ],
};

export const WideCanvas: StoryObj<typeof meta> = {
  ...Demo,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 960, width: "100%" }}>
        <Story />
      </div>
    ),
  ],
};

export const Aurora: Story = {
  render: () => (
    <Background
      className="grid min-h-64 place-items-center border border-border/75 p-lg"
      effect="aurora"
    >
      <div className="text-center">
        <h2 className="font-semibold text-3xl">Your work, in focus</h2>
        <p className="mt-2 text-muted-foreground">A soft accent wash with a dotted texture.</p>
      </div>
    </Background>
  ),
};

/** GlowBackground on each surface it supports. Check Dark and Copper with the toolbar. */
export const GlowVariants: Story = {
  render: () => (
    <div className="grid gap-md p-lg md:grid-cols-2">
      {(["transparent", "default", "card", "muted"] as const).map((variant) => (
        <GlowBackground
          className="grid min-h-48 place-items-center border border-border/75 p-lg"
          key={variant}
          variant={variant}
        >
          <p className="font-medium">{variant}</p>
        </GlowBackground>
      ))}
    </div>
  ),
};

/** SectionFrame opt-in: `backgroundEffect="glow"`. The default stays `none`. */
export const SectionFrameGlow: Story = {
  render: () => (
    <div className="grid gap-xl p-lg">
      {(["plain", "card"] as const).map((surface) => (
        <SectionFrame
          backgroundEffect="glow"
          heading={
            <SectionHeading
              description="An opt-in aurora behind one section."
              id={`glow-${surface}`}
              level={2}
              title={`Glow on ${surface}`}
            />
          }
          id={`frame-${surface}`}
          key={surface}
          surface={surface}
        >
          <p className="text-muted-foreground">Content stays above the decorative layer.</p>
        </SectionFrame>
      ))}
    </div>
  ),
};

export const SurfaceDetails: Story = {
  render: () => (
    <div className="grid max-w-lg gap-md p-lg">
      <Background
        animation="wiggle"
        className="border border-border/75 p-md"
        pattern="dots"
        shadow="sm"
        variant="card"
      >
        Patterned surface
      </Background>
      <Background className="p-md" gradient="secondary" variant="secondary">
        Secondary gradient
      </Background>
    </div>
  ),
};

const heroEffectCopy = {
  grain: "Fine texture with a soft wash of light.",
  grid: "Fine lines that fade toward the center.",
  mesh: "Overlapping pools of light from opposite corners.",
  orbs: "Two soft points of light.",
  spotlight: "A single light source above the content.",
  waves: "Three contours and a muted wash along the bottom edge.",
} as const;

function HeroEffectStory({ effect }: { effect: keyof typeof heroEffectCopy }) {
  return (
    <Background
      className="grid min-h-64 place-items-center border border-border/75 p-lg"
      effect={effect}
    >
      <div className="text-center">
        <h2 className="font-semibold text-3xl capitalize">{effect}</h2>
        <p className="mt-2 text-muted-foreground">{heroEffectCopy[effect]}</p>
      </div>
    </Background>
  );
}

export const PlatformGradient: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="background"]')).toHaveClass(
      "bg-[image:var(--platform-background-gradient)]",
    );
    await expect(canvasElement.querySelector("[data-background-effect]")).toBeNull();
  },
  render: () => (
    <Background className="min-h-80 p-xl" gradient="platform">
      <Typography variant="h2">Platform gradient</Typography>
    </Background>
  ),
};

export const MilkyWay: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvasElement }) => {
    const artwork = canvasElement.querySelector('[data-background-effect="milky-way"]');
    await expect(artwork).toHaveAttribute("aria-hidden", "true");
    await expect(artwork?.querySelectorAll("ellipse")).toHaveLength(3);
  },
  render: () => (
    <Background className="min-h-80 p-xl" effect="milky-way" gradient="platform">
      <Typography variant="h2">Milky Way</Typography>
    </Background>
  ),
};

export const MilkyWayNarrow: Story = {
  ...MilkyWay,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[320px]">
        <Story />
      </div>
    ),
  ],
};

export const MilkyWayLight: Story = {
  ...MilkyWay,
  globals: { brand: "default", mode: "light", theme: "platform" },
};

export const HeroMesh: Story = { render: () => <HeroEffectStory effect="mesh" /> };
export const HeroOrbs: Story = { render: () => <HeroEffectStory effect="orbs" /> };
export const HeroGrid: Story = { render: () => <HeroEffectStory effect="grid" /> };
export const HeroSpotlight: Story = { render: () => <HeroEffectStory effect="spotlight" /> };
export const HeroWaves: Story = { render: () => <HeroEffectStory effect="waves" /> };
export const HeroGrain: Story = { render: () => <HeroEffectStory effect="grain" /> };

const heroEffects = ["waves", "mesh", "orbs", "grid", "spotlight", "grain"] as const;

export const HeroEffects: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvasElement }) => {
    await expect(
      Array.from(canvasElement.querySelectorAll("[data-background-effect]"), (element) =>
        element.getAttribute("data-background-effect"),
      ),
    ).toEqual(heroEffects);
  },
  render: () => (
    <div className="grid gap-md sm:grid-cols-2 xl:grid-cols-3">
      {heroEffects.map((effect) => (
        <HeroEffectStory effect={effect} key={effect} />
      ))}
    </div>
  ),
};

export const HeroEffectsLight: Story = {
  ...HeroEffects,
  globals: { brand: "default", mode: "light", theme: "platform" },
};

const imageBackgroundCopy = {
  blobs: "One organic shape that breathes in and out.",
  circuit: "Orthogonal traces with nodes, light travelling diagonally.",
  constellation: "A fixed star field whose stars twinkle.",
  rings: "Concentric rings breathing outward from the centre.",
  topo: "Contour lines drifting sideways.",
  triangles: "Nested triangle outlines turning slowly.",
} as const;

function ImageBackgroundStory({ image }: { image: keyof typeof imageBackgroundCopy }) {
  return (
    <Background
      className="grid min-h-64 place-items-center border border-border/75 p-lg"
      image={image}
    >
      <div className="text-center">
        <h2 className="font-semibold text-3xl capitalize">{image}</h2>
        <p className="mt-2 text-muted-foreground">{imageBackgroundCopy[image]}</p>
      </div>
    </Background>
  );
}

export const ImageTopo: Story = { render: () => <ImageBackgroundStory image="topo" /> };
export const ImageConstellation: Story = {
  render: () => <ImageBackgroundStory image="constellation" />,
};
export const ImageTriangles: Story = { render: () => <ImageBackgroundStory image="triangles" /> };
export const ImageCircuit: Story = { render: () => <ImageBackgroundStory image="circuit" /> };
export const ImageRings: Story = { render: () => <ImageBackgroundStory image="rings" /> };
export const ImageBlobs: Story = { render: () => <ImageBackgroundStory image="blobs" /> };

export const LayerGallery: Story = {
  render: () => (
    <div className="grid gap-md p-lg sm:grid-cols-2">
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        gradient={{ x: 25, y: 0 }}
        variant="card"
      >
        <Typography variant="h6">Gradient</Typography>
      </Background>
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        dots={{ radius: 1.5, size: 18 }}
        variant="card"
      >
        <Typography variant="h6">Dots</Typography>
      </Background>
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        grid={{ height: 24, width: 36 }}
        variant="card"
      >
        <Typography variant="h6">Grid</Typography>
      </Background>
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        lines={{ angle: 35, size: 14 }}
        variant="card"
      >
        <Typography variant="h6">Lines</Typography>
      </Background>
    </div>
  ),
};

export const LayeredSpotlight: Story = {
  render: () => (
    <div className="p-lg">
      <Background
        className="grid min-h-80 place-items-center border border-border p-lg text-center"
        dots={{ opacity: 0.65, radius: 1.5, size: 24 }}
        gradient={{ height: 95, width: 75, x: 50, y: 20 }}
        grid={{ height: 72, opacity: 0.5, width: 72 }}
        lines={{ angle: 35, opacity: 0.35, size: 18 }}
        mask={{ cursor: true, radius: 80, x: 50, y: 30 }}
        variant="card"
      >
        <FlexCol align="center" gap="sm">
          <Typography variant="h2">Layered spotlight</Typography>
          <Typography className="text-muted-foreground" variant="body2">
            Move your pointer to reveal the pattern.
          </Typography>
        </FlexCol>
      </Background>
    </div>
  ),
};

export const ComposedDecoration: Story = {
  play: async ({ canvas, canvasElement }) => {
    const effect = canvasElement.querySelector('[data-background-effect="aurora"]');
    const image = canvasElement.querySelector('[data-background-image="topo"]');
    const pattern = canvasElement.querySelector('[data-background-pattern="dots"]');
    const overlay = canvasElement.querySelector('[data-background-overlay="medium"]');

    for (const layer of [effect, image, pattern, overlay]) {
      await expect(layer).toHaveAttribute("aria-hidden", "true");
    }
    await expect(canvas.getByRole("heading", { name: "Layered background" })).toBeVisible();
  },
  render: () => (
    <Background
      className="grid min-h-64 place-items-center border border-border p-lg"
      effect="aurora"
      image="topo"
      overlay="medium"
      pattern="dots"
      variant="card"
    >
      <Typography variant="h2">Layered background</Typography>
    </Background>
  ),
};
