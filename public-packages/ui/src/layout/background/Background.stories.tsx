import type { ReactNode } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkles } from "lucide-react";
import { expect, waitFor } from "storybook/test";

import { figmaDesign } from "../../__mocks__/figma-design";
import { DemoSections, demoSectionIds, ScrollDemo } from "../../__mocks__/ScrollDemo";
import {
  effectCompositionNames,
  surfaceBorderEffects,
  surfaceLightings,
  surfaceMaterials,
} from "../../effects/surface/surface";
import { Background } from "./Background";
import {
  backgroundAnimations,
  backgroundBlurs,
  backgroundCustomGradientTypes,
  backgroundDots,
  backgroundEffects,
  backgroundGradients,
  backgroundGrids,
  backgroundImages,
  backgroundLines,
  backgroundMasks,
  backgroundOverlays,
  backgroundPatterns,
  backgroundSurfaces,
} from "./styles";
import type { BackgroundProps } from "./types";

const frame = "h-72 w-full max-w-xl";
const label = "relative p-lg text-sm font-medium";
const radii = ["none", "sm", "md", "lg", "xl", "2xl", "full"] as const;
const shadows = ["none", "xs", "sm", "md", "lg"] as const;

const meta = {
  args: { children: <p className={label}>Foreground content</p>, className: frame },
  argTypes: {
    animation: { control: "select", options: [undefined, ...backgroundAnimations] },
    blur: { control: "select", options: [undefined, ...backgroundBlurs] },
    dots: { control: "select", options: [undefined, "fine", "wide"] },
    effect: { control: "select", options: [undefined, ...backgroundEffects] },
    grid: { control: "select", options: [undefined, "regular", "wide"] },
    image: { control: "select", options: [undefined, ...backgroundImages] },
    lines: { control: "select", options: [undefined, "regular", "wide"] },
    mask: { control: "select", options: [undefined, "fixed-spotlight", "cursor-spotlight"] },
    overlay: { control: "select", options: [undefined, ...backgroundOverlays] },
    pattern: { control: "select", options: [undefined, ...backgroundPatterns] },
    radius: { control: "select", options: [...radii] },
    shadow: { control: "select", options: [...shadows] },
    surface: { control: "select", options: [...backgroundSurfaces] },
  },
  component: Background,
  parameters: { design: figmaDesign("740:8082"), layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Background",
} satisfies Meta<typeof Background>;

export default meta;
type Story = StoryObj<typeof meta>;

type Sample = {
  label: string;
  props: BackgroundProps;
  detail?: string;
};

function samples<T extends string>(
  values: readonly T[],
  props: (value: T) => BackgroundProps,
): Sample[] {
  return values.map((value) => ({ label: value, props: props(value) }));
}

function BackgroundGallery({ samples }: { samples: readonly Sample[] }) {
  return (
    <div className="grid w-full gap-sm sm:grid-cols-2 xl:grid-cols-3">
      {samples.map(({ detail, label, props }) => (
        <Background
          className="grid min-h-64 min-w-0 place-items-center border border-border/75 p-lg"
          key={label}
          {...props}
        >
          <div className="relative min-w-0 text-center">
            <p className="text-2xl font-semibold capitalize wrap-break-word">{label}</p>
            {detail && <p className="mt-s text-sm">{detail}</p>}
            {props.children}
          </div>
        </Background>
      ))}
    </div>
  );
}

function GallerySection({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section aria-label={title} className="grid min-w-0 gap-sm">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

const dark = { brand: "default", mode: "dark", theme: "platform" } as const;
const light = { ...dark, mode: "light" } as const;
const heroEffects = ["waves", "mesh", "orbs", "grid", "spotlight", "grain"] as const;
const heroGallery = <BackgroundGallery samples={samples(heroEffects, (effect) => ({ effect }))} />;

const galleries = {
  animations: (
    <BackgroundGallery
      samples={samples(backgroundAnimations, (animation) => ({ animation, surface: "card" }))}
    />
  ),
  aurora: (
    <BackgroundGallery
      samples={samples(["transparent", "default", "card", "muted"], (surface) => ({
        effect: "aurora",
        surface,
      }))}
    />
  ),
  blurs: (
    <BackgroundGallery
      samples={samples(backgroundBlurs, (blur) => ({
        children: (
          <Background
            aria-hidden
            blur={blur}
            className="mx-auto mt-sm size-24 border border-border/75"
            radius="md"
            surface="transparent"
          />
        ),
        gradient: "rainbow",
        pattern: "stripes",
      }))}
    />
  ),
  borders: (
    <BackgroundGallery
      samples={samples(surfaceBorderEffects, (borderEffect) => ({
        borderEffect,
        radius: "xl",
        surface: "card",
      }))}
    />
  ),
  compositions: (
    <BackgroundGallery
      samples={samples(effectCompositionNames, (composition) => ({ composition, radius: "xl" }))}
    />
  ),
  customGradients: (
    <BackgroundGallery
      samples={samples(backgroundCustomGradientTypes, (type) => ({ customGradient: { type } }))}
    />
  ),
  dots: (
    <BackgroundGallery samples={samples(backgroundDots, (dots) => ({ dots, surface: "card" }))} />
  ),
  effects: <BackgroundGallery samples={samples(backgroundEffects, (effect) => ({ effect }))} />,
  gradients: (
    <BackgroundGallery samples={samples(backgroundGradients, (gradient) => ({ gradient }))} />
  ),
  grid: (
    <BackgroundGallery samples={samples(backgroundGrids, (grid) => ({ grid, surface: "card" }))} />
  ),
  images: (
    <BackgroundGallery
      samples={samples(backgroundImages, (image) => ({ image, surface: "card" }))}
    />
  ),
  layerOptions: (
    <BackgroundGallery
      samples={[
        {
          detail: "Size 18, radius 1.5",
          label: "Dots",
          props: { dots: { radius: 1.5, size: 18 }, surface: "card" },
        },
        {
          detail: "36 × 24 cells",
          label: "Grid",
          props: { grid: { height: 24, width: 36 }, surface: "card" },
        },
        {
          detail: "35° angle, 14 px spacing",
          label: "Lines",
          props: { lines: { angle: 35, size: 14 }, surface: "card" },
        },
        {
          detail: "Primary color, 60% opacity",
          label: "Colored dots",
          props: { dots: { color: "primary", opacity: 0.6, size: 14 }, surface: "card" },
        },
      ]}
    />
  ),
  lighting: (
    <BackgroundGallery
      samples={samples(surfaceLightings, (lighting) => ({ lighting, surface: "card" }))}
    />
  ),
  lines: (
    <BackgroundGallery
      samples={samples(backgroundLines, (lines) => ({ lines, surface: "card" }))}
    />
  ),
  masks: (
    <BackgroundGallery
      samples={backgroundMasks.map((mask) => ({
        detail:
          mask === "cursor-spotlight"
            ? "Move your pointer to reveal the grid."
            : "The grid stays centered.",
        label: mask,
        props: { gradient: "primary", mask },
      }))}
    />
  ),
  materials: (
    <Background className="p-lg" effect="aurora">
      <BackgroundGallery
        samples={samples(surfaceMaterials, (material) => ({ material, radius: "xl" }))}
      />
    </Background>
  ),
  overlays: (
    <BackgroundGallery
      samples={samples(backgroundOverlays, (overlay) => ({
        gradient: "cosmic",
        overlay,
        surface: "transparent",
      }))}
    />
  ),
  patterns: (
    <BackgroundGallery
      samples={samples(backgroundPatterns, (pattern) => ({ pattern, surface: "card" }))}
    />
  ),
  radii: (
    <BackgroundGallery
      samples={samples(radii, (radius) => ({ radius, shadow: "md", surface: "card" }))}
    />
  ),
  shadows: (
    <BackgroundGallery samples={samples(shadows, (shadow) => ({ shadow, surface: "card" }))} />
  ),
  surfaces: <BackgroundGallery samples={samples(backgroundSurfaces, (surface) => ({ surface }))} />,
};

const layerGroups = [
  ["Dots", galleries.dots],
  ["Grid", galleries.grid],
  ["Lines", galleries.lines],
] as const;

const shapeGroups = [
  ["Corner radius", galleries.radii],
  ["Shadow", galleries.shadows],
] as const;

const overviewGroups = [
  ["Effects", galleries.effects],
  ["Gradients", galleries.gradients],
  ["Custom gradients", galleries.customGradients],
  ["Surfaces", galleries.surfaces],
  ["Patterns", galleries.patterns],
  ["Images", galleries.images],
  ["Overlays", galleries.overlays],
  ...layerGroups,
  ["Animations", galleries.animations],
] as const;

const allGroups = [
  ...overviewGroups,
  ["Aurora surfaces", galleries.aurora],
  ["Spotlight masks", galleries.masks],
  ["Custom layer options", galleries.layerOptions],
  ["Backdrop blur", galleries.blurs],
  ...shapeGroups,
  ["Materials", galleries.materials],
  ["Lighting", galleries.lighting],
  ["Border effects", galleries.borders],
  ["Compositions", galleries.compositions],
] as const;

function BackgroundOverview({ groups }: { groups: readonly (readonly [string, ReactNode])[] }) {
  return (
    <div className="grid w-full gap-xl">
      {groups.map(([title, gallery]) => (
        <GallerySection key={title} title={title}>
          {gallery}
        </GallerySection>
      ))}
    </div>
  );
}

export const Default: Story = {};

export const AllVariants: Story = { render: () => <BackgroundOverview groups={allGroups} /> };

export const Demo: Story = { render: () => <BackgroundOverview groups={overviewGroups} /> };

export const HeroEffectsDark: Story = { globals: dark, render: () => heroGallery };
export const HeroEffectsLight: Story = { globals: light, render: () => heroGallery };

export const Effects: Story = { render: () => galleries.effects };

export const AuroraSurfaces: Story = { render: () => galleries.aurora };

export const MilkyWay: Story = {
  args: { className: "min-h-80 w-full p-xl", effect: "milky-way", gradient: "platform" },
  globals: dark,
};

export const MilkyWayLight: Story = {
  ...MilkyWay,
  globals: light,
};

export const HomeOrbit: Story = {
  args: {
    className: "aspect-2/1 w-full max-w-[45rem] max-md:aspect-[375/680]",
    effect: "home-orbit",
  },
  globals: dark,
  play: async ({ canvasElement }) => {
    const effect = canvasElement.querySelector('[data-background-effect="home-orbit"]');
    if (!effect) throw new Error("Missing home orbit");
    await expect(getComputedStyle(effect, "::before").backgroundImage).toContain("radial-gradient");
    await expect(effect.querySelectorAll(".hero-orbit-ring")).toHaveLength(3);
  },
};

export const HomeOrbitLight: Story = { ...HomeOrbit, globals: light };

export const Orbit: Story = {
  args: { className: "aspect-square w-full max-w-[31.25rem]", effect: "orbit" },
  play: async ({ canvasElement }) => {
    const orbit = canvasElement.querySelector('[data-background-effect="orbit"]');
    if (!orbit) throw new Error("Missing orbit");
    await expect(orbit.querySelectorAll(".border")).toHaveLength(3);
    await expect(orbit.querySelectorAll(".size-3")).toHaveLength(3);
    const rings = orbit.firstElementChild?.getBoundingClientRect();
    await expect(rings?.width).toBeGreaterThan(0);
    await expect(rings?.width).toEqual(rings?.height);
  },
};

export const OrbitBeam: Story = {
  args: { className: "relative min-h-[32rem] w-full max-w-5xl", effect: "orbit-beam" },
};

export const OrbitBeamWithIcon: Story = {
  ...OrbitBeam,
  args: { ...OrbitBeam.args, orbitIcon: <Sparkles /> },
};

export const Fold: Story = { args: { effect: "fold" } };
export const Halo: Story = { args: { ...Orbit.args, effect: "halo" } };

export const Gradients: Story = { render: () => galleries.gradients };

export const CustomGradient: Story = { render: () => galleries.customGradients };

export const SizedGradient: Story = {
  args: {
    customGradient: {
      from: "accent",
      height: 65,
      opacity: 0.6,
      type: "radial",
      width: 80,
      x: 40,
      y: 25,
    },
    dots: "fine",
  },
};

export const PlatformGradient: Story = {
  args: { className: "min-h-80 w-full p-xl", gradient: "platform", surface: "default" },
  globals: dark,
};

export const Surfaces: Story = { render: () => galleries.surfaces };

export const Patterns: Story = { render: () => galleries.patterns };

export const Images: Story = { render: () => galleries.images };

export const Overlays: Story = { render: () => galleries.overlays };

export const Blurs: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll('[data-layer="blur"]');
    await expect(Array.from(layers, (layer) => getComputedStyle(layer).backdropFilter)).toEqual(
      [8, 12, 16, 24, 40, 64].map((radius) => `blur(${radius}px)`),
    );
  },
  render: () => galleries.blurs,
};

export const DotsGridsAndLines: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll(
      '[data-layer="grid"], [data-layer="dots"], [data-layer="lines"]',
    );
    await expect(Array.from(layers, (layer) => getComputedStyle(layer).opacity)).toEqual([
      "0.2",
      "0.13",
      "0.14",
      "0.07",
      "0.14",
      "0.049",
    ]);
    const sizes = Array.from(layers, (layer) => getComputedStyle(layer).backgroundSize);
    await expect(sizes[2]).toContain("36px 24px");
    await expect(sizes[3]).toContain("72px 72px");
  },
  render: () => <BackgroundOverview groups={layerGroups} />,
};

