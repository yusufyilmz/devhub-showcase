// biome-ignore-all lint/performance/noImgElement: This story renders original Figma artwork exported for its variants.
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StudioButton } from "../../../actions/studio-button";
import { TeamLayouts } from "./TeamLayouts";

const meta = {
  component: TeamLayouts,
  id: "ui-old-sections-introduction-identity-team-teamlayouts",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-6244",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Introduction And Identity/Team/Team Layouts",
} satisfies Meta<typeof TeamLayouts>;
export default meta;
type Story = StoryObj<typeof meta>;
const cool = (
  <picture>
    <source
      media="(max-width: 40rem)"
      srcSet={new URL("./artwork/art-portrait-cool1.svg?no-inline", import.meta.url).href}
    />
    <img alt="" src={new URL("./artwork/art-portrait-cool.svg?no-inline", import.meta.url).href} />
  </picture>
);
const warm = (
  <picture>
    <source
      media="(max-width: 40rem)"
      srcSet={new URL("./artwork/art-portrait-warm1.svg?no-inline", import.meta.url).href}
    />
    <img alt="" src={new URL("./artwork/art-portrait-warm.svg?no-inline", import.meta.url).href} />
  </picture>
);
const contributors = [
  <img
    alt=""
    key="cool"
    src={new URL("./artwork/art-portrait-cool2.svg?no-inline", import.meta.url).href}
  />,
  <img
    alt=""
    key="warm"
    src={new URL("./artwork/art-portrait-warm2.svg?no-inline", import.meta.url).href}
  />,
];

export const Speakers: Story = {
  args: {
    layout: "speakers",
    members: [
      { id: "selin", name: "Selin Ata", portrait: cool, role: "Urban researcher" },
      { id: "marco", name: "Marco Reyes", portrait: warm, role: "Product engineer" },
      { id: "ines", name: "Ines Koroma", portrait: cool, role: "Civic designer" },
      { id: "tuna", name: "Tuna Berk", portrait: warm, role: "Landscape architect" },
    ],
    title: "Speakers",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Selin Ata" })).toBeVisible();
  },
};
export const Contributors: Story = {
  args: {
    action: (
      <StudioButton href="#contributing" variant="outline">
        Read the contributing guide
      </StudioButton>
    ),
    layout: "contributors",
    members: Array.from({ length: 9 }, (_, index) => ({
      id: String(index),
      name: `Contributor ${index + 1}`,
      portrait: contributors[index % contributors.length],
    })),
    title: "Contributors",
  },
};
