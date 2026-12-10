import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Lightbox, type LightboxItem } from "./Lightbox";

const fixtures: LightboxItem[] = [
  {
    content: <Scene label="Night altitude" />,
    description: "Alpine silhouettes beneath a quiet sky.",
    id: "night-altitude",
    title: "Night altitude",
  },
  {
    content: <Scene label="Harbour" />,
    description: "Boats rest at the end of a long afternoon.",
    href: "https://example.com/harbour",
    id: "harbour",
    title: "Harbour",
  },
  {
    content: <Scene label="Dunes" />,
    description: "Wind lines the ridge at noon.",
    id: "dunes",
    title: "Dunes",
  },
];

function Scene({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-secondary text-secondary-foreground text-sm">
      {label}
    </div>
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
  title: "UI v2/Overlays/Lightbox",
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Open gallery" }));
    const dialog = await within(document.body).findByRole("dialog", { name: "Night altitude" });
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(within(dialog).getByText("02 / 03")).toBeVisible());
    await userEvent.keyboard("{Escape}");
  },
};
