import type { Meta, StoryObj } from "@storybook/react-vite";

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
  title: "UI v2/Typography/Typography",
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
