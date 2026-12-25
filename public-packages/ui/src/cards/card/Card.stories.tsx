import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { figmaDesign } from "../../__mocks__/figma-design";
import { GroupedVariantGallery, VariantGallery } from "../../__mocks__/VariantGallery";
import {
  effectCompositionNames,
  surfaceBorderEffects,
  surfaceMaterials,
} from "../../effects/surface";
import { Background } from "../../layout/background";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { MetricCard } from "../metric-card/MetricCard";
import { RevealCard } from "../reveal-card/RevealCard";
import { Card } from "./Card";
import type { CardAppearance, CardMotion, CardProps, CardType } from "./types";

const cardStory = {
  args: {
    children: "Summarize the decisions and outcomes you want readers to take away.",
    description: "A short overview of the challenge and approach.",
    title: "Project case study",
  },
} satisfies Meta<typeof Card>;

const meta = {
  component: Card,
  parameters: { design: figmaDesign("117:474"), layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Card",
} satisfies Meta<typeof Card>;

export default meta;

type CardStory = StoryObj<typeof cardStory & { component: typeof Card }>;

export const Default: CardStory = {
  ...cardStory,
  play: async ({ canvas }) => {
    const surface = getComputedStyle(canvas.getByRole("article"));
    await expect(surface.boxShadow).toContain("0px 2px 4px 0px");
  },
};

export const Elevated: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, type: "elevated" },
};

export const Glass: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, type: "glass" },
  play: async ({ canvas }) => {
    const card = canvas.getByRole("article");
    const surface = getComputedStyle(card);
    await expect(card).toHaveAttribute("data-material", "glass");
    await expect(surface.backdropFilter).toContain("blur(");
    await expect(surface.boxShadow).not.toBe("none");
  },
};

export const Gradient: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, type: "gradient" },
};

export const Subtle: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, type: "subtle" },
};

export const Ghost: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, type: "ghost" },
};

export const Outline: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, type: "outline" },
};

export const Plain: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, layout: "plain" },
};

export const WithoutDescription: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, showDescription: false },
};

export const Appearance: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, appearance: "header" },
};

export const Accent: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, accent: "top" },
};

export const Pattern: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, pattern: "dots" },
};

export const Backdrop: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, backdrop: "accent" },
};

export const Spotlight: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, spotlight: "primary" },
};

export const HoverEffect: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, hoverEffect: "glow-and-tilt" },
};

export const Motion: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, motion: "float" },
};

export const Shimmer: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, backdrop: "accent", shimmer: true },
};

export const HoverEffects: CardStory = {
  ...cardStory,
  play: async ({ canvas, userEvent }) => {
    const [plain, glow] = canvas.getAllByRole("article");
    if (!plain || !glow) throw new Error("Missing hover examples");
    await expect(getComputedStyle(plain).boxShadow).toContain("0px 2px 4px 0px");
    const border = getComputedStyle(glow).borderColor;
    await userEvent.tab();
    await userEvent.tab();
    await expect(glow.querySelector("a")).toHaveFocus();
    await Promise.all(glow.getAnimations().map((animation) => animation.finished));
    await expect(getComputedStyle(glow).borderColor).toBe(border);
    const style = getComputedStyle(glow);
    if (
      style.getPropertyValue("--motion-decor").trim() !== "0" &&
      style.getPropertyValue("--shadow-level").trim() !== "0"
    ) {
      await expect(style.filter).toContain("16px");
      await expect(style.filter).toMatch(/(?:\/ |, )0\.2\)/);
    }
    await userEvent.tab({ shift: true });
  },
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2">
      {(["none", "glow", "tilt", "glow-and-tilt"] as const).map((hoverEffect) => (
        <Card {...args} hoverEffect={hoverEffect} key={hoverEffect} title={hoverEffect}>
          <a className="underline" href={`#${hoverEffect}`}>
            Open project
          </a>
        </Card>
      ))}
    </div>
  ),
};

const appearances: CardAppearance[] = ["default", "header", "muted", "subtle", "none"];

const variants: CardType[] = [
  "default",
  "elevated",
  "glass",
  "gradient",
  "subtle",
  "ghost",
  "outline",
];

export const PatternDots: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, children: "Dotted pattern.", pattern: "dots" },
};

export const PatternGrid: CardStory = {
  ...cardStory,
  args: { ...cardStory.args, children: "Grid pattern.", pattern: "grid" },
};

export const Appearances: CardStory = {
  ...cardStory,
  render: () => (
    <div className="grid max-w-4xl gap-lg sm:grid-cols-2">
      {appearances.map((appearance) => (
        <Card appearance={appearance} className="w-72 max-w-full" key={appearance}>
          {appearance}
        </Card>
      ))}
    </div>
  ),
};

export const Variants: CardStory = {
  ...cardStory,
  render: () => (
    <div className="">
      <div className="grid max-w-4xl gap-lg sm:grid-cols-2">
        {variants.map((variant) => (
          <Card className="w-72 max-w-full" key={variant} type={variant}>
            {variant}
          </Card>
        ))}
      </div>
    </div>
  ),
};

