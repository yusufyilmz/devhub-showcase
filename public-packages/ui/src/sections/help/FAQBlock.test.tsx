// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FAQBlock } from "./FAQBlock";

const items = [{ content: "Only you, until you publish.", id: "private", title: "Who sees it?" }];

describe("FAQBlock", () => {
  afterEach(cleanup);

  it("names the landing region and offers each answer as a disclosure", () => {
    render(
      <FAQBlock
        accent="answered."
        headingId="questions"
        items={items}
        title="Questions,"
        variant="landing"
      />,
    );
    const region = screen.getByRole("region", { name: /Questions,\s*answered\./ });
    expect(region.dataset.layout).toBe("landing");
    expect(screen.getByRole("heading", { level: 3, name: "Who sees it?" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Who sees it/ })).toBeTruthy();
  });

  it("keeps the standard block on its own layout", () => {
    const { container } = render(
      <FAQBlock headingId="questions" items={items} title="Questions" />,
    );
    expect(container.querySelector("section")?.dataset.layout).toBe("custom");
  });
});
