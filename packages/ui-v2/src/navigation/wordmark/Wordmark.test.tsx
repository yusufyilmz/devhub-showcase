// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Wordmark } from "./Wordmark";

describe("Wordmark", () => {
  afterEach(cleanup);

  it("reads as the initials and sets its size on the root", () => {
    const { container } = render(<Wordmark initials="ST" size="lg" />);
    const root = container.querySelector("[data-slot='wordmark']");
    expect(root?.textContent).toBe("ST.");
    expect(root?.getAttribute("data-size")).toBe("lg");
  });
});
