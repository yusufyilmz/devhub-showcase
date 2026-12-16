// biome-ignore-all lint/performance/noImgElement: Storybook renders the original design fixtures.
import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Lightbox, type LightboxItem } from "./Lightbox";

const fixtures = [
  {
    content: <Scene src="/artwork/landscapes/art-photo-peaks.svg" />,
    description: "Alpine silhouettes beneath a quiet sky.",
    id: "night-altitude",
    title: "Night altitude",
  },
  {
    content: <Scene src="/artwork/landscapes/evening-study.svg" />,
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
  layout,
  label,
  showImageLabels,
  onIndexChange,
  triggerLabel = "Open gallery",
}: {
  items: LightboxItem[];
  layout?: "media" | "preview";
  label?: string;
  showImageLabels?: boolean;
  onIndexChange?: (index: number | null) => void;
  triggerLabel?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <Lightbox
      index={index}
      items={items}
      label={label}
      layout={layout}
      onIndexChange={(next) => {
        onIndexChange?.(next);
        setIndex(next);
      }}
      showImageLabels={showImageLabels}
      trigger={<Button variant="outline">{triggerLabel}</Button>}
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
  title: "UI/Displays/Lightbox",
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
    const panel = portal.getByRole("dialog");
    // A translated half-pixel can expose the panel background along the image edge.
    await expect(getComputedStyle(panel).translate).toBe("none");
    await expect(getComputedStyle(panel).borderWidth).toBe("0px");
    await expect(getComputedStyle(panel).boxShadow).toContain("0px 8px 16px");
    const previous = dialog.getByRole("button", { name: "Previous item" });
    await expect(previous).toBeDisabled();
    await expect(previous.offsetWidth).toBe(48);
    await expect(dialog.getByRole("button", { name: "Close" }).offsetHeight).toBe(48);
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

export const ScrollablePreview: Story = {
  ...Open,
  args: {
    items: fixtures.map((item) => ({
      ...item,
      content: (
        <div className="grid gap-md p-md">
          {item.content}
          <details>
            <summary>About this view</summary>
            {item.description}
          </details>
        </div>
      ),
    })),
    layout: "preview",
  },
};

export const Mobile: Story = {
  ...Open,
  args: { items: [{ ...fixtures[0], href: "https://example.com/night-altitude" }] },
  globals: { viewport: { isRotated: false, value: "phone" } },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Multiple items",
          <LightboxDemo key="multiple-items" {...args} triggerLabel="Open multiple items" />,
        ],
        [
          "Single item",
          <LightboxDemo
            key="single-item"
            {...args}
            items={fixtures.slice(0, 1)}
            triggerLabel="Open one item"
          />,
        ],
        [
          "Without dialog label",
          <LightboxDemo
            key="without-dialog-label"
            {...args}
            label={undefined}
            triggerLabel="Open without dialog label"
          />,
        ],
        [
          "Image labels hidden",
          <LightboxDemo
            key="image-labels-hidden"
            {...args}
            showImageLabels={false}
            triggerLabel="Open with hidden image labels"
          />,
        ],
      ]}
    />
  ),
};
