import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { AspectRatio } from "./aspect-ratio/aspect-ratio";
import { Divider } from "./divider";
import { Flex } from "./flex";
import { Paper } from "./paper";
import { Separator } from "./separator/separator";

const meta = { title: "UI Old/Layout/Layout Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const MediaGeometry: Story = {
  render: () => (
    <div className="flex flex-wrap gap-md">
      {(
        [
          ["16:9", 16 / 9],
          ["4:3", 4 / 3],
          ["1:1", 1],
        ] as const
      ).map(([label, ratio]) => (
        <div className="w-[240px] max-w-full" key={ratio}>
          <AspectRatio
            className="grid place-items-center rounded-lg border border-border bg-muted"
            ratio={ratio}
          >
            <span>{label}</span>
          </AspectRatio>
        </div>
      ))}
    </div>
  ),
};

export const Rules: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("separator")).not.toBeInTheDocument();
  },
  render: () => (
    <div className="grid w-[240px] max-w-full gap-sm">
      <span>Above</span>
      <Separator />
      <div className="flex h-10 items-center gap-sm">
        <span>Start</span>
        <Separator orientation="vertical" />
        <span>End</span>
      </div>
      <Divider className="my-0" decorative />
    </div>
  ),
};

export const StaticPaper: Story = {
  render: () => (
    <div className="grid w-[240px] max-w-full gap-sm">
      {(["lg", "xl"] as const).flatMap((borderRadius) =>
        [false, true].map((showTitle) => (
          <Paper
            borderRadius={borderRadius}
            enableFade={false}
            enableHover={false}
            key={`${borderRadius}-${showTitle}`}
            showAccent={false}
          >
            {showTitle ? (
              <h3 className="font-semibold">Haftalık planlama ve çalışma alanı</h3>
            ) : null}
            <p className="text-sm">Plan the work and share it with your team.</p>
          </Paper>
        )),
      )}
    </div>
  ),
};

export const AxesAndGaps: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["row", "column"] as const).flatMap((direction) =>
        (["sm", "md", "lg"] as const).map((gap) => (
          <Flex direction={direction} gap={gap} key={`${direction}-${gap}`}>
            <span className="rounded border px-2 py-1">First</span>
            <span className="rounded border px-2 py-1">Second</span>
          </Flex>
        )),
      )}
    </div>
  ),
};
