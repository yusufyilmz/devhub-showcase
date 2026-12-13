import type { ComponentProps, ReactNode } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import {
  effectCompositionNames,
  surfaceBorderEffects,
  surfaceMaterials,
} from "../../effects/surface/surface";
import { figmaDesign } from "../../story-helpers/figmaDesign";
import { DemoSections, demoSectionIds, ScrollDemo } from "../../story-helpers/ScrollDemo";
import { VariantGallery } from "../../story-helpers/VariantGallery";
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

const frame = "h-72 w-full max-w-xl";
const label = "relative p-lg text-sm font-medium";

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
    radius: { control: "select", options: ["none", "sm", "md", "lg", "xl", "2xl", "full"] },
    shadow: { control: "select", options: ["none", "xs", "sm", "md", "lg"] },
    surface: { control: "select", options: [...backgroundSurfaces] },
  },
  component: Background,
  parameters: { design: figmaDesign("740:8082"), layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Background",
} satisfies Meta<typeof Background>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Surfaces: Story = {
  render: () => (
    <div className="grid w-full grid-cols-2 gap-s sm:grid-cols-3 lg:grid-cols-4">
      {backgroundSurfaces.map((surface) => (
        <Background className="h-24" key={surface} radius="sm" surface={surface}>
          <p className="p-s text-xs">{surface}</p>
        </Background>
      ))}
    </div>
  ),
};

export const Gradients: Story = {
  render: () => (
    <div className="grid w-full grid-cols-2 gap-s sm:grid-cols-3 lg:grid-cols-4">
      {backgroundGradients.map((gradient) => (
        <Background className="h-24" gradient={gradient} key={gradient} radius="sm">
          <p className="p-s text-xs">{gradient}</p>
        </Background>
      ))}
    </div>
  ),
};

export const CustomGradient: Story = {
  render: () => (
    <div className="grid w-full grid-cols-1 gap-sm sm:grid-cols-2">
      {(["linear", "radial", "layered-radial", "spotlight-preview"] as const).map((type) => (
        <Background className="h-28" customGradient={{ type }} key={type} radius="sm">
          <p className="p-s text-xs">{type}</p>
        </Background>
      ))}
    </div>
  ),
};

export const Effects: Story = {
  render: () => (
    <div className="grid w-full grid-cols-1 gap-sm sm:grid-cols-2">
      {backgroundEffects.map((effect) => (
        <Background
          className="grid h-48 place-items-center border border-border/75"
          effect={effect}
          key={effect}
          radius="md"
        >
          <p className="relative text-base font-semibold capitalize">{effect}</p>
        </Background>
      ))}
    </div>
  ),
};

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
  render: () => (
    <div className="grid w-full grid-cols-1 gap-sm sm:grid-cols-2">
      {backgroundAnimations.map((animation) => (
        <Background animation={animation} className="h-28" key={animation} radius="sm">
          <p className="p-s text-xs">{animation}</p>
        </Background>
      ))}
    </div>
  ),
};

