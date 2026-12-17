import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import type { PageForgeSectionDraft, PageForgeSectionNode } from "@shared/types/page";

import { SurfaceFields } from "./SurfaceFields";

type Background = PageForgeSectionDraft["document"]["background"];
type Card = Extract<PageForgeSectionNode, { kind: "card" }>["card"];

const meta = {
  args: { kind: "background", write: fn() },
  component: SurfaceFields,
  render: function Editor(args) {
    const [paint, setPaint] = useState<Background>({ gradient: "ocean", surface: "muted" });
    const [card, setCard] = useState<Card>({ motion: "entrance", type: "glass" });
    return (
      <div className="w-full max-w-xs">
        {args.kind === "background" ? (
          <SurfaceFields
            kind="background"
            value={paint}
            write={(v) => {
              setPaint(v);
              args.write(v);
            }}
          />
        ) : (
          <SurfaceFields
            kind="card"
            value={card}
            write={(v) => {
              setCard(v);
              args.write(v);
            }}
          />
        )}
      </div>
    );
  },
} satisfies Meta<typeof SurfaceFields>;
export default meta;
type Story = StoryObj<typeof meta>;
export const BackgroundLayers: Story = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByText("Section background"));
    await userEvent.click(canvas.getByText("Custom gradient"));
    await userEvent.click(canvas.getByRole("combobox", { name: "Type" }));
    await userEvent.click(await menu.findByRole("option", { name: "linear" }));
    await expect(args.write).toHaveBeenLastCalledWith({
      customGradient: { type: "linear" },
      surface: "muted",
    });
    await userEvent.click(await canvas.findByRole("combobox", { name: "Dots" }));
    await userEvent.click(await menu.findByRole("option", { name: "Custom" }));
    const opacity = await canvas.findByRole("spinbutton", { name: "Opacity" });
    await userEvent.type(opacity, "1");
    await expect(args.write).toHaveBeenLastCalledWith({
      customGradient: { type: "linear" },
      dots: { opacity: 1 },
      surface: "muted",
    });
    await userEvent.click(canvas.getByRole("button", { name: "Reset Section background" }));
    await expect(args.write).toHaveBeenLastCalledWith(undefined);
  },
};
export const CardMotion: Story = {
  args: { kind: "card" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText("Card appearance"));
    const field = canvas.getByRole("spinbutton", { name: "Motion delay (ms)" });
    await userEvent.type(field, "200");
    await expect(args.write).toHaveBeenLastCalledWith({
      motion: "entrance",
      motionDelay: 200,
      type: "glass",
    });
    await userEvent.clear(field);
    await expect(args.write).toHaveBeenLastCalledWith({ motion: "entrance", type: "glass" });
  },
};
