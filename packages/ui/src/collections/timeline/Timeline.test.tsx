// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TimelineBody, TimelineHeader, TimelineItem } from "../timeline-item";
import { Timeline } from "./Timeline";

afterEach(cleanup);

describe("Timeline", () => {
  it("renders an ordered list of events in the order given", () => {
    const { container } = render(
      <Timeline>
        <TimelineItem current>
          <TimelineHeader>Today</TimelineHeader>
          <TimelineBody>Your next chapter begins here.</TimelineBody>
        </TimelineItem>
        <TimelineItem>
          <TimelineHeader>2024</TimelineHeader>
          <TimelineBody>A fictional milestone.</TimelineBody>
        </TimelineItem>
      </Timeline>,
    );

    expect(container.querySelector("ol")).not.toBeNull();
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0]?.textContent).toContain("Today");
    expect(items[1]?.textContent).toContain("2024");
  });

  it("hides the marker from assistive technology", () => {
    const { container } = render(
      <Timeline>
        <TimelineItem>
          <TimelineHeader>Milestone</TimelineHeader>
        </TimelineItem>
      </Timeline>,
    );

    expect(container.querySelector('span[aria-hidden="true"]')).not.toBeNull();
  });
});
