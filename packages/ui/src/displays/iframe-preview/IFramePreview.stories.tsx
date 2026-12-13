import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { IFramePreview, IFramePreviewSurface } from "./IFramePreview";

const meta = {
  args: { url: "https://example.com" },
  component: IFramePreview,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-2xl">
      <IFramePreview {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Displays/Iframe Preview",
} satisfies Meta<typeof IFramePreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ZoomedOut: Story = { args: { scale: 0.5 } };

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    const zoom = canvas.getByRole("combobox");
    const frame = zoom.closest('[data-slot="iframe-preview"]');
    if (!frame) throw new Error("Missing preview frame");
    await expect(getComputedStyle(frame).boxShadow).toContain("0px 5px 10px");
    await expect(zoom).toHaveClass("px-sm");
    await userEvent.click(zoom);
    await userEvent.click(await screen.findByRole("option", { name: "50%" }));
    await expect(zoom).toHaveTextContent("50%");
  },
};

export const Invalid: Story = {
  args: { url: "javascript:alert(1)" },
};

function PreviewStatesExample() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [zoom, setZoom] = useState(1);
  return (
    <div className="grid max-w-[640px] gap-sm">
      <IFramePreviewSurface
        onZoomChange={setZoom}
        status={status}
        url="https://example.com"
        zoom={zoom}
      >
        {status === "ready" && (
          <div className="grid size-full place-items-center overflow-hidden p-md">
            <article
              className="grid w-full max-w-[450px] origin-center gap-sm rounded-md border border-border bg-card p-md text-card-foreground"
              style={{ scale: zoom }}
            >
              <p className="border-b border-border pb-xs text-sm font-semibold">my space.</p>
              <p className="font-mono text-xs text-primary">YOUR SITE</p>
              <h2 className="text-xl font-semibold">Build your world</h2>
              <p className="text-sm text-muted-foreground">Tell your story in your own style.</p>
            </article>
          </div>
        )}
      </IFramePreviewSurface>
      <Button
        className="w-fit"
        onClick={() =>
          setStatus(status === "loading" ? "ready" : status === "ready" ? "error" : "loading")
        }
        size="sm"
        type="button"
        variant="outline"
      >
        {status === "loading"
          ? "Simulate ready"
          : status === "ready"
            ? "Simulate error"
            : "Reset preview"}
      </Button>
    </div>
  );
}

export const LoadingReview: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading website");
    await userEvent.click(canvas.getByRole("button", { name: "Simulate ready" }));
    await expect(canvas.getByRole("heading", { name: "Build your world" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Simulate error" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Unable to load this preview.");
    await expect(canvas.getByRole("link", { name: "Open website preview" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset preview" }));
  },
  render: () => <PreviewStatesExample />,
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Default zoom", <IFramePreview key="default-zoom" url="/examples/blog-cover.svg" />],
        [
          "Zoomed out",
          <IFramePreview key="zoomed-out" scale={0.5} url="/examples/blog-cover.svg" />,
        ],
        ["Invalid URL", <IFramePreview key="invalid-url" url="invalid-url" />],
        ["Loading, ready and error", <PreviewStatesExample key="loading-ready-and-error" />],
      ]}
    />
  ),
};