export const FloatArtwork: Story = {
  args: { animation: "float", children: null, className: "aspect-2/1 w-full max-w-[45rem]" },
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

export const CursorSpotlight: Story = {
  args: { gradient: "primary", mask: "cursor-spotlight" },
};

export const FixedSpotlight: Story = {
  args: { gradient: "accent", mask: "fixed-spotlight" },
};

type BackgroundProps = ComponentProps<typeof Background>;

function VariantGrid<T extends string>({
  columns = "grid-cols-2 sm:grid-cols-3",
  height = "h-28",
  items,
  props,
}: {
  columns?: string;
  height?: string;
  items: readonly T[];
  props: (item: T) => BackgroundProps;
}) {
  return (
    <div className={`grid w-full gap-s ${columns}`}>
      {items.map((item) => (
        <Background className={height} key={item} radius="sm" {...props(item)}>
          <p className="relative p-s text-xs font-medium">{item}</p>
        </Background>
      ))}
    </div>
  );
}

export const Patterns: Story = {
  render: () => (
    <VariantGrid items={backgroundPatterns} props={(pattern) => ({ pattern, surface: "card" })} />
  ),
};

export const Images: Story = {
  render: () => (
    <VariantGrid
      height="h-56"
      items={backgroundImages}
      props={(image) => ({ image, surface: "card" })}
    />
  ),
};

export const Overlays: Story = {
  render: () => (
    <VariantGrid
      items={backgroundOverlays}
      props={(overlay) => ({ gradient: "cosmic", overlay, surface: "transparent" })}
    />
  ),
};

/** Blur softens whatever sits behind the Background, so each tile sits over a gradient. */
export const Blurs: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll('[data-layer="blur"]');
    await expect(Array.from(layers, (layer) => getComputedStyle(layer).backdropFilter)).toEqual(
      [8, 12, 16, 24, 40, 64].map((radius) => `blur(${radius}px)`),
    );
  },
  render: () => (
    <div className="grid w-full grid-cols-2 gap-s sm:grid-cols-3">
      {backgroundBlurs.map((blur) => (
        <div
          className="relative grid h-24 place-items-center overflow-hidden rounded-sm"
          key={blur}
        >
          <Background
            className="absolute inset-0"
            gradient="rainbow"
            pattern="stripes"
            radius="none"
          />
          <Background blur={blur} className="relative size-16" radius="sm" surface="transparent">
            <p className="relative inline-block rounded-sm bg-card/90 p-xs text-xs font-medium">
              {blur}
            </p>
          </Background>
        </div>
      ))}
    </div>
  ),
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
  render: () => (
    <div className="grid w-full gap-md">
      <VariantGrid
        columns="grid-cols-2"
        items={backgroundDots}
        props={(size) => ({ dots: size, surface: "card" })}
      />
      <VariantGrid
        columns="grid-cols-2"
        items={backgroundGrids}
        props={(size) => ({ grid: size, surface: "card" })}
      />
      <VariantGrid
        columns="grid-cols-2"
        items={backgroundLines}
        props={(size) => ({ lines: size, surface: "card" })}
      />
    </div>
  ),
};

export const RadiusAndShadow: Story = {
  render: () => (
    <div className="grid w-full grid-cols-3 gap-md p-s sm:grid-cols-4">
      {(["none", "sm", "md", "lg", "xl", "2xl", "full"] as const).map((radius) => (
        <Background className="h-20" key={radius} radius={radius} shadow="md" surface="card">
          <p className="grid h-full place-items-center text-xs">{radius}</p>
        </Background>
      ))}
      {(["none", "xs", "sm", "md", "lg"] as const).map((shadow) => (
        <Background className="h-20" key={shadow} shadow={shadow} surface="card">
          <p className="grid h-full place-items-center text-xs">shadow {shadow}</p>
        </Background>
      ))}
    </div>
  ),
};

function DemoSection({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="grid gap-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </section>
  );
}

/** Every Background variant on one page, grouped by prop. */
export const Demo: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid w-full max-w-5xl gap-xl">
      <h2 className="text-2xl font-semibold">Background demo</h2>
      <DemoSection title="Surfaces">
        <VariantGrid
          columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
          items={backgroundSurfaces}
          props={(surface) => ({ surface })}
        />
      </DemoSection>
      <DemoSection title="Gradients">
        <VariantGrid
          columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
          items={backgroundGradients}
          props={(gradient) => ({ gradient })}
        />
      </DemoSection>
      <DemoSection title="Custom gradients">
        <VariantGrid
          items={["linear", "radial", "layered-radial", "spotlight-preview"] as const}
          props={(type) => ({ customGradient: { type } })}
        />
      </DemoSection>
      <DemoSection title="Patterns">
        <VariantGrid
          items={backgroundPatterns}
          props={(pattern) => ({ pattern, surface: "card" })}
        />
      </DemoSection>
      <DemoSection title="Effects">
        <VariantGrid items={backgroundEffects} props={(effect) => ({ effect })} />
      </DemoSection>
      <DemoSection title="Images">
        <VariantGrid items={backgroundImages} props={(image) => ({ image, surface: "card" })} />
      </DemoSection>
      <DemoSection title="Overlays">
        <VariantGrid
          items={backgroundOverlays}
          props={(overlay) => ({ gradient: "cosmic", overlay, surface: "transparent" })}
        />
      </DemoSection>
      <DemoSection title="Dots, grids and lines">
        <VariantGrid
          columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          items={
            [
              "dots fine",
              "dots wide",
              "grid regular",
              "grid wide",
              "lines regular",
              "lines wide",
            ] as const
          }
          props={(item) => {
            const [kind, size] = item.split(" ") as [
              "dots" | "grid" | "lines",
              "fine" | "wide" | "regular",
            ];
            return { [kind]: size, surface: "card" } as BackgroundProps;
          }}
        />
      </DemoSection>
      <DemoSection title="Animations">
        <VariantGrid items={backgroundAnimations} props={(animation) => ({ animation })} />
      </DemoSection>
    </div>
  ),
};

