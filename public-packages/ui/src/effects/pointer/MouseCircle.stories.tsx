import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { MouseCircle } from "./MouseCircle";

function Example({ width = 560 }: { width?: number }) {
  return (
    <div style={{ maxWidth: width, padding: 24, width: "100%" }}>
      <div className="min-h-48">
        <MouseCircle />
        <p>Move your pointer across the canvas.</p>
      </div>
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI/Effects/Pointer/Mouse Circle",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };

const glow = (canvasElement: HTMLElement) =>
  canvasElement.querySelector('[data-slot="mouse-circle"]') as HTMLElement;

/** The host's default or the visitor's choice sets the attribute on an ancestor. */
function Allowed({ value }: { value: "0" | "1" }) {
  return (
    <div data-effect-allow-pointer-effects={value}>
      <Example />
    </div>
  );
}

export const PointerEffectsOff: Story = {
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(glow(canvasElement)).filter).toBe("opacity(0)");
  },
  render: () => <Allowed value="0" />,
};

export const PointerEffectsOn: Story = {
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(glow(canvasElement)).filter).toBe("opacity(1)");
  },
  render: () => <Allowed value="1" />,
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Narrow, Wide }} />,
};
