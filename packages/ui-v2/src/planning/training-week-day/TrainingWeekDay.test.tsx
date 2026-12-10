// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TrainingWeekDay } from "./TrainingWeekDay";

describe("TrainingWeekDay", () => {
  afterEach(cleanup);

  it("shows the weekday, date and plan in the wide size and reports clicks", () => {
    const onClick = vi.fn();
    render(<TrainingWeekDay date="8" onClick={onClick} plan="Leg day" weekday="Tue" />);
    const day = screen.getByRole("button", { name: /Tue.*8.*Leg day/ });
    expect(day.getAttribute("aria-pressed")).toBe("false");
    expect(day.getAttribute("data-size")).toBe("wide");
    fireEvent.click(day);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("uses the primary fill when selected and hides the plan in the compact size", () => {
    render(<TrainingWeekDay date="8" plan="Leg day" selected size="compact" weekday="Tue" />);
    const day = screen.getByRole("button", { name: /Tue.*8/ });
    expect(day.getAttribute("aria-pressed")).toBe("true");
    expect(day.className).toContain("bg-primary");
    expect(screen.queryByText("Leg day")).toBeNull();
  });
});
