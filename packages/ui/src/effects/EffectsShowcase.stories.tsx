import "./effects-showcase.css";

import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  effectGroups,
  type EffectIntensity as Intensity,
  effectIntensities as intensities,
} from "@shared/config/theme";

import { Background } from "../layout/background";
import type { BackgroundEffect } from "../layout/background/styles";
import { ThemeScope } from "../theme/theme-scope";

/** Global theme recipes from packages/theme/src/tokens/effect-recipes.css. */
const materials = [
  "glass",
  "frosted",
  "translucent",
  "metallic",
  "iridescent",
  "floating",
] as const;
type MaterialName = (typeof materials)[number] | "none";
type BorderEffectName = "none" | "gradient" | "beam" | "reflective" | "shine";

const card = "relative isolate grid gap-xs rounded-xl border bg-card p-lg text-card-foreground";
const label = "text-sm font-semibold";
const note = "text-xs text-muted-foreground";
const control =
  "w-fit rounded-md border bg-card px-sm py-s text-sm text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const grid = "fx-grid";

function useResolvedVariables(names: readonly string[], key: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-read on changes to the demo controls.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const refresh = () => {
      const style = getComputedStyle(node);
      setValues(
        Object.fromEntries(names.map((name) => [name, style.getPropertyValue(`--${name}`).trim()])),
      );
    };
    refresh();
    const media = [matchMedia("(prefers-reduced-motion: reduce)"), matchMedia("(pointer: coarse)")];
    for (const query of media) query.addEventListener("change", refresh);
    return () => {
      for (const query of media) query.removeEventListener("change", refresh);
    };
  }, [key, names]);
  return { ref, values };
}

const allNames = effectGroups.flatMap(([, names]) => names);

