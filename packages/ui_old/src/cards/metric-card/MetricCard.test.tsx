import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MetricCard } from "./MetricCard";

const bars = {
  label: "Weekly activity",
  series: [
    { label: "Monday", value: 8 },
    { label: "Tuesday", value: 16 },
  ],
};

describe("MetricCard", () => {
  afterEach(cleanup);

  it("exposes values and a labeled data-driven chart on the regular card", () => {
    render(
      <MetricCard bars={bars} change="+12.4%" label="Monthly activity" trend="up" value="128" />,
    );
    expect(screen.getByText("Monthly activity")).toBeTruthy();
    expect(screen.getByText("128")).toBeTruthy();
    expect(screen.getByText("+12.4%").dataset.variant).toBe("default");
    const chart = screen.getByRole("img", { name: "Weekly activity: Monday 8, Tuesday 16" });
    expect(Array.from(chart.children).map((child) => (child as HTMLElement).style.height)).toEqual([
      "50%",
      "100%",
    ]);
  });

  it("preserves the down trend and hides bars on compact cards", () => {
    render(
      <MetricCard
        bars={bars}
        change="−4.1%"
        label="Monthly activity"
        trend="down"
        value="128"
        view="compact"
      />,
    );
    expect(screen.getByText("−4.1%").dataset.variant).toBe("destructive");
    expect(screen.queryByRole("img")).toBeNull();
  });
});
