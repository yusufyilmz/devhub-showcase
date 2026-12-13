import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  title: "UI/Collections/Logo Cloud",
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

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Text logos", <LogoCloud key="text-logos" label="Text logos" logos={names} />],
        [
          "Linked logos",
          <LogoCloud key="linked-logos" label="Linked logos" logos={Linked.args?.logos ?? names} />,
        ],
        [
          "Image and text logos",
          <LogoCloud
            key="image-and-text-logos"
            label="Image and text logos"
            logos={Image.args?.logos ?? names}
          />,
        ],
      ]}
      wide
    />
  ),
};
