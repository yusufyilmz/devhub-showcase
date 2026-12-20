import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Typography } from "./Typography";
import type { TypographyProps } from "./types";

const roles = [
  "body1",
  "body2",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "caption",
  "lead",
  "large",
  "small",
  "subtitle1",
  "subtitle2",
  "overline",
  "muted",
  "destructive",
  "success",
  "warning",
  "info",
  "code",
] as const satisfies readonly TypographyProps["variant"][];

const meta = {
  args: { children: "Projects that made things clearer", variant: "body1" },
  argTypes: { variant: { control: "select", options: roles } },
  component: Typography,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Typography/Typography",
} satisfies Meta<typeof Typography>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const AllRoles: Story = {
  render: ({ children }) => (
    <div className="grid gap-sm">
      {roles.map((role) => (
        <Typography key={role} variant={role}>
          {role} · {children}
        </Typography>
      ))}
    </div>
  ),
};

const alignments = ["left", "center", "right", "justify"] as const;
const weights = [
  "thin",
  "light",
  "normal",
  "medium",
  "semibold",
  "bold",
  "extrabold",
  "black",
] as const;
const colors = [
  "default",
  "primary",
  "secondary",
  "accent",
  "card",
  "popover",
  "muted",
  "destructive",
  "success",
  "warning",
  "info",
] as const;
const transforms = ["none", "uppercase", "lowercase", "capitalize"] as const;
const decorations = ["none", "underline", "overline", "line-through"] as const;
const truncations = [
  "none",
  "truncate",
  "truncate-2",
  "truncate-3",
  "truncate-4",
  "truncate-5",
] as const;

const longText =
  "Fictional case studies in research, identity and publishing. Each project starts with the people who will use it, and the details follow from their goals.";

export const Alignment: Story = {
  render: ({ children }) => (
    <div className="grid gap-sm">
      {alignments.map((align) => (
        <Typography align={align} className="rounded-md border border-border p-sm" key={align}>
          {align} · {children}
        </Typography>
      ))}
    </div>
  ),
};

export const Weights: Story = {
  render: ({ children }) => (
    <div className="grid gap-xs">
      {weights.map((weight) => (
        <Typography key={weight} weight={weight}>
          {weight} · {children}
        </Typography>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: ({ children }) => (
    <div className="grid gap-xs">
      {colors.map((color) => (
        <Typography color={color} key={color}>
          {color} · {children}
        </Typography>
      ))}
    </div>
  ),
};

export const Transforms: Story = {
  render: ({ children }) => (
    <div className="grid gap-xs">
      {transforms.map((transform) => (
        <Typography key={transform} transform={transform}>
          {transform} · {children}
        </Typography>
      ))}
    </div>
  ),
};

export const Decorations: Story = {
  render: ({ children }) => (
    <div className="grid gap-xs">
      {decorations.map((decoration) => (
        <Typography decoration={decoration} key={decoration}>
          {decoration} · {children}
        </Typography>
      ))}
    </div>
  ),
};

export const Truncation: Story = {
  render: () => (
    <div className="grid max-w-sm gap-sm">
      {truncations.map((truncate) => (
        <div className="grid gap-xs" key={truncate}>
          <Typography color="muted" variant="caption">
            {truncate}
          </Typography>
          <Typography truncate={truncate}>{longText}</Typography>
        </div>
      ))}
    </div>
  ),
};

export const AsElement: Story = {
  args: { as: "span", children: "Rendered as a span", variant: "h3" },
};

export const AllVariants: Story = {
  render: ({ children }) => (
    <VariantGallery
      variants={roles.map(
        (role) =>
          [
            role,
            <Typography key={role} variant={role}>
              {children}
            </Typography>,
          ] as const,
      )}
      wide
    />
  ),
};
