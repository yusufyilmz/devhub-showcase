import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn } from "storybook/test";

import type { PageForgeSectionDraft } from "@internal/types/page";

import { timeLayouts } from "../../catalog/sections/time-layouts";
import { SectionBuilder } from "./SectionBuilder";

function sample(kind: string) {
  const section = timeLayouts([]).find((entry) => entry.kind === kind)?.draft;
  if (!section) throw new Error("Missing time layout");
  return section;
}

const countdown = sample("Countdown hero");
const meta = {
  args: {
    assets: [],
    assetUrl: () => "",
    insertBelow: fn(),
    openBlock: fn(),
    panel: "content",
    preview: fn(),
    revision: 1,
    section: countdown,
    selected: countdown.document.content[0]?.id,
    setPanel: fn(),
  },
  component: SectionBuilder,
  id: "pageforge-editor-time-fields",
  render: function Editor(args) {
    const [current, update] = useState(args.section);
    return (
      <SectionBuilder
        {...args}
        preview={(next) => {
          update(next);
          args.preview(next);
        }}
        section={current}
      />
    );
  },
} satisfies Meta<typeof SectionBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;

function saved(preview: typeof meta.args.preview) {
  const section = preview.mock.calls.at(-1)?.[0] as PageForgeSectionDraft;
  return section.document.content[0];
}

export const EditCountdown: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const timeZone = canvas.getByLabelText("Display time zone");
    await userEvent.clear(timeZone);
    await userEvent.type(timeZone, "Moon/Base");
    await expect(canvas.getByRole("alert")).toBeVisible();
    await expect(args.preview).not.toHaveBeenCalled();
    await userEvent.clear(timeZone);
    await userEvent.type(timeZone, "UTC");
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
    const message = canvas.getByLabelText("Completion message");
    await userEvent.clear(message);
    await userEvent.type(message, "We are open");
    await expect(saved(args.preview)).toMatchObject({
      countdown: { completion: "We are open", target: "2030-04-23T17:00:00Z", timeZone: "UTC" },
    });
    await userEvent.click(canvas.getByRole("button", { name: "Remove countdown" }));
    await expect(saved(args.preview)).not.toHaveProperty("countdown");
    await userEvent.click(canvas.getByRole("button", { name: "Add countdown" }));
    await expect(saved(args.preview)).toHaveProperty("countdown.timeZone", "UTC");
    const target = canvas.getByLabelText("Target date and time in UTC");
    await fireEvent.change(target, { target: { value: "2031-04-04T16:30" } });
    await expect(saved(args.preview)).toHaveProperty("countdown.target", "2031-04-04T16:30:00Z");
    await fireEvent.change(target, { target: { value: "2031-04-04T16:30:27" } });
    await expect(saved(args.preview)).toHaveProperty("countdown.target", "2031-04-04T16:30:27Z");
  },
};

const milestones = sample("Current milestone");
const group = milestones.document.content[0];
if (group?.kind !== "group") throw new Error("Missing milestones");
export const MoveCurrentMarker: Story = {
  args: { section: milestones, selected: group.children[0]?.id },
  play: async ({ args, canvas, userEvent }) => {
    const marker = canvas.getByRole("switch", { name: "Current milestone" });
    marker.focus();
    await userEvent.keyboard(" ");
    await expect(marker).toBeChecked();
    const next = saved(args.preview);
    if (next?.kind !== "group") throw new Error("Lost milestones");
    await expect(next.children.filter((item) => item.kind === "card" && item.current)).toEqual([
      expect.objectContaining({ title: "Discovery" }),
    ]);
    await userEvent.keyboard(" ");
    await expect(marker).not.toBeChecked();
  },
};
