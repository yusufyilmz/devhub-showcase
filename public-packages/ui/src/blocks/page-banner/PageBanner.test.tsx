// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PageBanner } from "./index";

describe("PageBanner", () => {
  afterEach(cleanup);

  it("keeps the save status at the bottom of the banner card", () => {
    render(
      <PageBanner description="Review draft changes." eyebrow="Editor" title="Edit portfolio">
        <div role="status">All changes saved | Revision 2</div>
      </PageBanner>,
    );
    const card = screen
      .getByRole("heading", { level: 1, name: "Edit portfolio" })
      .closest('[data-slot="card"]');
    expect(card?.lastElementChild).toBe(screen.getByRole("status"));
  });
});
