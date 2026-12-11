import type { Meta, StoryObj } from "@storybook/react-vite";

import { LogoCloud } from "./LogoCloud";

const names = [
  { name: "Studio" },
  { name: "Atlas" },
  { name: "Ridgeline" },
  { name: "Orbit" },
  { name: "Forma" },
  { name: "Aster" },
];

const mark =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><text x="10" y="28" font-size="22">Fictional</text></svg>',
  );

const meta = {
  args: { logos: names },
  component: LogoCloud,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Displays/Logo Cloud",
} satisfies Meta<typeof LogoCloud>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Linked: Story = {
  args: {
    logos: names.map((logo) => ({ ...logo, href: "https://example.com" })),
  },
};

export const Image: Story = {
  args: { logos: [{ alt: "Fictional studio logo", src: mark }, ...names.slice(1, 4)] },
};

export const Empty: Story = { args: { logos: [] } };
