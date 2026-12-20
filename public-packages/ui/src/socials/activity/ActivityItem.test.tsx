// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ActivityItem } from "./ActivityItem";

describe("ActivityItem", () => {
  afterEach(cleanup);

  it("announces unread items with a visible marker and a screen-reader label", () => {
    const { container } = render(<ActivityItem time="Just now" title="Alex shared an update" />);
    expect(screen.getByText("Unread")).toBeTruthy();
    expect(container.querySelector('[data-slot="activity-item-marker"]')).not.toBeNull();
    expect(container.querySelector('[data-slot="activity-item"]')?.getAttribute("data-state")).toBe(
      "unread",
    );
  });

  it("drops the unread marker and label once read", () => {
    const { container } = render(
      <ActivityItem state="read" time="2h ago" title="Alex shared an update" />,
    );
    expect(screen.queryByText("Unread")).toBeNull();
    expect(container.querySelector('[data-slot="activity-item-marker"]')).toBeNull();
  });

  it("renders a button and calls onClick when it is given a handler", () => {
    const onClick = vi.fn();
    render(<ActivityItem onClick={onClick} time="Just now" title="Open me" />);
    const button = screen.getByRole("button", { name: /Open me/ });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders a static row without a button when there is no handler", () => {
    render(<ActivityItem time="Just now" title="Static row" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Static row")).toBeTruthy();
  });
});
