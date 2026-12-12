import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { cardStoryImages } from "../../storybook/card-story-images";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./Card";
import type { CardAppearance, CardVariant } from "./types";

const meta = {
  args: {
    children: "A single surface for every card treatment.",
    className: "w-72 max-w-full",
  },
  component: Card,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI Old/Cards/Card",
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const appearances: CardAppearance[] = ["default", "header", "muted", "subtle", "none"];
const variants: CardVariant[] = [
  "default",
  "elevated",
  "glass",
  "gradient",
  "subtle",
  "ghost",
  "outline",
];

export const Default: Story = {};

export const Spotlight: Story = {
  args: { children: "Move the pointer across the card.", spotlight: true },
};

export const SpotlightAccent: Story = {
  args: {
    children: "A smaller accent spotlight.",
    spotlight: { color: "var(--accent)", radius: 96 },
  },
};

export const Animated: Story = { args: { animated: true, children: "Entrance motion." } };

export const Tilt: Story = { args: { children: "Tilts toward the pointer.", withTilt: true } };

export const Float: Story = { args: { children: "A floating card.", float: true } };

export const Pulse: Story = { args: { children: "A pulsing card.", pulse: true } };

export const FadeIn: Story = { args: { children: "Fades in on mount.", fadeIn: true } };

export const Backdrop: Story = { args: { backdrop: "accent", children: "Accent backdrop." } };

export const Glow: Story = { args: { children: "Glow on hover.", withGlow: true } };

export const Accent: Story = {
  args: { accent: { position: "bottom" }, children: "Accent along the bottom edge." },
};

export const PatternDots: Story = { args: { children: "Dotted pattern.", pattern: "dots" } };

export const PatternGrid: Story = { args: { children: "Grid pattern.", pattern: "grid" } };

export const Reveal: Story = {
  args: {
    children: "The full story, revealed on focus, hover, or activation.",
    reveal: {
      brief: "A short introduction",
      heading: <h3>Case study</h3>,
      title: "Case study",
    },
  },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Show details for Case study" });
    await expect(toggle).toHaveTextContent(/^↗$/);
    await userEvent.hover(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.unhover(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  },
};

export const TextReveal: Story = {
  args: {
    children: undefined,
    textReveal: { revealText: "Hidden copy stays in the disclosure.", text: "Summary" },
  },
};

export const Hover: Story = {
  args: {
    children: "Preview a project",
    hoverCard: { content: "Additional project details" },
  },
};

export const HoverOverlay: Story = {
  args: {
    children: undefined,
    className: undefined,
    hoverOverlay: {
      description: "The second frame fades in on hover.",
      hoverImage: cardStoryImages.evening,
      image: cardStoryImages.morning,
      title: "Frames",
    },
  },
  render: (args) => (
    <div className="w-[512px] max-w-full">
      <Card {...args} />
    </div>
  ),
};

export const Tools: Story = {
  args: {
    children: undefined,
    tools: { description: "Icons lift on hover.", title: "Toolkit" },
  },
};

export const Content: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,26rem)]",
    contentOptions: {
      description: "Findings from a week of research.",
      title: "Research notes",
      variant: "solid",
    },
  },
};

export const ContentAuthor: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,26rem)]",
    contentOptions: {
      author: { name: "Mina Chen", subtitle: "Designer" },
      description: "Findings from a week of research.",
      metadata: "5 min read",
      title: "Research notes",
      variant: "solid",
    },
  },
};

export const ContentSplit: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,26rem)]",
    contentOptions: {
      author: { name: "Mina Chen", subtitle: "Designer" },
      backgroundImage: cardStoryImages.morning,
      description: "A split layout over a photograph.",
      layout: "split",
      metadata: "5 min read",
      title: "Field notes",
      variant: "default",
    },
  },
};

export const ContentStacked: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,26rem)]",
    contentOptions: {
      author: { name: "Mina Chen", subtitle: "Research and design" },
      description: "A stacked layout with the author above the copy.",
      layout: "stacked",
      metadata: "12 min read",
      title: "Workspace navigation",
      variant: "solid",
    },
  },
};

export const ContentGradient: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,26rem)]",
    contentOptions: {
      backgroundColor: "linear-gradient(135deg, var(--primary), var(--accent))",
      description: "A gradient surface.",
      title: "Gradient",
      variant: "gradient",
    },
  },
};

export const ContentMinimal: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,26rem)]",
    contentOptions: { description: "A minimal surface.", title: "Minimal", variant: "minimal" },
  },
};

export const Project: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,32rem)]",
    project: {
      caseStudyHref: "#case-study",
      description: "A portfolio for a landscape photography practice.",
      projectHref: "#project",
      title: "A landscape photography portfolio",
    },
  },
};