const effects = [
  ["Accent backdrop", { backdrop: "accent" }],
  ["Primary spotlight", { spotlight: "primary" }],
  ["Accent spotlight", { spotlight: "accent" }],
  ["Entrance", { motion: "entrance" }],
  ["Fade in", { motion: "fade-in" }],
  ["Float", { motion: "float" }],
  ["Pulse", { motion: "pulse" }],
  ["Glow", { hoverEffect: "glow" }],
  ["Tilt", { hoverEffect: "tilt" }],
  ["Glow and tilt", { hoverEffect: "glow-and-tilt" }],
  ["Combined", { accent: "top", backdrop: "accent", pattern: "dots", spotlight: "primary" }],
] as const satisfies readonly (readonly [string, Partial<CardProps>])[];

export const Effects: CardStory = {
  ...cardStory,
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
      {effects.map(([label, recipe]) => (
        <div className="grid gap-s" key={label}>
          <h3 className="text-sm font-medium">{label}</h3>
          <Card {...args} {...recipe} />
        </div>
      ))}
    </div>
  ),
};

export const MotionPresets: CardStory = {
  ...cardStory,
  play: async ({ canvas }) => {
    for (const card of canvas.getAllByRole("article")) {
      const style = getComputedStyle(card);
      if (card.dataset.motion === "float" || card.dataset.motion === "pulse") {
        const paused = style.getPropertyValue("--motion-decor").trim() === "0";
        await expect(style.animationDuration).toBe(paused ? "0s" : "2s");
      }
    }
  },
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
      {(
        ["none", "entrance", "fade-in", "float", "pulse"] as const satisfies readonly CardMotion[]
      ).map((motion) => (
        <Card {...args} key={motion} motion={motion} title={motion} />
      ))}
    </div>
  ),
};

export const InteractiveSurface: CardStory = {
  ...cardStory,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const link = canvas.getByRole("link", { name: /Explore the project/ });
    await expect(link).toHaveFocus();
    await expect(link).toHaveAttribute("data-hover", "lift");
    await Promise.all(link.getAnimations().map((animation) => animation.finished));
    await expect(getComputedStyle(link).boxShadow).toContain("0px 5px 10px 0px");
  },
  render: () => (
    <Card asChild className="w-full max-w-85" interaction="lift">
      <a href="#project">
        <h3 className="font-semibold">Explore the project</h3>
        <p className="text-sm text-muted-foreground">Optional interactive treatment</p>
        <p className="text-sm">Review the project brief and decisions.</p>
      </a>
    </Card>
  ),
};

export const NarrowThemes: CardStory = {
  ...cardStory,
  render: (args) => (
    <div className="flex flex-wrap gap-md">
      {(["light", "dark"] as const).map((mode) => (
        <ThemeScopeProvider
          className="grid w-full max-w-85 gap-md rounded-lg border p-md"
          key={mode}
          mode={mode}
        >
          <h3 className="text-sm font-medium capitalize">{mode}</h3>
          <Card
            accent="top"
            backdrop="accent"
            description="Shared theme surface"
            pattern="dots"
            title="Project overview"
          >
            Use the approved appearance, accent and pattern controls.
          </Card>
          <Card {...args} title="Design research" />
          <Card appearance="subtle" title="Design research">
            <p>Interviews, synthesis and usability notes from the research sprint.</p>
          </Card>
          <MetricCard
            change="+12.4%"
            label="Monthly activity"
            trend="up"
            value="128"
            view="compact"
          />
          <RevealCard
            brief="A short introduction"
            details="The outcome and project decisions."
            heading="Case study"
          />
        </ThemeScopeProvider>
      ))}
    </div>
  ),
};

export const CustomContent: CardStory = {
  ...cardStory,
  args: {
    ...cardStory.args,
    children: <div className="p-lg">Project brief</div>,
    description: undefined,
    layout: "custom",
    title: undefined,
  },
};

