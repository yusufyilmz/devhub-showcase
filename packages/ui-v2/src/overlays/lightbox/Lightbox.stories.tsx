// biome-ignore-all lint/performance/noImgElement: Storybook renders the original design fixtures.
import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Lightbox, type LightboxItem } from "./Lightbox";

const fixtures = [
  {
    content: (
      <Scene
        src={
          new URL(
            "../../../../ui/src/sections/introduction-and-identity/hero/artwork/art-photo-peaks.svg?no-inline",
            import.meta.url,
          ).href
        }
      />
    ),
    description: "Alpine silhouettes beneath a quiet sky.",
    id: "night-altitude",
    title: "Night altitude",
  },
  {
    content: <Scene src={new URL("./evening-study.svg?no-inline", import.meta.url).href} />,
    description: "A quiet evening landscape.",
    href: "https://example.com/evening-study",
    id: "evening-study",
    title: "Evening study",
  },
] satisfies [LightboxItem, LightboxItem];

function Scene({ src }: { src: string }) {
  return (
    <picture className="size-full">
      <img alt="" className="size-full object-cover" src={src} />
    </picture>
  );
}

function LightboxDemo({
  items,
  label,
  showImageLabels,
  onIndexChange,
}: {
  items: LightboxItem[];
  label?: string;
  showImageLabels?: boolean;
  onIndexChange?: (index: number | null) => void;
}) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <Lightbox
      index={index}
      items={items}
      label={label}
      onIndexChange={(next) => {
        onIndexChange?.(next);
        setIndex(next);
      }}
      showImageLabels={showImageLabels}
      trigger={<Button variant="outline">Open gallery</Button>}
    />
  );
}

const meta = {
  args: {
    items: fixtures,
    label: "Gallery preview",
    showImageLabels: true,
  },
  parameters: { layout: "fullscreen" },
  render: (args) => <LightboxDemo {...args} />,
  tags: ["autodocs"],
  title: "UI V2/Overlays/Lightbox",
} satisfies Meta<typeof LightboxDemo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SingleItem: Story = {
  args: { items: fixtures.slice(0, 1) },
};

export const NoDialogLabel: Story = {
  args: { label: undefined },
};

export const HiddenImageLabels: Story = {
  args: { showImageLabels: false },
};

export const Interaction: Story = {
  args: { onIndexChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open gallery" });
    const portal = within(document.body);
    await userEvent.click(trigger);
    const dialog = within(await portal.findByRole("dialog", { name: "Night altitude" }));
    await expect(dialog.getByRole("button", { name: "Previous item" })).toBeDisabled();
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(async () => expect(dialog.getByText("01 / 02")).toBeVisible());
    await userEvent.keyboard("{ArrowRight}");
    await expect(dialog.getByText("02 / 02")).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Next item" })).toBeDisabled();
    await expect(dialog.getByRole("link", { name: "Open full page" })).toBeVisible();
    await userEvent.keyboard("{ArrowRight}");
    await expect(args.onIndexChange).toHaveBeenCalledTimes(2);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open gallery" }));
    await waitFor(async () =>
      expect(await within(document.body).findByRole("dialog")).toBeVisible(),
    );
  },
};

export const Mobile: Story = {
  ...Open,
  args: { items: [{ ...fixtures[0], href: "https://example.com/night-altitude" }] },
  globals: { viewport: { isRotated: false, value: "phone" } },
};
