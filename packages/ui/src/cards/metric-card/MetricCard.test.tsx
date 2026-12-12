// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MetricCard } from "./MetricCard";

afterEach(cleanup);

describe("MetricCard", () => {
  it("renders label, value and change", () => {
    render(<MetricCard change="+12.4%" label="Monthly activity" trend="up" value="128" />);
    expect(screen.getByText("Monthly activity")).toBeTruthy();
    expect(screen.getByText("128")).toBeTruthy();
    expect(screen.getByText("+12.4%")).toBeTruthy();
  });

  it("draws the chart only in the regular view", () => {
    const series = [
      { label: "Jan", value: 3 },
      { label: "Feb", value: 6 },
    ];
    const { rerender, container } = render(
      <MetricCard label="Activity" series={series} value="9" />,
    );
    expect(screen.getByRole("img", { name: /Activity: Jan 3, Feb 6/ })).toBeTruthy();
    rerender(<MetricCard label="Activity" series={series} value="9" view="compact" />);
    expect(container.querySelector("[role='img']")).toBeNull();
  });

  it("exposes trend and view as data attributes", () => {
    const { container } = render(
      <MetricCard label="Churn" trend="down" value="4" view="compact" />,
    );
    const card = container.querySelector("[data-slot='metric-card']");
    expect(card?.getAttribute("data-trend")).toBe("down");
    expect(card?.getAttribute("data-view")).toBe("compact");
  });
});
