// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { DashboardSection } from "./DashboardSection";

describe("DashboardSection", () => {
  afterEach(cleanup);

  it("uses a metric card only for entries with values and keeps every detail in the list", () => {
    render(
      <DashboardSection
        section={{
          id: "research",
          items: [
            {
              body: "Interviews completed",
              id: "calls",
              period: "May",
              title: "Calls",
              url: "",
              value: "16",
            },
            { body: "Analysis under way", id: "status", title: "Status", url: "" },
          ],
          renderer: "cards",
          title: "Research",
          visible: true,
        }}
      />,
    );

    const card = screen.getByRole("article");
    expect(within(card).getByText("16")).toBeTruthy();
    expect(within(card).getByText("May")).toBeTruthy();
    const list = screen.getByRole("list", { name: "Research" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  });
});
