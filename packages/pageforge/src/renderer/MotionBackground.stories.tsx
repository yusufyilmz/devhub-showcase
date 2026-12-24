import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { id } from "../__mocks__/fixtures";
import { motionLayouts } from "../catalog/sections/motion-layouts";
import { ComposedSection } from "./ComposedSection";

function hero(name: string, withPoster = false) {
  const layouts = motionLayouts(
    withPoster ? [{ bytes: 42, id: id(1), label: "Dawn", status: "approved" }] : [],
  );
  const entry = layouts.find((candidate) => candidate.kind === name);
  if (!entry) throw new Error("Missing hero");
  return entry.draft;
}

const meta = {
  args: {
    assetUrl: () => "/examples/atlas-interface.svg",
    hrefForPage: () => undefined,
    section: hero("Video hero"),
    width: "contained",
  },
  component: ComposedSection,
  id: "pageforge-editor-motion-background",
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="@container/placement min-w-0">
      <ComposedSection {...args} />
    </div>
  ),
  title: "PageForge/Preview/Motion Background",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Video: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvasElement.querySelector("video")).toBeNull();
    const button = canvas.getByRole("button", { name: "Play background" });
    await expect(button.closest('[aria-hidden="true"]')).toBeNull();
    await userEvent.click(button);
    const video = canvasElement.querySelector("video");
    if (!video) throw new Error("Missing player");
    await waitFor(() => expect(video.currentTime).toBeGreaterThan(0), { timeout: 6000 });
    await expect(video.muted).toBe(true);
    await expect(video.loop).toBe(true);
    await expect(video).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Pause background" }));
    await waitFor(() => expect(video.paused).toBe(true));
    await expect(video).not.toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Design for public life" })).toBeVisible();
  },
};

export const AnimatedImage: Story = {
  args: { section: hero("GIF hero", true) },
  globals: { mode: "dark", theme: "bloom" },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const selector = 'img[src="/artwork/motion/tides.gif"]';
    await expect(canvasElement.querySelector(selector)).toBeNull();
    const control = canvas.getByRole("button", { name: "Play background" });
    control.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(
      () =>
        expect(
          canvasElement.querySelector<HTMLImageElement>(selector)?.naturalWidth,
        ).toBeGreaterThan(0),
      { timeout: 6000 },
    );
    await expect(canvas.getByRole("button", { name: "Pause background" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvasElement.querySelector(selector)).toBeNull();
    await expect(canvasElement.querySelector('[data-slot="motion-poster"]')).toHaveAttribute(
      "src",
      "/examples/atlas-interface.svg",
    );
  },
};

export const StaticPoster: Story = {
  globals: { motion: "reduced" },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByRole("button", { name: "Play background" })).toBeNull();
    await expect(canvasElement.querySelector("video, iframe, img[src$='.gif']")).toBeNull();
    await expect(canvasElement.querySelector('[data-slot="motion-poster"]')).toHaveAttribute(
      "src",
      "/artwork/motion/tides.png",
    );
  },
};
