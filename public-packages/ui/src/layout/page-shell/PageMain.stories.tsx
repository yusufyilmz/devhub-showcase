import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { PageMain } from "./PageMain";

const meta = {
  args: {
    children: <p className="rounded-lg border border-border bg-card p-lg">Page content</p>,
    id: "content",
  },
  component: PageMain,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof PageMain>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const column = canvasElement.querySelector<HTMLElement>("#content")!;
    column.focus();
    await expect(column).toHaveFocus();
    await expect(canvas.queryByRole("main")).toBeNull();
  },
};

/** Each width is its own story. */
export const Form: Story = { args: { width: "sm" } };
export const Workspace: Story = { args: { width: "xl" } };
export const Board: Story = { args: { width: "2xl" } };

/** The layer is `fixed`; the transform keeps it inside the preview. */
export const WithBackground: Story = {
  args: { background: { dots: "wide", effect: "aurora" } },
  decorators: [
    (Story) => (
      <div className="isolate min-h-96 translate-z-0">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const layer = canvasElement.querySelector("[data-page-background]");
    await expect(layer).toHaveAttribute("aria-hidden", "true");
    await expect(canvasElement.querySelector("#content")).not.toContainElement(
      layer as HTMLElement,
    );
  },
};

export const AllVariants: StoryObj = {
  render: () => <StoryGallery stories={{ Board, default: meta, Form, Workspace }} />,
};
