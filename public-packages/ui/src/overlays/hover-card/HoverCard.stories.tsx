import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./HoverCard";

const meta = {
  args: {
    children: "Designer and maintainer of the component library.",
    side: "top",
    width: "default",
  },
  component: HoverCardContent,
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <HoverCard closeDelay={0} openDelay={0}>
          <HoverCardTrigger asChild>
            <Button variant="outline">Mina Chen</Button>
          </HoverCardTrigger>
          <Story />
        </HoverCard>
      ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Overlays/Hover Card",
} satisfies Meta<typeof HoverCardContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-lg">
      <HoverCard defaultOpen>
        <HoverCardTrigger asChild>
          <Button variant="outline">Top</Button>
        </HoverCardTrigger>
        <HoverCardContent {...args} side="top" />
      </HoverCard>
      <HoverCard defaultOpen>
        <HoverCardTrigger asChild>
          <Button variant="outline">Bottom</Button>
        </HoverCardTrigger>
        <HoverCardContent {...args} side="bottom" />
      </HoverCard>
      <HoverCard defaultOpen>
        <HoverCardTrigger asChild>
          <Button variant="outline">Wide</Button>
        </HoverCardTrigger>
        <HoverCardContent {...args} side="top" width="wide" />
      </HoverCard>
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByRole("button", { name: "Mina Chen" }));
    const card = await within(document.body).findByText(/Designer and maintainer/);
    await waitFor(() => expect(card).toBeVisible());
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Mina Chen" }));
    await waitFor(async () =>
      expect(await within(document.body).findByText(/Designer and maintainer/)).toBeVisible(),
    );
  },
};

export const AllVariants: Story = {
  parameters: { variantGallery: true },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Top", "top", "default"],
          ["Bottom", "bottom", "default"],
          ["Left", "left", "default"],
          ["Right", "right", "default"],
          ["Wide", "bottom", "wide"],
        ] as const
      ).map(([label, side, width]) => [
        label,
        <HoverCard closeDelay={0} key={label} openDelay={0}>
          <HoverCardTrigger asChild>
            <Button variant="outline">{`Mina Chen · ${label}`}</Button>
          </HoverCardTrigger>
          <HoverCardContent {...args} side={side} width={width} />
        </HoverCard>,
      ])}
    />
  ),
};