export const LayerOptions: Story = { render: () => galleries.layerOptions };

export const Layers: Story = {
  args: {
    blur: "md",
    dots: "fine",
    gradient: "primary",
    overlay: "subtle",
    pattern: "noise",
    surface: "transparent",
  },
};

export const SpotlightMasks: Story = { render: () => galleries.masks };

export const CursorSpotlight: Story = {
  args: { gradient: "primary", mask: "cursor-spotlight" },
};

export const FixedSpotlight: Story = {
  args: { gradient: "accent", mask: "fixed-spotlight" },
};

export const LayeredSpotlight: Story = {
  render: () => (
    <Background
      className="grid min-h-80 w-full place-items-center border border-border p-lg text-center"
      dots={{ opacity: 0.65, radius: 1.5, size: 24 }}
      grid={{ height: 72, opacity: 0.5, width: 72 }}
      lines={{ angle: 35, opacity: 0.35, size: 18 }}
      mask={{ cursor: true, radius: 80, x: 50, y: 30 }}
      surface="card"
    >
      <div className="relative">
        <h2 className="text-2xl font-semibold">Layered spotlight</h2>
        <p className="text-sm text-muted-foreground">Move your pointer to reveal the pattern.</p>
      </div>
    </Background>
  ),
};

export const Animated: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll('[data-layer="animation"]');
    await expect(layers).toHaveLength(backgroundAnimations.length);
    const spin = canvasElement.querySelector<HTMLElement>(
      '[data-background-animation="spin"] > [data-layer="animation"]',
    );
    if (!spin?.parentElement) throw new Error("Missing spin artwork");
    await expect(spin.offsetHeight).toBe(spin.offsetWidth);
    const expectedWidth = (spin.parentElement.clientWidth * 840) / 720;
    await expect(Math.abs(spin.offsetWidth - expectedWidth)).toBeLessThan(2);
    for (const layer of layers) {
      const style = getComputedStyle(layer);
      const paused = style.getPropertyValue("--motion-decor").trim() === "0";
      await expect(style.animationDuration).toBe(paused ? "0s" : "3s");
      await expect(style.backgroundImage).toContain("radial-gradient");
    }
  },
  render: () => galleries.animations,
};

