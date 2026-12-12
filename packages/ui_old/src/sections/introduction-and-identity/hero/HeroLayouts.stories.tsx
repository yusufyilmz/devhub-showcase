// biome-ignore-all lint/performance/noImgElement: This story renders original Figma artwork exported for its variants.
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StudioButton } from "../../../actions/studio-button";
import { HeroLayouts } from "./HeroLayouts";

const subscribe = fn();
const meta = {
  component: HeroLayouts,
  id: "ui-old-sections-introduction-and-identity-hero-layouts",
  parameters: { layout: "fullscreen" },
  title: "UI Old/Sections/Introduction And Identity/Hero/Hero Layouts",
} satisfies Meta<typeof HeroLayouts>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Editorial: Story = {
  args: {
    description:
      "I design calm interfaces for busy products, then build them in React with the same care.",
    facts: [
      { id: "location", label: "Based in", value: "Lisbon" },
      { id: "focus", label: "Focus", value: "Product · Web" },
      { id: "availability", label: "Available", value: "From March" },
    ],
    layout: "editorial",
    title: "Designer who ships the front end.",
  },
};
export const Countdown: Story = {
  args: {
    buttonLabel: "Tell me when",
    counters: [
      { id: "days", label: "days", value: "12" },
      { id: "hours", label: "hours", value: "07" },
      { id: "minutes", label: "minutes", value: "41" },
    ],
    emailLabel: "Email",
    layout: "countdown",
    onSubscribe: subscribe,
    placeholder: "you@example.com",
    title: "A reading lamp that knows when to stop.",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Email" }), "reader@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "Tell me when" }));
    await expect(subscribe).toHaveBeenCalledWith("reader@example.com");
  },
};

export const SplitImage: Story = {
  args: {
    actions: (
      <>
        <StudioButton href="#trial">Start with a trial</StudioButton>
        <StudioButton href="#schedule" variant="outline">
          See the week
        </StudioButton>
      </>
    ),
    artwork: (
      <picture>
        <source
          media="(max-width: 40rem)"
          srcSet={new URL("./artwork/art-trainer-run1.svg?no-inline", import.meta.url).href}
        />
        <img
          alt=""
          src={new URL("./artwork/art-trainer-run.svg?no-inline", import.meta.url).href}
        />
      </picture>
    ),
    description: "Coaching for people who sit too much and want to keep up.",
    layout: "split-image",
    title: "Strong for the things you actually do.",
  },
};
export const Photography: Story = {
  args: {
    artwork: (
      <picture>
        <source
          media="(max-width: 40rem)"
          srcSet={new URL("./artwork/art-photo-peaks1.svg?no-inline", import.meta.url).href}
        />
        <img
          alt=""
          src={new URL("./artwork/art-photo-peaks.svg?no-inline", import.meta.url).href}
        />
      </picture>
    ),
    description: "2025 · 18 photographs",
    layout: "photography",
    title: "Night altitude — a series",
  },
};
