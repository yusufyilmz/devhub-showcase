// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FAQList } from "./index";

describe("FAQList", () => {
  afterEach(cleanup);

  it("discloses each supplied answer independently and closes on Escape", () => {
    render(
      <FAQList
        items={[
          { answer: "Arrange a pickup.", question: "Can I collect my lot?" },
          { answer: <a href="/bids">Read the guide</a>, question: "How do I bid?" },
        ]}
      />,
    );
    const bid = screen.getByRole("button", { name: /How do I bid/ });
    fireEvent.click(bid);
    expect(bid.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Read the guide" })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /collect my lot/ }).getAttribute("aria-expanded"),
    ).toBe("false");
    fireEvent.keyDown(bid, { key: "Escape" });
    expect(bid.getAttribute("aria-expanded")).toBe("false");
  });
});
