// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StudioHeading } from "./StudioHeading";

describe("StudioHeading", () => {
  afterEach(cleanup);

  it("uses the header as the card surface with the save status at its bottom", () => {
    render(
      <StudioHeading description="Review draft changes." eyebrow="Editor" title="Edit portfolio">
        <div role="status">All changes saved | Revision 2</div>
      </StudioHeading>,
    );

    const card = screen
      .getByRole("heading", { name: "Edit portfolio" })
      .closest('[data-slot="card"]');
    expect(card?.tagName).toBe("HEADER");
    expect(card?.lastElementChild).toBe(screen.getByRole("status"));
  });
});
