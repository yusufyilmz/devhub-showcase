import type { Meta, StoryObj } from "@storybook/react-vite";

import { Card } from "./Card";

const meta = {
  args: {
    children: "Summarize the decisions and outcomes you want readers to take away.",
    description: "A short overview of the challenge and approach.",
    title: "Project case study",
  },
  component: Card,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/Card",
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Elevated: Story = { args: { type: "elevated" } };
export const Glass: Story = { args: { type: "glass" } };
export const Gradient: Story = { args: { type: "gradient" } };
export const Subtle: Story = { args: { type: "subtle" } };
export const Ghost: Story = { args: { type: "ghost" } };
export const Outline: Story = { args: { type: "outline" } };
export const Plain: Story = { args: { layout: "plain" } };
export const WithoutDescription: Story = { args: { showDescription: false } };
export const Appearance: Story = { args: { appearance: "header" } };
export const Accent: Story = { args: { accent: "top" } };
export const Pattern: Story = { args: { pattern: "dots" } };
export const Backdrop: Story = { args: { backdrop: "accent" } };
export const Spotlight: Story = { args: { spotlight: "primary" } };
export const HoverEffect: Story = { args: { hoverEffect: "glow-and-tilt" } };
export const Motion: Story = { args: { motion: "float" } };
export const Shimmer: Story = { args: { backdrop: "accent", shimmer: true } };