export const AllVariants: CardStory = {
  ...cardStory,
  render: (args) => (
    <GroupedVariantGallery
      groups={[
        [
          "Surfaces",
          [
            ...variants.map(
              (type) =>
                [
                  `Surface · ${type}`,
                  <Card key={`Surface · ${type}`} {...args} type={type} />,
                ] as const,
            ),
          ],
        ],
        [
          "Appearances",
          [
            ...appearances.map(
              (appearance) =>
                [
                  `Appearance · ${appearance}`,
                  <Card key={`Appearance · ${appearance}`} {...args} appearance={appearance} />,
                ] as const,
            ),
          ],
        ],
        [
          "Accents and patterns",
          [
            ...(["top", "right", "bottom", "left"] as const).map(
              (accent) =>
                [
                  `Accent · ${accent}`,
                  <Card key={`Accent · ${accent}`} {...args} accent={accent} />,
                ] as const,
            ),
            ...(["dots", "grid"] as const).map(
              (pattern) =>
                [
                  `Pattern · ${pattern}`,
                  <Card key={`Pattern · ${pattern}`} {...args} pattern={pattern} />,
                ] as const,
            ),
          ],
        ],
        [
          "Effects and motion",
          [
            ...effects.map(
              ([label, recipe]) =>
                [
                  label,
                  <Card key={label} {...args} {...recipe}>
                    {recipe && "hoverEffect" in recipe ? (
                      <a className="underline" href="#effect-preview">
                        Open project
                      </a>
                    ) : (
                      args.children
                    )}
                  </Card>,
                ] as const,
            ),
          ],
        ],
        [
          "Layouts and content",
          [
            ["Plain layout", <Card key="Plain layout" {...args} layout="plain" />],
            ["Custom layout", <Card key="Custom layout" {...CustomContent.args} />],
            [
              "Description hidden",
              <Card key="Description hidden" {...args} showDescription={false} />,
            ],
            ["Body hidden", <Card key="Body hidden" {...args} showBody={false} />],
          ],
        ],
        [
          "Interactive surfaces",
          [
            ["Border shimmer", <Card key="Border shimmer" {...args} backdrop="accent" shimmer />],
            [
              "Interactive lift",
              <Card asChild interaction="lift" key="Interactive lift">
                <a href="#project">Explore the project</a>
              </Card>,
            ],
          ],
        ],
        [
          "Materials",
          surfaceMaterials.map((material) => [
            material,
            <Background className="p-sm" effect="aurora" key={material} radius="xl">
              <Card {...args} material={material} />
            </Background>,
          ]),
        ],
        [
          "Border effects",
          surfaceBorderEffects.map((borderEffect) => [
            borderEffect,
            <Card {...args} borderEffect={borderEffect} key={borderEffect} />,
          ]),
        ],
        [
          "Compositions",
          effectCompositionNames.map((composition) => [
            composition,
            <Card {...args} composition={composition} key={composition} />,
          ]),
        ],
      ]}
    />
  ),
};

export const SurfaceLayouts: CardStory = {
  ...cardStory,
  render: (args) => (
    <VariantGallery
      variants={variants.flatMap((type) =>
        (["stack", "plain", "custom"] as const).map(
          (layout) =>
            [
              `${type} · ${layout}`,
              <Card
                {...(layout === "custom" ? CustomContent.args : args)}
                key={`${type} · ${layout}`}
                layout={layout}
                type={type}
              />,
            ] as const,
        ),
      )}
    />
  ),
};

// const sectionCardStory = {
//   args: {
//     children:
//       "Interviews, synthesis and usability tests that turn assumptions into a clear direction.",
//     description: "Understand your audience.",
//     title: "Design research",
//   },
//   render: (args) => <SectionCard {...args} />,
// } satisfies Meta<typeof SectionCard>;

// type SectionCardStory = StoryObj<typeof sectionCardStory & { component: typeof SectionCard }>;

// export const SectionCardDefault: SectionCardStory = {
//   ...sectionCardStory,
// };

// export const SectionCardGlass: SectionCardStory = {
//   ...sectionCardStory,
//   args: { ...sectionCardStory.args, type: "glass" },
// };

// export const SectionCardGradient: SectionCardStory = {
//   ...sectionCardStory,
//   args: { ...sectionCardStory.args, type: "gradient" },
// };

// export const SectionCardSubtle: SectionCardStory = {
//   ...sectionCardStory,
//   args: { ...sectionCardStory.args, type: "subtle" },
// };

/** Figma `material`: what the card's own surface is made of. */
export const Materials: CardStory = {
  play: async ({ canvas }) => {
    const metallic = canvas.getByRole("article", { name: "metallic" });
    await expect(getComputedStyle(metallic).backgroundImage).toContain("linear-gradient");
    const floating = canvas.getByRole("article", { name: "floating" });
    await expect(getComputedStyle(floating).backdropFilter).toContain("blur(");
  },
  render: () => (
    <Background className="p-lg" effect="aurora" radius="xl">
      <div className="grid gap-md sm:grid-cols-3">
        {surfaceMaterials.map((material) => (
          <Card aria-label={material} key={material} material={material} title={material}>
            Content stays on its own layer.
          </Card>
        ))}
      </div>
    </Background>
  ),
};

/** Figma `borderEffect`. The beam keeps moving; the shine sweeps on load, hover and focus. */
export const BorderEffects: CardStory = {
  play: async ({ canvas }) => {
    const beam = canvas.getByRole("article", { name: "beam" });
    await expect(getComputedStyle(beam, "::before").content).toBe('""');
  },
  render: () => (
    <div className="grid gap-md sm:grid-cols-3">
      {surfaceBorderEffects.map((borderEffect) => (
        <Card
          aria-label={borderEffect}
          borderEffect={borderEffect}
          key={borderEffect}
          title={borderEffect}
        >
          One prop on the card.
        </Card>
      ))}
    </div>
  ),
};

/** Figma `composition`: atmosphere, light, material and border from one prop. */
export const Compositions: CardStory = {
  parameters: { design: figmaDesign("3936:99778") },
  render: () => (
    <VariantGallery
      variants={effectCompositionNames.map((composition) => [
        composition,
        <Card
          className="min-h-40 justify-end"
          composition={composition}
          key={composition}
          title="Project overview"
        >
          Review the surface, border and lighting together.
        </Card>,
      ])}
    />
  ),
};
