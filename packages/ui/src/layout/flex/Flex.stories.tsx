import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Flex } from "./Flex";

const items = ["Overview", "Projects", "Writing"];

const chip = (label: string) => (
  <span className="rounded-lg border border-border bg-card px-sm py-xs text-sm text-card-foreground">
    {label}
  </span>
);

const meta = {
  args: { direction: "row", gap: "md" },
  component: Flex,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Flex",
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Flex {...args}>{items.map(chip)}</Flex>,
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-xl">
      {(["row", "column"] as const).map((direction) =>
        (["sm", "md", "lg"] as const).map((gap) => (
          <div className="flex flex-col gap-xs" key={`${direction}-${gap}`}>
            <span className="text-xs text-muted-foreground">
              {direction} · {gap}
            </span>
            <Flex direction={direction} gap={gap}>
              {items.map(chip)}
            </Flex>
          </div>
        )),
      )}
    </div>
  ),
};

const tag = (label: string) => (
  <div className="rounded-sm bg-primary px-sm py-xs text-primary-foreground" key={label}>
    {label}
  </div>
);

/** Rows and columns that carry their own surface, padding, radius and shadow. */
function FlexDemo() {
  return (
    <Flex className="w-full" direction="column" gap="xl" padding="lg">
      <h2 className="text-2xl font-semibold">Flex component demo</h2>

      <Flex direction="column" gap="lg">
        <h3 className="text-lg font-semibold">Basic examples</h3>
        <Flex background="card" padding="md" radius="md" shadow="sm">
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Flex>
        <Flex background="muted" direction="column" gap="sm" padding="md" radius="md">
          <div>Vertical item 1</div>
          <div>Vertical item 2</div>
        </Flex>
      </Flex>

      <Flex direction="column" gap="lg">
        <h3 className="text-lg font-semibold">Alignment and spacing</h3>
        <Flex background="accent" center padding="md" radius="md">
          <div>Centered content</div>
        </Flex>
        <Flex background="card" justify="between" padding="md" radius="md" shadow="sm">
          <div>Left content</div>
          <div>Right content</div>
        </Flex>
        <Flex background="muted" gap="sm" padding="md" radius="md" wrap>
          {["Tag 1", "Tag 2", "Tag 3", "Tag 4"].map(tag)}
        </Flex>
        <Flex background="card" justify="evenly" padding="md" radius="md" shadow="sm">
          <div>Even 1</div>
          <div>Even 2</div>
          <div>Even 3</div>
        </Flex>
      </Flex>

      <Flex direction="column" gap="lg">
        <h3 className="text-lg font-semibold">Theme surfaces</h3>
        <Flex gap="md" wrap>
          {(
            ["primary", "secondary", "accent", "success", "warning", "info", "destructive"] as const
          ).map((background) => (
            <Flex
              background={background}
              className="min-w-40 flex-1"
              direction="column"
              gap="xs"
              key={background}
              padding="md"
              radius="md"
              shadow="md"
            >
              <div className="font-semibold capitalize">{background}</div>
              <div className="text-sm opacity-90">Uses var(--{background})</div>
            </Flex>
          ))}
        </Flex>
        <Flex background="card" border="subtle" gap="sm" padding="md" radius="lg">
          <div>Subtle border</div>
          <div>Card surface</div>
        </Flex>
        <Flex border="primary" padding="md" radius="lg">
          Primary border
        </Flex>
      </Flex>
    </Flex>
  );
}

export const Demo: Story = { render: () => <FlexDemo /> };

export const NarrowCanvas: Story = {
  decorators: [
    (Story) => (
      <div className="w-full max-w-[320px]">
        <Story />
      </div>
    ),
  ],
  render: () => <FlexDemo />,
};

export const WideCanvas: Story = {
  decorators: [
    (Story) => (
      <div className="w-full max-w-[960px]">
        <Story />
      </div>
    ),
  ],
  render: () => <FlexDemo />,
};

export const ConstrainedToolbar: Story = {
  render: () => (
    <Flex
      aria-label="Draft actions"
      as="section"
      background="card"
      border="subtle"
      className="max-w-[22rem]"
      gap="sm"
      padding="md"
      radius="lg"
      shadow="sm"
      wrap
    >
      <Flex className="flex-[0_1_10rem]">Portfolio draft</Flex>
      <Flex gap="xs" wrap>
        <Button size="sm">Edit draft</Button>
        <Button size="sm" variant="outline">
          View published changes
        </Button>
      </Flex>
    </Flex>
  ),
};