function VariableTable({ scope }: { scope: string }) {
  const { ref, values } = useResolvedVariables(allNames, scope);
  return (
    <div className="grid gap-md" ref={ref}>
      <div className="fx-grid fx-groups">
        {effectGroups.map(([group, names]) => (
          <div className={card} key={group}>
            <p className={label}>{group}</p>
            <dl className="fx-vars text-xs">
              {names.map((name) => (
                <div className="grid gap-xs font-mono" key={name}>
                  <dt>
                    <span>--{name}</span>
                    <span className="block text-muted-foreground">data-{name}</span>
                  </dt>
                  <dd className="font-semibold">{values[name] || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({
  children,
  description,
  id,
  title,
}: {
  children: ReactNode;
  description: string;
  id: string;
  title: string;
}) {
  return (
    <section aria-labelledby={id} className="grid gap-md">
      <header className="grid gap-xs border-b pb-s">
        <h2 className="text-lg font-semibold" id={id}>
          {title}
        </h2>
        <p className="max-w-prose text-sm text-muted-foreground">{description}</p>
      </header>
      {children}
    </section>
  );
}

function Specimen({
  children,
  elevation,
  name,
  detail,
  style,
}: {
  children?: ReactNode;
  elevation?: "ambient" | "directional" | "inset" | "glow";
  name: string;
  detail: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`${card} min-h-28 content-end`} data-elevation={elevation} style={style}>
      {children}
      <p className={label}>{name}</p>
      <p className={note}>{detail}</p>
    </div>
  );
}

function Elevation() {
  return (
    <div className={grid}>
      <Specimen detail="Soft, wide and low." elevation="ambient" name="Ambient" />
      <Specimen detail="Light from the top left." elevation="directional" name="Directional" />
      <Specimen detail="Pressed into the surface." elevation="inset" name="Inset" />
      <Specimen detail="Tinted with the glow colour." elevation="glow" name="Tinted glow" />
    </div>
  );
}

function Materials() {
  return (
    <Background className="p-xl" effect="aurora" radius="xl">
      <div className={grid}>
        {materials.map((material) => (
          <div
            className="relative isolate grid min-h-28 content-end gap-xs rounded-xl p-lg"
            data-material={material}
            key={material}
          >
            <p className={`${label} capitalize`}>{material}</p>
            <p className={note}>Content stays on its own layer.</p>
          </div>
        ))}
      </div>
    </Background>
  );
}

const borders: { effect: BorderEffectName; detail: string }[] = [
  { detail: "Two-colour ring.", effect: "gradient" },
  { detail: "One light travels the edge.", effect: "beam" },
  { detail: "Mirror-like edge.", effect: "reflective" },
  { detail: "Sweeps once, then on hover.", effect: "shine" },
];

function GradientsAndBorders() {
  return (
    <div className={grid}>
      <Specimen detail="Angle, start, end and opacity." name="Gradient fill">
        <div aria-hidden="true" className="h-16 rounded-lg" data-fill="gradient" />
      </Specimen>
      {borders.map(({ detail, effect }) => (
        <div
          className={`${card} min-h-28 content-end overflow-hidden`}
          data-border-effect={effect}
          key={effect}
        >
          <p className={`${label} capitalize`}>{effect} border</p>
          <p className={note}>{detail}</p>
        </div>
      ))}
    </div>
  );
}

const atmospheres: {
  name: string;
  effect: BackgroundEffect;
  pattern?: "grid" | "noise";
  grid?: "regular";
}[] = [
  { effect: "aurora", grid: "regular", name: "Editorial atmosphere" },
  { effect: "spotlight", grid: "regular", name: "Soft grid + spotlight" },
  { effect: "mesh", name: "Grain + mesh", pattern: "noise" },
];

function Backgrounds() {
  return (
    <div className={grid}>
      {atmospheres.map(({ name, ...layers }) => (
        <Background className="grid min-h-36 content-end p-lg" key={name} radius="xl" {...layers}>
          <p className={label}>{name}</p>
        </Background>
      ))}
    </div>
  );
}

const masks = [
  ["Fade right", "fade-right"],
  ["Fade bottom", "fade-bottom"],
  ["Feathered", "feathered"],
  ["Clip inset", "clip"],
  ["Diagonal", "diagonal"],
  ["Radial reveal", "radial-reveal"],
] as const;

function Masks() {
  return (
    <div className={grid}>
      {masks.map(([name, mask]) => (
        <div className="grid gap-xs" key={name}>
          <div
            aria-hidden="true"
            className="h-24 rounded-lg"
            data-fill="gradient"
            data-mask={mask}
          />
          <p className={label}>{name}</p>
        </div>
      ))}
    </div>
  );
}

const timings = [
  { duration: 400, easing: "var(--effect-motion-easing)", name: "Quick" },
  { duration: 650, easing: "var(--effect-motion-easing)", name: "Gentle" },
  { duration: 850, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", name: "Bouncy" },
] as const;

function MotionFoundations() {
  const [played, setPlayed] = useState(false);
  return (
    <div className="grid gap-md">
      <button className={control} onClick={() => setPlayed(!played)} type="button">
        {played ? "Play back" : "Play"}
      </button>
      <div className={grid} data-played={played}>
        {timings.map(({ duration, easing, name }) => (
          <div className={card} key={name}>
            <div className="fx-track h-6 rounded-full bg-muted p-1">
              <div
                aria-hidden="true"
                className="fx-track-dot size-4 rounded-full bg-primary"
                style={{
                  transitionDuration: `calc(${duration}ms * var(--effect-duration-multiplier))`,
                  transitionTimingFunction: easing,
                }}
              />
            </div>
            <p className={label}>{name} transition</p>
            <p className={note}>{duration}ms · CSS easing</p>
          </div>
        ))}
        <Specimen
          detail="Reduced motion sets the duration multiplier to 0, so moves jump."
          name="Reduced-motion fallback"
        />
      </div>
    </div>
  );
}

function pointerFraction(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  return {
    "--pointer-x": ((event.clientX - box.left) / box.width) * 2 - 1,
    "--pointer-y": ((event.clientY - box.top) / box.height) * 2 - 1,
  } as CSSProperties;
}

function usePointerStyle() {
  const [style, setStyle] = useState<CSSProperties>();
  return {
    onPointerLeave: () => setStyle(undefined),
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") setStyle(pointerFraction(event));
    },
    style,
  };
}

function Interaction() {
  const magnetic = usePointerStyle();
  return (
    <div className={grid}>
      <div className={`${card} min-h-28 place-items-center`}>
        <button className={control} data-pointer="magnetic" type="button" {...magnetic}>
          Magnetic button
        </button>
        <p className={note}>Follows the pointer by the motion translate distance.</p>
      </div>
      <button className={`${card} min-h-28 content-end text-left`} data-hover="lift" type="button">
        <span className={label}>Press, lift and focus</span>
        <span className={note}>Hover lifts, press sinks, focus shows the ring.</span>
      </button>
      <div className={`${card} min-h-28 content-end`} data-border-effect="beam">
        <p className={label}>Border beam</p>
        <p className={note}>One light around the edge.</p>
      </div>
      <div className={`${card} min-h-28 content-end overflow-hidden`} data-border-effect="shine">
        <p className={label}>Shine sweep</p>
        <p className={note}>Hover to sweep again.</p>
      </div>
    </div>
  );
}

const storySteps = ["Collect", "Arrange", "Refine", "Publish", "Share"];

function Scroll() {
  const scroller = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ progress: 0, top: 0 });
  const [seen, setSeen] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const root = scroller.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setSeen((current) => {
          const next = { ...current };
          for (const entry of entries) {
            next[Number((entry.target as HTMLElement).dataset.index)] ||= entry.isIntersecting;
          }
          return next;
        });
      },
      { root, threshold: 0.4 },
    );
    for (const item of root.querySelectorAll("[data-index]")) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden rounded-xl border bg-card text-card-foreground">
      <div className="absolute inset-x-0 top-0 z-10 h-1 bg-muted">
        <div
          aria-hidden="true"
          className="h-full bg-primary"
          data-scroll-progress=""
          style={{ "--scroll-progress": scroll.progress } as CSSProperties}
        />
      </div>
      <div
        className="relative h-72 overflow-y-auto"
        onScroll={(event) => {
          const target = event.currentTarget;
          const max = target.scrollHeight - target.clientHeight;
          setScroll({ progress: max ? target.scrollTop / max : 0, top: target.scrollTop });
        }}
        ref={scroller}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the scroll panel must be reachable by keyboard.
        tabIndex={0}
      >
        <div
          aria-hidden="true"
          className="fx-parallax-layer pointer-events-none absolute inset-x-0 top-0"
          data-lighting="ambient"
          data-parallax=""
          style={{ "--scroll-top": scroll.top } as CSSProperties}
        />
        <p className="sticky top-0 z-10 border-b bg-card px-lg py-s text-sm font-semibold">
          Sticky storytelling · scroll inside this panel
        </p>
        <ol className="fx-steps relative grid gap-lg p-lg">
          {storySteps.map((step, index) => (
            <li
              className="grid gap-xs rounded-lg border bg-background p-md"
              data-index={index}
              data-reveal=""
              data-seen={seen[index] ?? index < 2}
              key={step}
              style={{ "--stagger-index": index % 2 } as CSSProperties}
            >
              <span className={label}>
                {index + 1}. {step}
              </span>
              <span className={note}>Rises by the reveal distance as it scrolls in.</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function useCountUp(target: number, run: number) {
  const [value, setValue] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: run restarts the count.
  useEffect(() => {
    const element = ref.current;
    const multiplier = element
      ? Number(getComputedStyle(element).getPropertyValue("--effect-duration-multiplier") || 1)
      : 1;
    const duration = 1200 * multiplier;
    if (!duration) {
      setValue(target);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [run, target]);
  return { ref, value };
}

const headline = "Make a space that feels like you.";
const marqueeItems = ["Portfolio", "Restaurant", "Blog", "Shop", "Studio", "Journal"];

function TextAndNumber() {
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = useCountUp(1250, run);
  return (
    <div className="grid gap-md">
      <button className={control} onClick={() => setRun(run + 1)} type="button">
        Replay text
      </button>
      <div className={grid}>
        <div className={card} key={`words-${run}`}>
          <p className="text-xl font-semibold">
            {headline.split(" ").map((word, index) => (
              <span
                data-text-effect="word-in"
                // biome-ignore lint/suspicious/noArrayIndexKey: the words are fixed.
                key={index}
                style={{ "--stagger-index": index } as CSSProperties}
              >
                {word}&nbsp;
              </span>
            ))}
          </p>
          <p className={note}>Word reveal, staggered by the motion stagger.</p>
        </div>
        <div className={card}>
          <p className="text-3xl font-semibold tabular-nums">
            <span ref={count.ref}>{count.value.toLocaleString("en-US")}</span>
          </p>
          <p className={note}>Count-up from 0 to 1,250.</p>
        </div>
        <div className={card}>
          <p className="text-2xl font-semibold" data-text-effect="gradient">
            Gradient text
          </p>
          <p className={note}>The gradient pans; reduced motion holds it still.</p>
        </div>
      </div>
      <div className={`${card} overflow-hidden`}>
        <div className="flex items-center justify-between gap-md">
          <p className={label}>Marquee</p>
          <button className={control} onClick={() => setPaused(!paused)} type="button">
            {paused ? "Play marquee" : "Pause marquee"}
          </button>
        </div>
        <div className="overflow-hidden">
          <ul
            className="flex w-max gap-xl"
            data-effect-allow-continuous="1"
            data-marquee=""
            data-paused={paused}
          >
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <li
                aria-hidden={index >= marqueeItems.length}
                className="text-sm text-muted-foreground"
                // biome-ignore lint/suspicious/noArrayIndexKey: the list repeats once.
                key={index}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function LayoutTransitions() {
  const [page, setPage] = useState<"overview" | "detail">("overview");
  const [wide, setWide] = useState(false);
  const tilt = usePointerStyle();
  return (
    <div className={grid}>
      <div className={card}>
        <button
          className={control}
          onClick={() => setPage(page === "overview" ? "detail" : "overview")}
          type="button"
        >
          Show {page === "overview" ? "detail" : "overview"}
        </button>
        <div className="fx-stack min-h-16">
          <p
            className="text-sm"
            data-transition-effect="crossfade"
            style={{ opacity: page === "overview" ? 1 : 0 }}
          >
            Overview page
          </p>
          <p
            className="text-sm"
            data-transition-effect="crossfade"
            style={{ opacity: page === "detail" ? 1 : 0 }}
          >
            Detail page
          </p>
        </div>
        <p className={label}>Page crossfade</p>
        <p className={note}>400ms, scaled by the duration multiplier.</p>
      </div>
      <div className={card}>
        <button className={control} onClick={() => setWide(!wide)} type="button">
          {wide ? "Shrink" : "Grow"}
        </button>
        <div
          aria-hidden="true"
          className="h-12"
          data-fill="gradient"
          data-transition-effect="morph"
          style={{
            borderRadius: wide ? "var(--radius-lg)" : "var(--radius-full, 9999px)",
            width: wide ? "100%" : "3rem",
          }}
        />
        <p className={label}>Shared layout and morph</p>
        <p className={note}>One element changes size and shape.</p>
      </div>
      <div className={card} data-tilt-stage="" {...tilt}>
        <div
          className="grid h-20 place-items-center rounded-lg"
          data-fill="gradient"
          data-pointer="tilt"
          style={tilt.style}
        >
          <span className="rounded-md bg-card px-sm py-xs text-xs font-semibold">Tilt me</span>
        </div>
        <p className={label}>3D perspective</p>
        <p className={note}>Perspective and tilt come from the theme.</p>
      </div>
    </div>
  );
}

const presets: {
  name: string;
  effect: BackgroundEffect;
  lighting?: "ambient" | "directional" | "edge" | "accent";
  material: MaterialName;
  border: BorderEffectName;
}[] = [
  {
    border: "gradient",
    effect: "aurora",
    lighting: "ambient",
    material: "translucent",
    name: "Editorial",
  },
  {
    border: "gradient",
    effect: "mesh",
    lighting: "directional",
    material: "glass",
    name: "Studio glass",
  },
  {
    border: "beam",
    effect: "spotlight",
    lighting: "edge",
    material: "frosted",
    name: "Premium beam",
  },
  {
    border: "none",
    effect: "orbs",
    lighting: "accent",
    material: "none",
    name: "Ambient spotlight",
  },
  { border: "reflective", effect: "mesh", material: "iridescent", name: "Iridescent accent" },
];

function Composition() {
  return (
    <div className={grid}>
      {presets.map(({ border, effect, lighting, material, name }) => (
        <Background
          className="grid min-h-40 content-end p-lg"
          effect={effect}
          key={name}
          radius="xl"
        >
          <div
            className="relative isolate grid gap-xs overflow-hidden rounded-xl p-md"
            data-border-effect={border === "none" ? undefined : border}
            data-lighting={lighting === "edge" ? lighting : undefined}
            data-material={material === "none" ? undefined : material}
          >
            {lighting && lighting !== "edge" ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
                data-lighting={lighting}
              />
            ) : null}
            <p className={label}>{name}</p>
            <p className={note}>
              {effect} · {lighting ?? "no"} light · {material} · {border}
            </p>
          </div>
        </Background>
      ))}
    </div>
  );
}

const sections = [
  [
    "elevation",
    "01 Elevation & shadows",
    "Ambient, directional, inset and tinted glow.",
    Elevation,
  ],
  [
    "materials",
    "02 Surfaces & materials",
    "Glass, frosted, translucent, metallic and iridescent.",
    Materials,
  ],
  [
    "borders",
    "03 Gradients & borders",
    "Gradient fill, gradient ring, beam, reflective and shine.",
    GradientsAndBorders,
  ],
  [
    "backgrounds",
    "04 Backgrounds & patterns",
    "Atmospheres built from Background layers.",
    Backgrounds,
  ],
  [
    "masks",
    "05 Masks & reveals",
    "Alpha masks sized, placed and feathered by the mask variables.",
    Masks,
  ],
  [
    "motion",
    "06 Motion foundations",
    "Quick, gentle and bouncy CSS transitions. Spring parameters are listed in the variables table.",
    MotionFoundations,
  ],
  [
    "interaction",
    "07 Interaction",
    "Magnetic hover, press, lift, focus, beam and shine.",
    Interaction,
  ],
  ["scroll", "08 Scroll", "Reveal on scroll, progress, parallax and sticky storytelling.", Scroll],
  [
    "text",
    "09 Text & number",
    "Word reveal, count-up, gradient text and a pausable marquee.",
    TextAndNumber,
  ],
  [
    "layout",
    "10 Layout & page transitions",
    "Crossfade, shared layout, morph and 3D perspective.",
    LayoutTransitions,
  ],
  [
    "composition",
    "11 Effect composition",
    "Lighting plus the five presets: background, light, material and border.",
    Composition,
  ],
] as const;

function EffectsShowcase({ initialIntensity = "balanced" }: { initialIntensity?: Intensity }) {
  const [intensity, setIntensity] = useState<Intensity>(initialIntensity);
  const [loops, setLoops] = useState(false);
  return (
    <main
      className="grid gap-2xl"
      data-effect-allow-continuous={loops ? "1" : undefined}
      data-effect-intensity={intensity}
    >
      <header className="grid gap-md">
        <div className="grid gap-xs">
          <h1 className="text-2xl font-semibold">Effects & Motion</h1>
          <p className="max-w-prose text-sm text-muted-foreground">
            Choose an intensity, then compare the resolved values and their data attributes. Reduced
            motion and disabled animation take priority over local settings.
          </p>
        </div>
        <fieldset className="flex flex-wrap items-center gap-s">
          <legend className="sr-only">Effect intensity</legend>
          {intensities.map((level) => (
            <label className={`${control} cursor-pointer capitalize fx-choice`} key={level}>
              <input
                checked={intensity === level}
                className="sr-only"
                name="effect-intensity"
                onChange={() => setIntensity(level)}
                type="radio"
                value={level}
              />
              {level}
            </label>
          ))}
        </fieldset>
        <button className={control} onClick={() => setLoops(!loops)} type="button">
          {loops ? "Stop" : "Play"} beams and gradient text
        </button>
      </header>
      <Section
        description="Live values for the selected intensity, read from the page."
        id="variables"
        title="Effect variables & motion preferences"
      >
        <VariableTable scope={`${intensity}-${loops}`} />
      </Section>
      {sections.map(([id, title, description, Content]) => (
        <Section description={description} id={id} key={id} title={title}>
          <Content />
        </Section>
      ))}
    </main>
  );
}

const meta = {
  component: EffectsShowcase,
  parameters: { layout: "padded" },
  title: "UI/Effects/Effects Showcase",
} satisfies Meta<typeof EffectsShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Mirrors the Figma "Effects & Motion" page. Switch the intensity to compare levels. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("heading", { level: 2 })).toHaveLength(12);
    const variables = within(canvas.getByRole("region", { name: /Effect variables/ }));
    await expect(variables.getByText("--effect-motion-stagger")).toBeVisible();

    await userEvent.click(canvas.getByRole("radio", { name: "expressive" }));
    await expect(canvas.getByRole("main")).toHaveAttribute("data-effect-intensity", "expressive");
    await expect(await variables.findByText("120ms")).toBeVisible();
  },
};

export const Dark: Story = {
  render: (args) => (
    <ThemeScope className="rounded-xl bg-background p-lg text-foreground" mode="dark">
      <EffectsShowcase {...args} />
    </ThemeScope>
  ),
};

/** Override a few values on one surface while its sibling keeps the same preset. */
export const ScopedOverrides: Story = {
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("region", { name: "Subtle" });
    const custom = canvas.getByRole("region", { name: "Custom" });
    const style = getComputedStyle(custom);
    await expect(getComputedStyle(preset).backdropFilter).toBe("blur(4px)");
    const typed = CSS.supports("opacity", "attr(data-effect-glow-opacity type(<percentage>))");
    await expect(style.backdropFilter).toBe(typed ? "blur(18px)" : "blur(4px)");
    await expect(style.boxShadow).toContain(typed ? "14px" : "8px");
    await expect(style.getPropertyValue("--effect-spring-damping").trim()).toBe(
      typed ? "19" : "28",
    );
    await expect(style.getPropertyValue("--effect-allow-parallax").trim()).toBe("0");
    await expect(getComputedStyle(preset).boxShadow).toContain("8px");
  },
  render: () => (
    <div className="grid gap-xl p-md" data-effect-intensity="subtle">
      <div className={grid}>
        <section aria-label="Subtle" className={card} data-elevation="glow" data-material="glass">
          <p className={label}>Subtle</p>
          <div className="h-20 rounded-lg" data-fill="gradient" />
        </section>
        <section
          aria-label="Custom"
          className={card}
          data-effect-allow-parallax="0"
          data-effect-glass-blur="18px"
          data-effect-glow-blur="14px"
          data-effect-glow-opacity="35%"
          data-effect-gradient-angle="90deg"
          data-effect-gradient-opacity="90%"
          data-effect-spring-damping="19"
          data-elevation="glow"
          data-material="glass"
        >
          <p className={label}>Custom</p>
          <div className="h-20 rounded-lg" data-fill="gradient" />
        </section>
      </div>
    </div>
  ),
};

export const NoEffects: Story = { args: { initialIntensity: "none" } };

/** Motion turned off in appearance settings: moves jump and loops stop. */
export const MotionOff: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Play beams and gradient text" }));
    const style = getComputedStyle(canvas.getByRole("main"));
    for (const token of [
      "allow-motion",
      "allow-pointer-effects",
      "allow-continuous",
      "duration-multiplier",
      "distance-multiplier",
    ]) {
      await expect(style.getPropertyValue(`--effect-${token}`).trim()).toBe("0");
    }
  },
  render: (args) => (
    <ThemeScope appearance={{ animation: "none", transition: "none" }}>
      <EffectsShowcase {...args} />
    </ThemeScope>
  ),
};
