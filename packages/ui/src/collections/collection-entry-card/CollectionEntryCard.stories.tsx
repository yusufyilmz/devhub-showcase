import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Button } from "../../actions/button";
import { Media } from "../../displays/media";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { CollectionEntryCard } from "./CollectionEntryCard";

const editEntry = fn();
const meta = {
  args: {
    actions: (
      <>
        <Button onClick={editEntry} size="sm" variant="outline">
          Edit
        </Button>
        <Button onClick={fn()} size="sm" variant="ghost">
          Open
        </Button>
      </>
    ),
    media: <Media imageUrl="/examples/restaurant-dish.svg" title="Menu artwork" />,
    metadata: "/journal/spring-menu",
    status: "Public",
    title: "A short spring menu",
  },
  component: CollectionEntryCard,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="mx-auto max-w-[27.125rem]">
      <CollectionEntryCard {...args} />
    </div>
  ),
  title: "UI/Collections/Collection Entry Card",
} satisfies Meta<typeof CollectionEntryCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const artwork = canvas.getByRole("img").closest('[data-slot="media"]');
    const frame = artwork?.closest('[data-slot="collection-media"]');
    if (!artwork || !frame) throw new Error("Missing collection cover");
    const card = canvas.getByRole("article");
    const inset = Number.parseFloat(getComputedStyle(card).paddingInlineStart);
    await expect(frame.clientWidth).toBeCloseTo(card.offsetWidth - 2 * inset, 0);
    await expect(getComputedStyle(frame).boxShadow).toContain("5px 10px");
    await expect(getComputedStyle(artwork).borderRadius).toBe(
      getComputedStyle(canvas.getByRole("article")).borderRadius,
    );
    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await expect(editEntry).toHaveBeenCalledOnce();
  },
};
export const TitleOnly: Story = {
  args: { actions: undefined, media: undefined, metadata: undefined, status: undefined },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "With artwork and actions",
          <CollectionEntryCard key="with-artwork-and-actions" {...meta.args} />,
        ],
        ["Title only", <CollectionEntryCard key="title-only" title="Seasonal menu" />],
        ["Elevated", <CollectionEntryCard key="elevated" {...meta.args} elevated />],
        ["Flush artwork", <CollectionEntryCard key="flush-artwork" {...meta.args} flush />],
      ]}
    />
  ),
};