export const Wrapping: Story = {
  args: { gap: "sm", wrap: true },
  render: (args) => (
    <div className="w-72">
      <Flex {...args}>{[...items, "Contact", "Resume", "Testimonials"].map(chip)}</Flex>
    </div>
  ),
};

const actionLayouts = [
  { direction: "row", gap: "sm" },
  { direction: "row", gap: "lg" },
  { direction: "column", gap: "md" },
] as const;

export const ActionLayouts: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-lg">
      {actionLayouts.map(({ direction, gap }) => (
        <div className="grid gap-sm" key={`${direction}-${gap}`}>
          <span className="text-muted-foreground text-xs capitalize">
            {direction} · {gap}
          </span>
          <Flex className="items-start" direction={direction} gap={gap}>
            <Button size="sm" variant="outline">
              Secondary action
            </Button>
            <Button size="sm">Primary action</Button>
          </Flex>
        </div>
      ))}
    </div>
  ),
};

const densities = [
  { gap: "12px", paddingInline: "8px", spacing: "compact" },
  { gap: "16px", paddingInline: "12px", spacing: "comfortable" },
  { gap: "20px", paddingInline: "16px", spacing: "spacious" },
] as const;

export const DensityAndOverrides: Story = {
  play: async ({ canvas }) => {
    for (const { gap, paddingInline, spacing } of densities) {
      const nav = canvas.getByRole("navigation", { name: `${spacing} page controls` });
      const override = canvas.getByRole("navigation", { name: `${spacing} customized controls` });
      await expect(getComputedStyle(nav).gap).toBe(gap);
      await expect(getComputedStyle(nav).padding).toBe(gap);
      await expect(getComputedStyle(override).gap).toBe("0px");
      await expect(getComputedStyle(override).padding).toBe(`0px ${paddingInline}`);
    }
  },
  render: () => (
    <div className="grid gap-lg">
      {densities.map(({ spacing }) => (
        <div className="grid gap-sm" data-spacing={spacing} key={spacing}>
          <h2 className="font-semibold capitalize">{spacing}</h2>
          <Flex aria-label={`${spacing} page controls`} as="nav" background="muted" padding="md">
            <a href="#overview">Overview</a>
            <a href="#projects">Projects</a>
          </Flex>
          <Flex
            aria-label={`${spacing} customized controls`}
            as="nav"
            background="muted"
            className="gap-0 p-0 px-sm"
            padding="md"
          >
            <a href="#drafts">Drafts</a>
            <a className="border-s border-border" href="#published">
              Published
            </a>
          </Flex>
        </div>
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ...(["row", "column"] as const).flatMap((direction) =>
          (["none", "xs", "sm", "md", "lg", "xl"] as const).map(
            (gap) =>
              [
                `${direction} · gap ${gap}`,
                <Flex direction={direction} gap={gap} key={`${direction} · gap ${gap}`} wrap>
                  {items.map((label) => (
                    <div key={label}>{chip(label)}</div>
                  ))}
                </Flex>,
              ] as const,
          ),
        ),
        [
          "Wrapped row",
          <Flex className="max-w-56" gap="sm" key="Wrapped row" wrap>
            {[...items, "Contact", "Resume"].map((label) => (
              <div key={label}>{chip(label)}</div>
            ))}
          </Flex>,
        ],
        [
          "Centered",
          <Flex
            background="accent"
            center
            className="min-h-24"
            key="Centered"
            padding="md"
            radius="md"
          >
            {chip("Project preview")}
          </Flex>,
        ],
        [
          "Spaced between",
          <Flex
            background="card"
            border="subtle"
            justify="between"
            key="Spaced between"
            padding="md"
            radius="md"
          >
            {chip("Draft")}
            {chip("Published")}
          </Flex>,
        ],
        ...(
          [
            "card",
            "muted",
            "primary",
            "secondary",
            "accent",
            "success",
            "warning",
            "info",
            "destructive",
          ] as const
        ).map(
          (background) =>
            [
              `Surface · ${background}`,
              <Flex
                background={background}
                key={`Surface · ${background}`}
                padding="md"
                radius="md"
                shadow="sm"
              >
                Project status
              </Flex>,
            ] as const,
        ),
      ]}
    />
  ),
};