const dark = { brand: "default", mode: "dark", theme: "platform" } as const;

/** The platform canvas: navy gradient with cyan accents. */
export const PlatformGradient: Story = {
  args: { className: "min-h-80 w-full p-xl", gradient: "platform", surface: "default" },
  globals: dark,
};

/** The platform gradient with the Milky Way artwork: a dot field and three orbit rings. */
export const MilkyWay: Story = {
  args: { className: "min-h-80 w-full p-xl", effect: "milky-way", gradient: "platform" },
  globals: dark,
};

export const MilkyWayLight: Story = {
  ...MilkyWay,
  globals: { brand: "default", mode: "light", theme: "platform" },
};

const heroEffects = ["waves", "mesh", "orbs", "grid", "spotlight", "grain"] as const;

function HeroEffects() {
  return (
    <div className="grid w-full gap-sm sm:grid-cols-2 xl:grid-cols-3">
      {heroEffects.map((effect) => (
        <Background
          className="grid min-h-64 place-items-center border border-border/75 p-lg"
          effect={effect}
          key={effect}
        >
          <div className="relative text-center">
            <h2 className="text-3xl font-semibold capitalize">{effect}</h2>
            <p className="mt-s text-muted-foreground">Hero effect on the page surface.</p>
          </div>
        </Background>
      ))}
    </div>
  );
}

export const HeroEffectsDark: Story = { globals: dark, render: () => <HeroEffects /> };
export const HeroEffectsLight: Story = {
  globals: { brand: "default", mode: "light", theme: "platform" },
  render: () => <HeroEffects />,
};

/** The aurora wash on each surface it can sit on. */
export const AuroraSurfaces: Story = {
  render: () => (
    <div className="grid w-full gap-sm md:grid-cols-2">
      {(["transparent", "default", "card", "muted"] as const).map((surface) => (
        <Background
          className="grid min-h-48 place-items-center border border-border/75 p-lg"
          effect="aurora"
          key={surface}
          surface={surface}
        >
          <p className="relative font-medium">{surface}</p>
        </Background>
      ))}
    </div>
  ),
};

/** Dots, grid and lines accept measurements, a colour role and an opacity as well as presets. */
export const LayerOptions: Story = {
  render: () => (
    <div className="grid w-full gap-sm sm:grid-cols-2">
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        dots={{ radius: 1.5, size: 18 }}
        surface="card"
      >
        <p className="relative font-medium">Dots · size 18, radius 1.5</p>
      </Background>
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        grid={{ height: 24, width: 36 }}
        surface="card"
      >
        <p className="relative font-medium">Grid · 36 × 24</p>
      </Background>
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        lines={{ angle: 35, size: 14 }}
        surface="card"
      >
        <p className="relative font-medium">Lines · 35°, every 14</p>
      </Background>
      <Background
        className="flex min-h-40 items-end border border-border p-md"
        dots={{ color: "primary", opacity: 0.6, size: 14 }}
        surface="card"
      >
        <p className="relative font-medium">Dots · primary, 60% opacity</p>
      </Background>
    </div>
  ),
};

/** Layers stacked on one surface, with a mask that follows the pointer. */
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

