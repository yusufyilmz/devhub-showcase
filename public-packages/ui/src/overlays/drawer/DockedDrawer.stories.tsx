import { useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { DockedDrawer } from "./DockedDrawer";

function Example({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [selected, select] = useState("Select preview");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex items-start gap-md">
      <Button onClick={() => select("Preview selected")}>{selected}</Button>
      <div className="flex items-start gap-sm">
        <DockedDrawer
          className="rounded-lg border bg-card p-md"
          onDismiss={() => setOpen(false)}
          open={open}
          title="Page options"
          trigger={trigger}
        >
          <p>Click the preview to select it.</p>
        </DockedDrawer>
        <Button aria-expanded={open} onClick={() => setOpen(!open)} ref={trigger}>
          Options
        </Button>
      </div>
    </div>
  );
}
export default {
  component: DockedDrawer,
  render: () => <Example />,
  title: "UI/Overlays/Drawer/Docked Drawer",
} satisfies Meta<typeof DockedDrawer>;
export const Default: StoryObj = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Options" });
    await userEvent.click(trigger);
    await expect(canvas.getByRole("complementary")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: "Select preview" }));
    await expect(canvas.queryByRole("complementary")).toBeNull();
    await expect(canvas.getByRole("button", { name: "Preview selected" })).toHaveFocus();
  },
};
export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        ["Closed", <Example key="closed" />],
        ["Open", <Example defaultOpen key="open" />],
      ]}
      wide
    />
  ),
};
