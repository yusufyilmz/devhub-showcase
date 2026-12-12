import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { cardStoryImages } from "../../storybook/card-story-images";
import { GalleryLightbox } from "./GalleryLightbox";

const items = [
  {
    // biome-ignore lint/performance/noImgElement: The fixture is a local data URL.
    content: <img alt="Blue hills" src={cardStoryImages.morning} />,
    id: "morning",
    thumbnail: "1",
    title: "First light",
  },
  {
    // biome-ignore lint/performance/noImgElement: The fixture is a local data URL.
    content: <img alt="Purple hills" src={cardStoryImages.evening} />,
    id: "evening",
    thumbnail: "2",
    title: "Last light",
  },
];

const meta = {
  args: { index: null, items, onIndexChange: () => undefined },
  component: GalleryLightbox,
  parameters: { layout: "centered" },
  render: function Gallery(args) {
    const [index, setIndex] = useState(args.index);
    return (
      <GalleryLightbox
        {...args}
        index={index}
        onIndexChange={setIndex}
        trigger={<Button>Open gallery</Button>}
      />
    );
  },
  tags: ["autodocs"],
  title: "UI Old/Overlays/Gallery Lightbox",
} satisfies Meta<typeof GalleryLightbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const StartsOpen: Story = { args: { index: 0 } };
export const SingleItem: Story = { args: { items: items.slice(0, 1) } };
export const StartsWithSingleItem: Story = { args: { index: 0, items: items.slice(0, 1) } };

export const KeyboardNavigation: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open gallery" });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    await expect(body.getByRole("dialog", { name: "First light" })).toBeVisible();
    await userEvent.keyboard("{ArrowRight}");
    const last = body.getByRole("dialog", { name: "Last light" });
    await expect(within(last).getByRole("button", { name: "Next item" })).toBeDisabled();
    await userEvent.keyboard("{ArrowLeft}");
    const first = body.getByRole("dialog", { name: "First light" });
    await expect(within(first).getByRole("button", { name: "Previous item" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const ExternalTrigger: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Preview gallery" });
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: function ExternalGallery(args) {
    const [index, setIndex] = useState(args.index);
    return (
      <>
        <Button onClick={() => setIndex(0)}>Preview gallery</Button>
        <GalleryLightbox {...args} index={index} onIndexChange={setIndex} />
      </>
    );
  },
};