/** Effect, image, pattern and overlay together. */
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

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Surfaces",
          <VariantGrid
            items={backgroundSurfaces}
            key="Surfaces"
            props={(surface) => ({ surface })}
          />,
        ],
        [
          "Gradients",
          <VariantGrid
            items={backgroundGradients}
            key="Gradients"
            props={(gradient) => ({ gradient })}
          />,
        ],
        [
          "Custom gradients",
          <VariantGrid
            items={backgroundCustomGradientTypes}
            key="Custom gradients"
            props={(type) => ({ customGradient: { type } })}
          />,
        ],
        [
          "Patterns",
          <VariantGrid
            items={backgroundPatterns}
            key="Patterns"
            props={(pattern) => ({ pattern, surface: "card" })}
          />,
        ],
        [
          "Effects",
          <VariantGrid
            height="h-40"
            items={backgroundEffects}
            key="Effects"
            props={(effect) => ({ effect })}
          />,
        ],
        [
          "Images",
          <VariantGrid
            height="h-40"
            items={backgroundImages}
            key="Images"
            props={(image) => ({ image, surface: "card" })}
          />,
        ],
        [
          "Overlays",
          <VariantGrid
            items={backgroundOverlays}
            key="Overlays"
            props={(overlay) => ({ gradient: "cosmic", overlay })}
          />,
        ],
        [
          "Backdrop blur",
          <div className="grid grid-cols-2 gap-s sm:grid-cols-3" key="Backdrop blur">
            {backgroundBlurs.map((blur) => (
              <Background
                className="grid h-28 place-items-center"
                gradient="rainbow"
                key={blur}
                pattern="stripes"
              >
                <Background blur={blur} className="grid size-16 place-items-center" surface="card">
                  {blur}
                </Background>
              </Background>
            ))}
          </div>,
        ],
        [
          "Dots",
          <VariantGrid
            items={backgroundDots}
            key="Dots"
            props={(dots) => ({ dots, surface: "card" })}
          />,
        ],
        [
          "Grid",
          <VariantGrid
            items={backgroundGrids}
            key="Grid"
            props={(grid) => ({ grid, surface: "card" })}
          />,
        ],
        [
          "Lines",
          <VariantGrid
            items={backgroundLines}
            key="Lines"
            props={(lines) => ({ lines, surface: "card" })}
          />,
        ],
        [
          "Spotlight masks",
          <VariantGrid
            items={backgroundMasks}
            key="Spotlight masks"
            props={(mask) => ({ gradient: "primary", mask })}
          />,
        ],
        [
          "Animations",
          <VariantGrid
            items={backgroundAnimations}
            key="Animations"
            props={(animation) => ({ animation, surface: "card" })}
          />,
        ],
        [
          "Corner radius",
          <VariantGrid
            items={["none", "sm", "md", "lg", "xl", "2xl", "full"] as const}
            key="Corner radius"
            props={(radius) => ({ radius, surface: "card" })}
          />,
        ],
        [
          "Shadow",
          <VariantGrid
            items={["none", "xs", "sm", "md", "lg"] as const}
            key="Shadow"
            props={(shadow) => ({ shadow, surface: "card" })}
          />,
        ],
      ]}
      wide
    />
  ),
};

/** A material is the surface itself, so there is no extra fill layer. */
export const Materials: Story = {
  render: () => (
    <Background className="p-lg" effect="aurora" radius="xl">
      <div className="grid gap-md sm:grid-cols-3">
        {surfaceMaterials.map((material) => (
          <Background
            className="grid min-h-28 content-end p-lg"
            key={material}
            material={material}
            radius="xl"
          >
            {material}
          </Background>
        ))}
      </div>
    </Background>
  ),
};

export const BorderEffects: Story = {
  render: () => (
    <div className="grid gap-md sm:grid-cols-3">
      {surfaceBorderEffects.map((borderEffect) => (
        <Background
          borderEffect={borderEffect}
          className="grid min-h-28 content-end p-lg"
          key={borderEffect}
          radius="xl"
          surface="card"
        >
          {borderEffect}
        </Background>
      ))}
    </div>
  ),
};

export const Compositions: Story = {
  parameters: { design: figmaDesign("3936:111859") },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("[data-background-effect]")).toHaveLength(5);
  },
  render: () => (
    <VariantGallery
      variants={effectCompositionNames.map((composition) => [
        composition,
        <Background
          className="grid min-h-40 content-end p-lg"
          composition={composition}
          key={composition}
          radius="xl"
        >
          Project overview
        </Background>,
      ])}
    />
  ),
};

/** Every scroll effect as a prop: progress, parallax, reveal, next section and back to top. */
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
