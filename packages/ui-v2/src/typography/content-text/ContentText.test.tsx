// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ContentText } from "@shared/ui-v2/content-text";

describe("ContentText", () => {
  afterEach(cleanup);

  it("preserves reading order and removes optional paragraphs when hidden", () => {
    const { rerender } = render(
      <ContentText body="Research" closing="Next steps" title="Approach" />,
    );
    expect(screen.getAllByRole("paragraph").map((node) => node.textContent)).toEqual([
      "Approach",
      "Research",
      "Next steps",
    ]);

    rerender(<ContentText body="Research" />);
    expect(screen.getAllByRole("paragraph")).toHaveLength(1);
    expect(screen.getByRole("paragraph").textContent).toBe("Research");
  });
});