export const FloatArtwork: Story = {
  args: { animation: "float", children: null, className: "aspect-2/1 w-full max-w-[45rem]" },
};

export const TransitionsOff: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll("[data-background-effect]");
    await expect(layers).toHaveLength(4);
    for (const layer of layers) {
      const style = getComputedStyle(layer, "::before");
      await expect(style.animationDuration).toBe("0s");
      await expect(style.backgroundImage).toContain("radial-gradient");
    }
  },
  render: () => (
    <div data-animation="full" data-transition="none">
      <BackgroundGallery
        samples={samples(["aurora", "mesh", "orbs", "spotlight"], (effect) => ({ effect }))}
      />
    </div>
  ),
};

export const MotionOff: Story = {
  play: async ({ canvasElement }) => {
    const layer = canvasElement.querySelector('[data-layer="animation"]');
    if (!layer) throw new Error("Missing artwork");
    await expect(getComputedStyle(layer).animationDuration).toBe("0s");
    for (const artwork of canvasElement.querySelectorAll(
      "[data-background-image], [data-background-effect]",
    )) {
      await expect(getComputedStyle(artwork, "::before").animationDuration).toBe("0s");
    }
    const mask = canvasElement.querySelector<HTMLElement>('[data-layer="mask"]');
    const root = mask?.parentElement;
    if (!mask || !root) throw new Error("Missing cursor spotlight");
    const { left, top } = root.getBoundingClientRect();
    root.dispatchEvent(
      new PointerEvent("pointermove", { clientX: left, clientY: top, pointerType: "mouse" }),
    );
    await expect(mask.style.getPropertyValue("--background-mask-x")).toBe("50%");
  },
  render: () => (
    <div className="w-full" data-animation="none">
      <Background
        animation="float"
        className={frame}
        effect="aurora"
        image="topo"
        mask="cursor-spotlight"
      />
    </div>
  ),
};

