import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";

import { id } from "../../__mocks__/fixtures";
import { SurfaceFields } from "./SurfaceFields";

type Background = PageForgeSectionDraft["document"]["background"];
type Card = Extract<PageForgeSectionNode, { kind: "card" }>["card"];

const meta = {
  args: { kind: "background", write: fn() },
  component: SurfaceFields,
  id: "section-builder-surfacefields",
  render: function Editor(args) {
    const [paint, setPaint] = useState<Background>({ gradient: "ocean", surface: "muted" });
    const [card, setCard] = useState<Card>({ motion: "entrance", type: "glass" });
    return (
      <div className="w-full max-w-xs">
        {args.kind === "background" ? (
          <SurfaceFields
            assets={args.assets}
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
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.write).toHaveBeenLastCalledWith({
      customGradient: { type: "linear" },
      surface: "muted",
    });
    await userEvent.click(await canvas.findByRole("combobox", { name: "Dots" }));
    await userEvent.click(await menu.findByRole("option", { name: "Custom" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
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

export const RestoreBackground: Story = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByText("Section background"));
    const visible = canvas.getByRole("combobox", { name: "Show background" });
    await userEvent.click(visible);
    await userEvent.click(await menu.findByRole("option", { name: "Off" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.write).toHaveBeenLastCalledWith({
      enabled: false,
      gradient: "ocean",
      surface: "muted",
    });
    await userEvent.click(visible);
    await userEvent.click(await menu.findByRole("option", { name: "Default" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.write).toHaveBeenLastCalledWith({ gradient: "ocean", surface: "muted" });
    await userEvent.click(canvas.getByText("Custom gradient"));
    await userEvent.click(canvas.getByRole("combobox", { name: "Type" }));
    await userEvent.click(await menu.findByRole("option", { name: "radial" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await userEvent.type(canvas.getByRole("spinbutton", { name: "Gradient width (%)" }), "80");
    await userEvent.click(canvas.getByRole("combobox", { name: "Show gradient" }));
    await userEvent.click(await menu.findByRole("option", { name: "Off" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.write).toHaveBeenLastCalledWith({
      customGradient: { display: false, type: "radial", width: 80 },
      surface: "muted",
    });
  },
};

export const CardPresentation: Story = {
  args: { kind: "card" },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByText("Card appearance"));
    const choice = canvas.getByRole("combobox", { name: "Card content" });
    await userEvent.click(choice);
    await userEvent.click(await menu.findByRole("option", { name: "content" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await userEvent.click(canvas.getByRole("combobox", { name: "Content layout" }));
    await userEvent.click(await menu.findByRole("option", { name: "overlay" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await userEvent.click(canvas.getByRole("combobox", { name: "Overlay" }));
    await userEvent.click(await menu.findByRole("option", { name: "heavy" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.write).toHaveBeenLastCalledWith({
      motion: "entrance",
      presentation: { kind: "content", layout: "overlay", overlay: "heavy" },
      type: "glass",
    });
    await userEvent.click(choice);
    await userEvent.click(await menu.findByRole("option", { name: "text" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.write).toHaveBeenLastCalledWith({
      motion: "entrance",
      presentation: { kind: "text" },
      type: "glass",
    });
    await expect(canvas.queryByRole("combobox", { name: "Overlay" })).toBeNull();
  },
};

export const MotionPoster: Story = {
  args: {
    assets: [
      { bytes: 42, id: id(1), label: "Dawn", status: "approved" },
      { bytes: 42, id: id(2), label: "Withdrawn", status: "revoked" },
    ],
    kind: "background",
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByText("Section background"));
    const choose = async (control: string, name: string) => {
      await userEvent.click(canvas.getByRole("combobox", { name: control }));
      await userEvent.click(await menu.findByRole("option", { name }));
      await waitFor(() =>
        expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
      );
    };
    await choose("Background media", "Video");
    await userEvent.click(canvas.getByRole("combobox", { name: "Poster image" }));
    await expect(menu.queryByRole("option", { name: "Withdrawn" })).toBeNull();
    await userEvent.click(await menu.findByRole("option", { name: "Dawn" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await choose("Background media", "GIF");
    await expect(args.write).toHaveBeenLastCalledWith({
      gradient: "ocean",
      motionMedia: { assetId: id(1), kind: "gif" },
      surface: "muted",
    });
    await choose("Background media", "None");
    await expect(args.write).toHaveBeenLastCalledWith({ gradient: "ocean", surface: "muted" });
    await expect(canvas.queryByRole("combobox", { name: "Poster image" })).toBeNull();
  },
};
