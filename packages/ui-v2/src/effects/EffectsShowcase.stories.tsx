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

import { Background } from "../layout/background";
import type { BackgroundEffect } from "../layout/background/styles";
import { ThemeScope } from "../theme/theme-scope";
import { EffectBorder } from "./effect-border";
import type { EffectBorderName } from "./effect-border/styles";
import { EffectMaterial } from "./effect-material";
import { type EffectMaterialName, effectMaterials } from "./effect-material/styles";

const intensities = ["none", "subtle", "balanced", "expressive"] as const;
type Intensity = (typeof intensities)[number];

const card = "relative isolate grid gap-xs rounded-xl border bg-card p-lg text-card-foreground";
const label = "text-sm font-semibold";
const note = "text-xs text-muted-foreground";
const control =
  "w-fit rounded-md border bg-card px-sm py-s text-sm text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const grid = "fx-grid";

/** The Figma "Proposals / Effect intensity" and "Motion accessibility" variables, by group. */
const variableGroups = [
  ["Glow", ["glow-color", "glow-opacity", "glow-blur", "glow-spread"]],
  [
    "Ambient shadow",
    ["ambient-shadow-opacity", "ambient-shadow-blur", "ambient-shadow-y", "ambient-shadow-spread"],
  ],
  [
    "Materials",
    [
      "glass-opacity",
      "frosted-opacity",
      "translucent-opacity",
      "glass-blur",
      "frosted-blur",
      "glass-border-opacity",
    ],
  ],
  ["Gradient", ["gradient-angle", "gradient-opacity"]],
  ["Border", ["border-width", "beam-width", "beam-intensity", "shine-opacity"]],
  ["Pattern", ["pattern-size", "pattern-gap", "pattern-opacity"]],
  ["Mask", ["mask-size", "mask-position", "mask-feather"]],
  [
    "Motion",
    [
      "motion-duration",
      "motion-easing",
      "motion-delay",
      "motion-stagger",
      "motion-translate",
      "motion-scale",
      "motion-rotate",
      "motion-tilt",
      "motion-perspective",
    ],
  ],
  ["Scroll", ["parallax-speed", "reveal-distance"]],
  ["Spring", ["spring-stiffness", "spring-damping", "spring-mass"]],
  [
    "Motion accessibility",
    [
      "allow-motion",
      "allow-parallax",
      "allow-pointer-effects",
      "allow-continuous",
      "duration-multiplier",
      "distance-multiplier",
    ],
  ],
] as const;

function useResolvedVariables(names: readonly string[], key: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-read when the intensity changes.
  useEffect(() => {
    if (!ref.current) return;
    const style = getComputedStyle(ref.current);
    setValues(
      Object.fromEntries(
        names.map((name) => [name, style.getPropertyValue(`--effect-${name}`).trim()]),
      ),
    );
  }, [key, names]);
  return { ref, values };
}

const allNames = variableGroups.flatMap(([, names]) => names);

