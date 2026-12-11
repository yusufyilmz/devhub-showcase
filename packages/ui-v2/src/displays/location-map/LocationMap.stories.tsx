import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Map as MapIcon } from "lucide-react";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { LocationMap, LocationMapSurface } from "./LocationMap";

const meta = {
  args: {
    latitude: 41.3874,
    longitude: 2.1686,
    title: "Barcelona, Spain",
  },
  component: LocationMap,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Displays/Location Map",
} satisfies Meta<typeof LocationMap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-md">
      <LocationMap {...args} />
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Load location map" });
    await userEvent.click(button);
    await expect(canvasElement.querySelector("iframe")).not.toBeNull();
  },
  render: (args) => (
    <div className="max-w-md">
      <LocationMap {...args} />
    </div>
  ),
};

export const InvalidCoordinates: Story = {
  args: { latitude: 120, longitude: 2 },
};

export const Narrow: Story = {
  args: { viewLabel: "View map" },
  render: (args) => (
    <div className="w-60">
      <LocationMap {...args} />
    </div>
  ),
};

function LoadingMapExample() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid max-w-[450px] gap-sm">
      <LocationMapSurface
        loadingLabel="Loading map…"
        loadLabel="Load location map"
        onLoadMap={() => setReady(false)}
        status={ready ? "ready" : "loading"}
        title="Barcelona, Spain"
        viewLabel="View map"
        viewUrl="https://www.openstreetmap.org/?mlat=41.3874&mlon=2.1686#map=16/41.3874/2.1686"
      >
        {ready && (
          <div className="grid size-full place-content-center justify-items-center gap-xs text-sm text-muted-foreground">
            <MapIcon aria-hidden="true" className="size-7 text-primary" />
            OpenStreetMap embed
          </div>
        )}
      </LocationMapSurface>
      <Button
        className="w-fit"
        onClick={() => setReady(!ready)}
        size="sm"
        type="button"
        variant="outline"
      >
        {ready ? "Reset preview" : "Simulate ready"}
      </Button>
    </div>
  );
}

export const LoadingReview: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading map");
    await userEvent.click(canvas.getByRole("button", { name: "Simulate ready" }));
    await expect(canvas.getByText("OpenStreetMap embed")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "View map" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset preview" }));
  },
  render: () => <LoadingMapExample />,
};
