// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { EventList } from "./index";

describe("EventList", () => {
  afterEach(cleanup);

  it("renders a read-only event list with only the supplied public fields", () => {
    const entry = {
      date: "Thu 10",
      id: "supper",
      notes: "Internal notes",
      time: "19:30",
      title: "Seasonal supper",
      venue: "Olive Kitchen",
    };
    const { rerender } = render(<EventList events={[entry]} title="Events on this page" />);
    expect(screen.getByText("19:30 · Olive Kitchen")).toBeTruthy();
    expect(screen.queryByText(entry.notes)).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<EventList emptyLabel="No public events" events={[]} title="Events on this page" />);
    expect(screen.getByText("No public events")).toBeTruthy();
  });
});
