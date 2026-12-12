import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { FolderStack, type FolderStackEntry } from "./FolderStack";
import { reviewFolders } from "./FolderStack.examples";

const entries: FolderStackEntry[] = [
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Sign designs for the fictional Atlas studio, approved in May.
      </p>
    ),
    id: "signs",
    metadata: "May 2025",
    title: "Sign designs",
  },
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Reading room plans with seating zones and quiet corners.
      </p>
    ),
    id: "reading",
    metadata: "June 2025",
    title: "Reading room plans",
  },
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Material samples for finishes, textiles and the wood palette.
      </p>
    ),
    id: "samples",
    title: "Material samples",
  },
];

const meta = {
  args: { entries, label: "Project folders", resetLabel: "Reset order" },
  component: FolderStack,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className={args.direction === "horizontal" ? "max-w-[808px]" : "max-w-[560px]"}>
      <FolderStack {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Collections/Folder Stack",
} satisfies Meta<typeof FolderStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const folder = canvas.getByRole("button", { name: /Sign designs/ });
    await expect(getComputedStyle(folder).boxShadow).toContain("0px 2px 4px");
    await expect(folder.getBoundingClientRect().height).toBe(64);
  },
};

export const Horizontal: Story = {
  args: { direction: "horizontal" },
  play: async ({ canvas }) => {
    const active = canvas.getByRole("button", { name: /Sign designs/ });
    const panel = active.ownerDocument.getElementById(active.getAttribute("aria-controls") ?? "");
    if (!panel) throw new Error("Missing active folder sheet");
    await expect(getComputedStyle(panel).boxShadow).toContain("0px 5px 10px");
    await expect(panel).toHaveTextContent("Sign designs");
    await expect(panel).toHaveTextContent("May 2025");
    await expect(panel?.getBoundingClientRect().height).toBeGreaterThanOrEqual(144);
  },
};

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Reading room plans/ }));
    await expect(canvas.getByRole("button", { name: /Reading room plans/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Reset order" }));
  },
};

export const VerticalSecondFolder: Story = {
  play: async ({ canvas, userEvent }) => {
    const folder = canvas.getByRole("button", { name: /Reading room plans/ });
    await userEvent.click(folder);
    await expect(folder).toHaveAttribute("aria-expanded", "true");
  },
};

export const VerticalThirdFolder: Story = {
  play: async ({ canvas, userEvent }) => {
    const folder = canvas.getByRole("button", { name: /Material samples/ });
    await userEvent.click(folder);
    await expect(folder).toHaveAttribute("aria-expanded", "true");
  },
};

export const HorizontalSecondFolder: Story = { ...VerticalSecondFolder, args: Horizontal.args };
export const HorizontalThirdFolder: Story = { ...VerticalThirdFolder, args: Horizontal.args };

export const Entrance: Story = {
  args: { animateIn: true, entries: reviewFolders },
  play: async ({ canvas, userEvent }) => {
    const signs = canvas.getByRole("button", { name: /Sign designs/ });
    await userEvent.click(signs);
    await expect(signs).toHaveAttribute("aria-expanded", "true");
    await waitFor(async () =>
      expect(canvas.getByText("Signage designs for the Atlas studio.")).toBeVisible(),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Reset order" }));
    await expect(
      canvas.getByText("Final plans and notes for the reading room renovation."),
    ).toBeVisible();
  },
};

export const ReducedMotion: Story = {
  ...Entrance,
  globals: { mode: "dark", motion: "reduced" },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Vertical",
          <FolderStack key="vertical" {...meta.args} label="Vertical project folders" />,
        ],
        [
          "Horizontal",
          <FolderStack
            key="horizontal"
            {...meta.args}
            direction="horizontal"
            label="Horizontal project folders"
          />,
        ],
        [
          "Animated entrance",
          <FolderStack
            key="animated-entrance"
            {...meta.args}
            animateIn
            entries={reviewFolders}
            label="Animated project folders"
          />,
        ],
      ]}
      wide
    />
  ),
};
