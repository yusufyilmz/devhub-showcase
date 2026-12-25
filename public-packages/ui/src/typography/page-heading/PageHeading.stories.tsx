import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { expect } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { PageHeading } from "./PageHeading";

const meta = {
  component: PageHeading,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Typography/Page Heading",
} satisfies Meta<typeof PageHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

const roles = [
  "off",
  "standard",
  "standard-accent",
  "cinematic",
  "landing",
  "app-page",
  "centered-page",
] as const;
const breadcrumb = "Workspace / Portfolio projects";
const heading = {
  description: "Manage and organize your projects in one place.",
  eyebrow: "WORKSPACE",
  title: "My projects",
};

const marketingActions = (
  <>
    <Button className="h-[2.875rem] gap-3 px-6 font-semibold" endIcon={<ArrowUpRight />}>
      Open your studio
    </Button>
    <Button className="px-3" endIcon={<ArrowRight />} variant="text">
      Explore examples
    </Button>
  </>
);

const studioActions = (
  <>
    <Button variant="outline">Settings</Button>
    <Button>New project</Button>
  </>
);

const marketingDescription =
  "Create a website with character, shape it your way, and publish when you’re ready.";
const marketingEyebrow = "YOUR IDEAS, YOUR CORNER OF THE WEB";
const landingHeading = {
  accent: "that feels like you.",
  description: `A portfolio, a restaurant, a blog, a shop. ${marketingDescription}`,
  eyebrow: `• ${marketingEyebrow}`,
  title: "Make a space",
};

function HeadingRole({ role }: { role: (typeof roles)[number] }) {
  const marketing = role === "cinematic" || role === "landing";
  const centered = role === "centered-page";
  const accented = marketing || role === "standard-accent";
  const roleHeading = {
    ...heading,
    accent: accented ? "Make it your own." : undefined,
    eyebrow: centered ? undefined : heading.eyebrow,
  };

  return (
    <PageHeading
      actions={marketing ? marketingActions : studioActions}
      breadcrumb={centered || marketing ? undefined : breadcrumb}
      heading={role === "off" ? undefined : roleHeading}
      role={role}
    />
  );
}

export const Default: Story = { args: { breadcrumb, heading, role: "standard" } };

const examples = [
  {
    actions: marketingActions,
    heading: landingHeading,
    label: "Landing · Wide",
    role: "landing",
    width: 550,
  },
  {
    actions: marketingActions,
    heading: landingHeading,
    label: "Landing · Mobile",
    role: "landing",
    width: 343,
  },
  {
    actions: marketingActions,
    heading: {
      accent: "your own.",
      description: marketingDescription,
      eyebrow: marketingEyebrow,
      title: "Make it",
    },
    label: "Cinematic · Wide",
    role: "cinematic",
    width: 620,
  },
  {
    actions: studioActions,
    breadcrumb: "Workspace / Projects",
    heading: {
      accent: "Make it your own.",
      description: "Start a new project or manage your existing websites.",
      eyebrow: "WORKSPACE",
      title: "Your next project.",
    },
    label: "Standard accent · Desktop",
    role: "standard-accent",
    width: 900,
  },
] as const;

/** The examples drawn in Figma, at the widths used there. */
export const Examples: Story = {
  render: () => (
    <div className="grid gap-3xl">
      {examples.map(({ label, width, ...heading }) => (
        <section
          aria-label={label}
          className="grid w-full gap-md"
          key={label}
          style={{ maxWidth: width }}
        >
          <p className="text-sm text-muted-foreground">{label}</p>
          <PageHeading {...heading} />
        </section>
      ))}
    </div>
  ),
};

export const ApprovedRoles: Story = {
  render: () => (
    <div className="grid gap-xl">
      {[343, 760, 1120].map((width) => (
        <div className="grid w-full gap-xl" key={width} style={{ maxWidth: width }}>
          {roles.map((role) => (
            <article key={role}>
              <HeadingRole role={role} />
            </article>
          ))}
        </div>
      ))}
    </div>
  ),
};

function roleStory(role: (typeof roles)[number]): Story {
  return { render: () => <HeadingRole role={role} /> };
}

export const Off: Story = roleStory("off");
export const Standard: Story = roleStory("standard");
export const StandardAccent: Story = roleStory("standard-accent");
export const Cinematic: Story = roleStory("cinematic");
export const Landing: Story = roleStory("landing");
export const AppPage: Story = roleStory("app-page");
export const CenteredPage: Story = roleStory("centered-page");

export const CustomContent: Story = {
  args: {
    actions: <button type="button">Settings</button>,
    breadcrumb,
    children: <p>Custom page content</p>,
    heading,
    role: "off",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading")).toBeNull();
    await expect(canvas.getByRole("button", { name: "Settings" })).toBeVisible();
    await expect(canvas.getByText("Custom page content")).toBeVisible();
  },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={roles.map(
        (role) =>
          [
            role,
            <article key={role}>
              <HeadingRole role={role} />
            </article>,
          ] as const,
      )}
      wide
    />
  ),
};

/** Figma `textEffect`: the accent line, or the whole title without one. */
export const GradientText: Story = {
  args: { heading, textEffect: "gradient" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading")).toHaveAttribute("data-text-effect", "gradient");
  },
};

/** Figma `textEffect`: a highlight crosses the heading colour, then rests. */
export const GlintText: Story = {
  args: { heading, textEffect: "glint" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading")).toHaveAttribute("data-text-effect", "glint");
  },
};
