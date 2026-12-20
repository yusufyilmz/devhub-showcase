// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { LocationMap } from "./LocationMap";

describe("LocationMap", () => {
  afterEach(cleanup);

  it("renders nothing for coordinates outside the valid range", () => {
    const { container } = render(<LocationMap latitude={120} longitude={2} title="Nowhere" />);

    expect(container.firstChild).toBeNull();
  });

  it("does not request the embed until the visitor loads the map", () => {
    const { container } = render(
      <LocationMap latitude={41.39} longitude={2.17} title="Barcelona, Spain" />,
    );

    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByRole("button", { name: "Load location map" })).toBeTruthy();
  });

  it("mounts the embed with a marker after the visitor loads it", () => {
    const { container } = render(
      <LocationMap latitude={41.39} longitude={2.17} title="Barcelona, Spain" />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Load location map" }));

    const frame = container.querySelector("iframe");
    expect(frame?.getAttribute("src")).toContain("marker=41.39,2.17");
    expect(frame?.getAttribute("title")).toBe("Barcelona, Spain");
  });

  it("announces loading and removes the fallback once the frame is ready", () => {
    render(<LocationMap latitude={41.39} longitude={2.17} title="Barcelona, Spain" />);
    fireEvent.click(screen.getByRole("button", { name: "Load location map" }));

    expect(screen.getByRole("status").textContent).toBe("Loading map…");
    fireEvent.load(screen.getByTitle("Barcelona, Spain"));
    expect(screen.queryByText("Loading map…")).toBeNull();
  });

  it("links to the full map on OpenStreetMap", () => {
    render(<LocationMap latitude={41.39} longitude={2.17} title="Barcelona, Spain" />);

    expect(
      screen.getByRole("link", { name: "View location on OpenStreetMap" }).getAttribute("href"),
    ).toBe("https://www.openstreetmap.org/?mlat=41.39&mlon=2.17#map=16/41.39/2.17");
  });
});