export const RadiusAndShadow: Story = {
  render: () => <BackgroundOverview groups={shapeGroups} />,
};

export const Materials: Story = { render: () => galleries.materials };

export const Lighting: Story = { render: () => galleries.lighting };

export const BorderEffects: Story = { render: () => galleries.borders };

export const Compositions: Story = {
  parameters: { design: figmaDesign("3936:111859") },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("[data-background-effect]")).toHaveLength(5);
  },
  render: () => galleries.compositions,
};

export const ComposedDecoration: Story = {
  render: () => (
    <Background
      className="grid min-h-64 w-full place-items-center border border-border p-lg"
      effect="aurora"
      image="topo"
      overlay="medium"
      pattern="dots"
      surface="card"
    >
      <h2 className="relative text-2xl font-semibold">Layered background</h2>
    </Background>
  ),
};

export const ScrollEffects: Story = {
  parameters: { layout: "padded" },
  play: async ({ canvas, canvasElement }) => {
    const box = canvas.getByTestId("scroll-demo");
    box.scrollTop = box.scrollHeight;
    const card = canvas.getByText("Revealed on scroll").closest<HTMLElement>("[data-reveal]");
    await waitFor(() => expect(card).not.toHaveAttribute("data-seen"));
    await waitFor(() =>
      expect(
        canvasElement
          .querySelector<HTMLElement>("[data-scroll-progress]")
          ?.style.getPropertyValue("--scroll-progress"),
      ).toBe("1"),
    );
    // One floating control, which is back to top by the end.
    await expect(await canvas.findByRole("button", { name: "Scroll to top" })).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Scroll to next section" })).toBeNull();
  },
  render: () => (
    <ScrollDemo>
      <Background
        effect="aurora"
        parallax
        radius="none"
        scrollButton={demoSectionIds}
        scrollProgress
        scrollToTop
      >
        <DemoSections />
        <div className="p-lg">
          <Background className="border border-border p-lg" effect="mesh" reveal>
            <p className="font-semibold">Revealed on scroll</p>
          </Background>
        </div>
      </Background>
    </ScrollDemo>
  ),
};