function VariableTable({ intensity }: { intensity: string }) {
  const { ref, values } = useResolvedVariables(allNames, intensity);
  return (
    <div className="grid gap-md" ref={ref}>
      <div className={grid}>
        {variableGroups.map(([group, names]) => (
          <div className={card} key={group}>
            <p className={label}>{group}</p>
            <dl className="fx-vars text-xs">
              {names.map((name) => (
                <div className="contents" key={name}>
                  <dt className="font-mono text-muted-foreground">--effect-{name}</dt>
                  <dd className="text-right font-mono">{values[name] || "—"}</dd>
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
  className,
  name,
  detail,
  style,
}: {
  children?: ReactNode;
  className?: string;
  name: string;
  detail: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`${card} min-h-28 content-end ${className ?? ""}`} style={style}>
      {children}
      <p className={label}>{name}</p>
      <p className={note}>{detail}</p>
    </div>
  );
}

function Elevation() {
  return (
    <div className={grid}>
      <Specimen className="fx-ambient" detail="Soft, wide and low." name="Ambient" />
      <Specimen className="fx-directional" detail="Light from the top left." name="Directional" />
      <Specimen className="fx-inset" detail="Pressed into the surface." name="Inset" />
      <Specimen className="fx-glow" detail="Tinted with the glow colour." name="Tinted glow" />
    </div>
  );
}

function Materials() {
  return (
    <Background className="p-xl" effect="aurora" radius="xl">
      <div className={grid}>
        {effectMaterials
          .filter((material) => material !== "none")
          .map((material) => (
            <div
              className="relative isolate grid min-h-28 content-end gap-xs rounded-xl p-lg"
              key={material}
            >
              <EffectMaterial material={material} />
              <p className={`${label} capitalize`}>{material}</p>
              <p className={note}>Content stays on its own layer.</p>
            </div>
          ))}
      </div>
    </Background>
  );
}

const borders: { effect: EffectBorderName; detail: string }[] = [
  { detail: "Two-colour ring.", effect: "gradient" },
  { detail: "One light travels the edge.", effect: "beam" },
  { detail: "Mirror-like edge.", effect: "reflective" },
  { detail: "Sweeps once, then on hover.", effect: "shine" },
];

function GradientsAndBorders() {
  return (
    <div className={grid}>
      <Specimen detail="Angle, start, end and opacity." name="Gradient fill">
        <div aria-hidden="true" className="fx-gradient h-16 rounded-lg" />
      </Specimen>
      {borders.map(({ detail, effect }) => (
        <div className={`${card} min-h-28 content-end`} key={effect}>
          <p className={`${label} capitalize`}>{effect} border</p>
          <p className={note}>{detail}</p>
          <EffectBorder effect={effect} />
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
  ["Fade right", "fx-mask-fade-right"],
  ["Fade bottom", "fx-mask-fade-bottom"],
  ["Feathered", "fx-mask-feathered"],
  ["Clip inset", "fx-mask-clip"],
  ["Diagonal", "fx-mask-diagonal"],
  ["Radial reveal", "fx-mask-radial-reveal"],
] as const;

function Masks() {
  return (
    <div className={grid}>
      {masks.map(([name, className]) => (
        <div className="grid gap-xs" key={name}>
          <div aria-hidden="true" className={`fx-gradient h-24 rounded-lg ${className}`} />
          <p className={label}>{name}</p>
        </div>
      ))}
    </div>
  );
}

const springs = [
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
        {springs.map(({ duration, easing, name }) => (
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
            <p className={label}>{name} spring</p>
            <p className={note}>{duration}ms · stiffness, damping and mass from the theme.</p>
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
    "--fx-x": ((event.clientX - box.left) / box.width) * 2 - 1,
    "--fx-y": ((event.clientY - box.top) / box.height) * 2 - 1,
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
        <button className={`${control} fx-magnetic`} type="button" {...magnetic}>
          Magnetic button
        </button>
        <p className={note}>Follows the pointer by the motion translate distance.</p>
      </div>
      <button className={`${card} fx-lift min-h-28 content-end text-left`} type="button">
        <span className={label}>Press, lift and focus</span>
        <span className={note}>Hover lifts, press sinks, focus shows the ring.</span>
      </button>
      <div className={`${card} min-h-28 content-end`}>
        <p className={label}>Border beam</p>
        <p className={note}>One light around the edge.</p>
        <EffectBorder effect="beam" />
      </div>
      <div className={`${card} min-h-28 content-end`}>
        <p className={label}>Shine sweep</p>
        <p className={note}>Hover to sweep again.</p>
        <EffectBorder effect="shine" />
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
          className="fx-progress h-full bg-primary"
          style={{ "--fx-progress": scroll.progress } as CSSProperties}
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
          className="fx-parallax fx-light-ambient fx-parallax-layer pointer-events-none absolute inset-x-0 top-0"
          style={{ "--fx-scroll": scroll.top } as CSSProperties}
        />
        <p className="sticky top-0 z-10 border-b bg-card px-lg py-s text-sm font-semibold">
          Sticky storytelling · scroll inside this panel
        </p>
        <ol className="fx-steps relative grid gap-lg p-lg">
          {storySteps.map((step, index) => (
            <li
              className="fx-reveal grid gap-xs rounded-lg border bg-background p-md"
              data-index={index}
              data-seen={seen[index] ?? index < 2}
              key={step}
              style={{ "--fx-index": index % 2 } as CSSProperties}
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
                className="fx-word"
                // biome-ignore lint/suspicious/noArrayIndexKey: the words are fixed.
                key={index}
                style={{ "--fx-index": index } as CSSProperties}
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
          <p className="fx-gradient-text text-2xl font-semibold">Gradient text</p>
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
          <ul className="fx-marquee flex w-max gap-xl" data-paused={paused}>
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
          <p className="fx-crossfade text-sm" style={{ opacity: page === "overview" ? 1 : 0 }}>
            Overview page
          </p>
          <p className="fx-crossfade text-sm" style={{ opacity: page === "detail" ? 1 : 0 }}>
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
          className="fx-morph fx-gradient h-12"
          style={{
            borderRadius: wide ? "var(--radius-lg)" : "var(--radius-full, 9999px)",
            width: wide ? "100%" : "3rem",
          }}
        />
        <p className={label}>Shared layout and morph</p>
        <p className={note}>One element changes size and shape.</p>
      </div>
      <div className={`${card} fx-stage`} {...tilt}>
        <div
          className="fx-tilt fx-gradient grid h-20 place-items-center rounded-lg"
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
  lighting?: "fx-light-ambient" | "fx-light-directional" | "fx-light-edge" | "fx-light-accent";
  material: EffectMaterialName;
  border: EffectBorderName;
}[] = [
  {
    border: "gradient",
    effect: "aurora",
    lighting: "fx-light-ambient",
    material: "translucent",
    name: "Editorial",
  },
  {
    border: "gradient",
    effect: "mesh",
    lighting: "fx-light-directional",
    material: "glass",
    name: "Studio glass",
  },
  {
    border: "beam",
    effect: "spotlight",
    lighting: "fx-light-edge",
    material: "frosted",
    name: "Premium beam",
  },
  {
    border: "none",
    effect: "orbs",
    lighting: "fx-light-accent",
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
            className={`relative isolate grid gap-xs rounded-xl p-md ${lighting === "fx-light-edge" ? lighting : ""}`}
          >
            {lighting && lighting !== "fx-light-edge" ? (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ${lighting}`}
              />
            ) : null}
            <EffectMaterial material={material} />
            <p className={label}>{name}</p>
            <p className={note}>
              {effect} · {lighting?.replace("fx-light-", "") ?? "no"} light · {material} · {border}
            </p>
            <EffectBorder effect={border} />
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
    "Quick, gentle and bouncy springs, with the reduced-motion fallback.",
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
  return (
    <main className="fx-showcase grid gap-2xl" data-effect-intensity={intensity}>
      <header className="grid gap-md">
        <div className="grid gap-xs">
          <h1 className="text-2xl font-semibold">Effects & Motion</h1>
          <p className="max-w-prose text-sm text-muted-foreground">
            Every specimen reads the theme effect variables. Pick an intensity to see all of them
            change together. Reduced motion and turning motion off set the motion switches to 0.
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
      </header>
      <Section
        description="Live values for the selected intensity, read from the page."
        id="variables"
        title="Effect variables & motion preferences"
      >
        <VariableTable intensity={intensity} />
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
  title: "UI V2/Effects/Effects Showcase",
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

export const NoEffects: Story = { args: { initialIntensity: "none" } };

/** Motion turned off in appearance settings: moves jump and loops stop. */
export const MotionOff: Story = {
  play: async ({ canvas }) => {
    const variables = within(canvas.getByRole("region", { name: /Effect variables/ }));
    await expect(variables.getAllByText("0").length).toBeGreaterThan(0);
  },
  render: (args) => (
    <ThemeScope appearance={{ animation: "none", transition: "none" }}>
      <EffectsShowcase {...args} />
    </ThemeScope>
  ),
};
