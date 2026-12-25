import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { GroupedVariantGallery } from "../../__mocks__/VariantGallery";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { SectionHeading } from "./SectionHeading";
import { TypographyAppearances, TypographyEntrances } from "./TypographyReview.fixtures";

const meta = {
  args: {
    description: "Fictional case studies in research, identity and publishing.",
    eyebrow: "SELECTED WORK",
    id: "selected-work",
    level: 2,
    title: "Projects that made things clearer",
  },
  component: SectionHeading,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Section/Section Heading",
} satisfies Meta<typeof SectionHeading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const InlineContent: Story = {
  args: {
    description: (
      <>
        Projects from <em>this year</em>.
      </>
    ),
    eyebrow: <span>Selected work</span>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("this year")).toBeVisible();
  },
};
export const DisplaySmall: Story = { args: { variant: "display-sm" } };
export const Display: Story = { args: { variant: "display" } };
export const DisplayLarge: Story = { args: { variant: "display-lg" } };
export const Turkish: Story = {
  args: {
    description: "Araştırma, kimlik ve yayıncılık üzerine örnek projeler.",
    title: "Farklı fikirler. Farklı dünyalar.",
    variant: "display-lg",
  },
};

const libraryStat = {
  accent: "Make it your own.",
  description: "A closer look at the work, decisions, and outcomes.",
  eyebrow: "Selected work",
  stat: {
    caption: "Select · Arrange · Make it yours",
    description: "A place for every part of your story.",
    label: "section types",
    value: "42",
  },
  title: "Projects and case studies",
};

const variants = [
  "standard",
  "display-sm",
  "display",
  "display-lg",
  "theme-accent",
  "library",
  "library-stat",
] as const;

export const StandaloneVariants: Story = {
  render: (args) => (
    <div className="grid w-full max-w-[343px] gap-xl">
      {variants
        .slice(0, 4)
        .flatMap((variant) =>
          ([1, 2, 3] as const).map((level) => (
            <SectionHeading
              {...args}
              id={`${variant}-${level}`}
              key={`${variant}-${level}`}
              level={level}
              variant={variant}
            />
          )),
        )}
    </div>
  ),
};

