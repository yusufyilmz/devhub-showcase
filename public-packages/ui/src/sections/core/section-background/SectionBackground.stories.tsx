import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { SectionBackground } from "./SectionBackground";

const meta = {
  args: {
    children: <p className="relative p-6 text-sm font-medium">Section content</p>,
    className: "h-72 w-full max-w-xl",
  },
  component: SectionBackground,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Background",
} satisfies Meta<typeof SectionBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGradient: Story = {
  args: { gradient: "primary", overlay: "subtle" },
};

export const WithEffect: Story = {
  args: { effect: "aurora", radius: "lg" },
};

export const Presets: Story = {
  parameters: { layout: "padded" },
  play: async ({ canvas }) => {
    const gallery = canvas.getByRole("region", { name: "Background presets" });
    gallery.style.width = "224px";
    try {
      await expect(gallery.scrollWidth).toBeLessThanOrEqual(gallery.clientWidth);
    } finally {
      gallery.style.removeProperty("width");
    }
  },
  render: () => (
    <section
      aria-label="Background presets"
      className="mx-auto grid w-full max-w-64 grid-cols-1 gap-md sm:max-w-[33rem] sm:grid-cols-2"
    >
      {(["transparent", "editorial", "aurora", "grid", "spotlight", "mesh"] as const).map(
        (preset) => (
          <SectionBackground
            className="grid aspect-[9/4] min-w-0 place-items-center"
            key={preset}
            preset={preset}
          >
            <p className="relative font-semibold capitalize">{preset}</p>
          </SectionBackground>
        ),
      )}
    </section>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ Default, default: meta, Presets, WithEffect, WithGradient }} />
  ),
};