export const ProjectCarousel: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,32rem)]",
    project: {
      description: "Screenshots move through a carousel.",
      images: [
        { alt: "Blue hills in the morning", src: cardStoryImages.morning },
        { alt: "Purple hills in the evening", src: cardStoryImages.evening },
      ],
      projectHref: "#project",
      title: "Field photographs",
    },
  },
};

export const ProjectTeam: Story = {
  args: {
    children: undefined,
    className: "w-[min(85vw,32rem)]",
    project: {
      avatars: [
        { alt: "Mina Chen", value: "MC" },
        { alt: "Sol Ortiz", value: "SO" },
      ],
      description: "The people who made the project.",
      projectHref: "#project",
      title: "Studio team",
    },
  },
};

export const Appearances: Story = {
  render: () => (
    <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
      {appearances.map((appearance) => (
        <Card appearance={appearance} className="w-72 max-w-full" key={appearance}>
          {appearance}
        </Card>
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="rounded-3xl bg-gradient-to-br from-primary/50 to-accent/50 p-8">
      <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
        {variants.map((variant) => (
          <Card className="w-72 max-w-full" key={variant} variant={variant}>
            {variant}
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const Effects: Story = {
  args: {
    accent: true,
    animated: true,
    appearance: "muted",
    children: "Glow, accent, pattern, glass, tilt, and entrance motion together.",
    pattern: "dots",
    spotlight: true,
    variant: "glass",
    withGlow: true,
    withTilt: true,
  },
};

export const Slots: Story = {
  render: () => (
    <Card className="w-[min(85vw,350px)]">
      <CardHeader>
        <CardDescription>Notifications</CardDescription>
        <CardTitle>Three unread messages</CardTitle>
        <CardAction>
          <Button size="sm" variant="ghost">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <div className="flex items-center gap-md">
        <CardContent className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">
            Header, content, action, and footer compose on the plain card.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="link">Close</Button>
        </CardFooter>
      </div>
    </Card>
  ),
};

export const HoverOverlaySingleImage: Story = {
  args: {
    children: undefined,
    className: undefined,
    hoverOverlay: {
      description: "A quiet mountain ridgeline under an open sky.",
      image: cardStoryImages.morning,
      title: "Morning",
    },
  },
  render: (args) => (
    <div className="grid gap-md">
      {[320, 360, 512].map((width) => (
        <div className="max-w-full" key={width} style={{ width }}>
          <Card {...args} />
        </div>
      ))}
    </div>
  ),
};

const revealPoses = [
  { brief: "A short introduction to the work.", title: "Case study" },
  {
    brief: "A short introduction to the work.",
    media: (
      // biome-ignore lint/performance/noImgElement: This story uses embedded art.
      <img
        alt=""
        className="mb-sm aspect-video w-full rounded-md object-cover"
        src={cardStoryImages.morning}
      />
    ),
    title: "Morning",
  },
  { title: "Process notes" },
];

export const ApprovedRevealPoses: Story = {
  render: () => (
    <div className="grid gap-md">
      {(
        [
          [512, revealPoses],
          [343, revealPoses.slice(0, 2)],
        ] as const
      ).map(([width, poses]) => (
        <div className="grid max-w-full gap-sm" key={width} style={{ width: width }}>
          {poses.flatMap(({ brief, media, title }) =>
            [false, true].map((defaultExpanded) => (
              <Card
                key={`${title}-${defaultExpanded}`}
                reveal={{
                  brief,
                  defaultExpanded,
                  heading: (
                    <>
                      {media}
                      <h3>{title}</h3>
                    </>
                  ),
                  showToggleLabel: true,
                  title,
                }}
              >
                <p>Read the project's design decisions and outcomes.</p>
              </Card>
            )),
          )}
        </div>
      ))}
    </div>
  ),
};

export const ApprovedSurfaces: Story = {
  render: () => (
    <div className="flex flex-wrap gap-md">
      {(["stack", "plain"] as const).map((layout) => (
        <div className="grid w-[308px] max-w-full gap-sm" key={layout}>
          {variants.map((variant) => (
            <Card interaction="static" key={variant} layout={layout} variant={variant}>
              <CardHeader>
                <CardTitle>{variant}</CardTitle>
                {variant === "ghost" ? null : <CardDescription>Project case study</CardDescription>}
              </CardHeader>
              {variant === "outline" ? null : (
                <CardContent>Summarize the decisions and outcomes for readers.</CardContent>
              )}
            </Card>
          ))}
        </div>
      ))}
    </div>
  ),
};