export const ResponsiveCompositions: Story = {
  parameters: { chromatic: { viewports: [390, 1440] } },
  play: async ({ canvas }) => {
    for (const name of ["Phone 343 px", "Desktop 1000 px", "Wide 1200 px"]) {
      const group = within(canvas.getByRole("region", { name }));
      await expect(group.getAllByRole("heading", { level: 3 })).toHaveLength(variants.length);
    }
  },
  render: (args) => (
    <main className="grid gap-2xl">
      <header className="grid gap-s">
        <h1 className="text-2xl font-semibold">Responsive compositions</h1>
        <p className="max-w-prose text-sm text-muted-foreground">
          Compare seven variants at three content widths. Samples shrink to fit the current
          viewport.
        </p>
        <nav aria-label="Sample widths" className="flex flex-wrap gap-md text-sm">
          <a className="underline" href="#heading-width-343">
            Phone
          </a>
          <a className="underline" href="#heading-width-1000">
            Desktop
          </a>
          <a className="underline" href="#heading-width-1200">
            Wide
          </a>
        </nav>
      </header>
      {(
        [
          [343, "Phone"],
          [1000, "Desktop"],
          [1200, "Wide"],
        ] as const
      ).map(([width, label]) => (
        <section
          aria-labelledby={`heading-width-${width}`}
          className="grid min-w-0 gap-md"
          key={width}
        >
          <h2 className="border-b pb-sm text-lg font-semibold" id={`heading-width-${width}`}>
            {label} <span className="ml-s font-mono text-sm text-muted-foreground">{width} px</span>
          </h2>
          <div
            className="grid w-full min-w-0 gap-md"
            style={{ maxWidth: `calc(${width}px + 2 * var(--spacing-md))` }}
          >
            {variants.map((variant) => (
              <div className="min-w-0 rounded-lg bg-card ring-1 ring-border" key={variant}>
                <p className="border-b px-md py-s font-mono text-xs text-muted-foreground">
                  {variant}
                </p>
                <div className="px-md py-lg">
                  <SectionHeading
                    {...args}
                    accent={variant === "theme-accent" ? "Make it your own." : undefined}
                    id={`${variant}-${width}`}
                    layout="responsive"
                    level={3}
                    {...(variant === "library-stat" ? libraryStat : undefined)}
                    variant={variant}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  ),
};

const stepsStat = {
  caption: "SELECT · ARRANGE · MAKE IT YOURS",
  description: "A place for every part of your story.",
  label: "section types",
  value: "48",
};
const storyHeading = {
  accent: "More ways to tell it.",
  description:
    "Choose from 48 section types. Mix galleries, timelines, services, FAQs, video and more. Reorder them, choose their layout or add a section of your own.",
  eyebrow: "BUILD IT YOUR WAY",
  stat: stepsStat,
  title: "Your story.",
  variant: "library-stat",
} as const;
const workDescription = "A closer look at the work, decisions, and outcomes.";

const examples = [
  {
    accent: "Make it your own.",
    description: "Choose from ready-to-use sections and make every part of your website yours.",
    eyebrow: "BUILD YOUR WAY",
    label: "Library · Wide",
    title: "Start with a section.",
    variant: "library",
    width: 600,
  },
  {
    description: workDescription,
    eyebrow: "PROJECTS",
    label: "Standard · Wide",
    title: "Selected work",
    variant: "standard",
    width: 780,
  },
  {
    accent: "Different worlds.",
    description: "Find a starting point for your own website.",
    eyebrow: "EXPLORE",
    label: "Theme accent · Wide",
    title: "Different ideas.",
    variant: "theme-accent",
    width: 780,
  },
  {
    description: workDescription,
    eyebrow: "PORTFOLIO",
    label: "Display LG · Wide",
    title: "Projects and case studies",
    variant: "display-lg",
    width: 780,
  },
  { ...storyHeading, label: "Library stat · Mobile", width: 343 },
  { ...storyHeading, label: "Library stat · Desktop", width: 1000 },
  { ...storyHeading, label: "Library stat · Wide", width: 1200 },
] as const;

/** The examples drawn in Figma, at the widths used there. */
export const Examples: Story = {
  render: () => (
    <div className="grid gap-3xl">
      {examples.map(({ label, width, ...heading }, index) => (
        <section
          aria-label={label}
          className="grid w-full gap-md"
          key={label}
          style={{ maxWidth: width }}
        >
          <p className="text-sm text-muted-foreground">{label}</p>
          <SectionHeading {...heading} id={`example-${index}`} layout="responsive" level={2} />
        </section>
      ))}
    </div>
  ),
};

export const MobileActions: Story = {
  render: (args) => (
    <div className="grid w-full max-w-[343px] gap-xl">
      {variants.map((variant) => (
        <SectionHeading
          {...args}
          actions={
            <>
              <a href="#studio">Open Studio</a>
              <a href="#examples">Explore examples</a>
            </>
          }
          id={variant}
          key={variant}
          layout="responsive"
          variant={variant}
        />
      ))}
    </div>
  ),
};

export const TypographyReview: Story = {
  parameters: { chromatic: { viewports: [390, 1440] } },
  play: async ({ canvas }) => {
    for (const mode of ["Light", "Dark"]) {
      const panel = within(canvas.getByRole("region", { name: `${mode} · Static appearance` }));
      await expect(panel.getByRole("heading", { name: /My projects/ })).toBeVisible();
      await expect(
        panel.getAllByRole("heading", { name: /Projects and case studies/ }),
      ).toHaveLength(3);
      await expect(panel.getByRole("button", { name: "Open your studio" })).toBeVisible();
      await expect(panel.getByRole("button", { name: "Explore examples" })).toBeVisible();
      await expect(panel.getByText("A considered approach")).toBeVisible();
    }
  },
  render: () => <TypographyAppearances />,
};

export const TextEntrances: Story = {
  play: async ({ canvas, userEvent }) => {
    const titles = () => canvas.getAllByRole("heading", { name: "Projects and case studies" });
    await expect(titles()).toHaveLength(5);
    for (const title of titles()) await expect(title).toBeVisible();

    const replay = canvas.getByRole("button", { name: "Replay entrances" });
    if (replay.matches(":disabled")) return;
    await userEvent.click(replay);
    await expect(
      within(canvas.getByRole("region", { name: "Static / reduced motion" })).getByRole("heading", {
        level: 3,
      }),
    ).toBeVisible();
    await expect(titles()).toHaveLength(5);
  },
  render: () => <TypographyEntrances />,
};

export const TextEntrancesReducedMotion: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Replay entrances" })).toBeDisabled();
    const titles = canvas.getAllByRole("heading", { name: "Projects and case studies" });
    await expect(titles).toHaveLength(5);
    for (const title of titles) await expect(title).toBeVisible();
  },
  render: () => (
    <ThemeScopeProvider appearance={{ transition: "none" }}>
      <TypographyEntrances />
    </ThemeScopeProvider>
  ),
};

export const ThemeAccent: Story = {
  args: { accent: "Make it your own.", variant: "theme-accent" },
};
export const Library: Story = {
  args: { accent: "Make it your own.", layout: "responsive", variant: "library" },
};
export const LibraryStat: Story = {
  args: { ...libraryStat, layout: "responsive", variant: "library-stat" },
};
export const WithoutEyebrow: Story = { args: { eyebrow: undefined } };
export const WithoutDescription: Story = { args: { description: undefined } };
export const LevelOne: Story = { args: { level: 1 } };
export const LevelThree: Story = { args: { level: 3 } };

/** Figma `textEffect`: the accent line, or the whole title without one. */
export const GradientText: Story = {
  args: { accent: "that move", textEffect: "gradient", title: "Ideas" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("that move")).toHaveAttribute("data-text-effect", "gradient");
  },
};

/** Figma `textEffect`: a highlight crosses the heading colour, then rests. */
export const GlintText: Story = {
  args: { accent: "that move", textEffect: "glint", title: "Ideas" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("that move")).toHaveAttribute("data-text-effect", "glint");
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <GroupedVariantGallery
      groups={[
        [
          "Heading styles",
          variants
            .slice(0, 4)
            .map((variant) => [
              variant,
              <SectionHeading {...args} id={variant} key={variant} level={3} variant={variant} />,
            ]),
        ],
        [
          "Section compositions",
          [
            [
              "Theme accent",
              <SectionHeading
                {...args}
                {...ThemeAccent.args}
                id="theme-accent"
                key="theme-accent"
                level={3}
              />,
            ],
            [
              "Library",
              <SectionHeading {...args} {...Library.args} id="library" key="library" level={3} />,
            ],
            [
              "Library stat",
              <SectionHeading
                {...args}
                {...LibraryStat.args}
                id="library-stat"
                key="library-stat"
                level={3}
              />,
            ],
          ],
        ],
        [
          "Content and text treatments",
          [
            [
              "Without eyebrow",
              <SectionHeading
                {...args}
                {...WithoutEyebrow.args}
                id="without-eyebrow"
                key="without-eyebrow"
                level={3}
              />,
            ],
            [
              "Without description",
              <SectionHeading
                {...args}
                {...WithoutDescription.args}
                id="without-description"
                key="without-description"
                level={3}
              />,
            ],
            [
              "Gradient text",
              <SectionHeading
                {...args}
                {...GradientText.args}
                id="gradient-text"
                key="gradient-text"
                level={3}
              />,
            ],
            [
              "Glint text",
              <SectionHeading
                {...args}
                {...GlintText.args}
                id="glint-text"
                key="glint-text"
                level={3}
              />,
            ],
          ],
        ],
      ]}
      wide
    />
  ),
};

export const Landing: Story = {
  args: { accent: "without the guesswork.", variant: "landing" },
};

export const LandingSplit: Story = {
  args: { accent: "without the guesswork.", layout: "responsive", variant: "landing" },
};
