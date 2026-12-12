// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TimelineBody, TimelineHeader, TimelineItem } from "./TimelineItem";

afterEach(cleanup);

describe("TimelineItem", () => {
  it("renders the header and body text", () => {
    render(
      <ol>
        <TimelineItem>
          <TimelineHeader>Today</TimelineHeader>
          <TimelineBody>Your next chapter begins here.</TimelineBody>
        </TimelineItem>
      </ol>,
    );

    expect(screen.getByText("Today")).toBeTruthy();
    expect(screen.getByText("Your next chapter begins here.")).toBeTruthy();
  });

  it("uses the primary marker only for the current event", () => {
    const { container, rerender } = render(
      <ol>
        <TimelineItem current>
          <TimelineHeader>Now</TimelineHeader>
        </TimelineItem>
      </ol>,
    );

    const marker = container.querySelector('span[aria-hidden="true"]');
    expect(marker?.classList.contains("border-primary")).toBe(true);

    rerender(
      <ol>
        <TimelineItem>
          <TimelineHeader>Earlier</TimelineHeader>
        </TimelineItem>
      </ol>,
    );

    const past = container.querySelector('span[aria-hidden="true"]');
    expect(past?.classList.contains("border-border")).toBe(true);
  });
});
