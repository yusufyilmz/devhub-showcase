// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DesignBuilder } from "./DesignBuilder";
import { journalDesign } from "./DesignBuilder.fixtures.ts";

describe("Collection fields in the design canvas", () => {
  afterEach(cleanup);

  it("uses the current collection for page and section edits without saving projected text", async () => {
    const save = vi.fn().mockResolvedValue({ revision: 3 });
    const view = render(<DesignBuilder {...journalDesign} save={save} />);
    expect(screen.getByText("Summer menu")).toBeTruthy();
    fireEvent.click(screen.getByText("Saturday lunch on the terrace"));
    fireEvent.change(screen.getByRole("textbox", { name: "Heading" }), {
      target: { value: "Journal" },
    });
    expect(screen.getByText("Saturday lunch on the terrace")).toBeTruthy();

    view.rerender(<DesignBuilder {...journalDesign} collections={[]} save={save} />);
    expect(screen.queryByText("Summer menu")).toBeNull();
    expect(screen.getByText("Seasonal menu")).toBeTruthy();
    expect(screen.getByText("Check back soon")).toBeTruthy();
    view.rerender(<DesignBuilder {...journalDesign} save={save} />);

    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    fireEvent.click(screen.getByRole("button", { name: "Save design" }));
    await screen.findByText("All changes saved");
    const [base, revision, body] = save.mock.calls[0] ?? [];
    expect([base, revision]).toEqual([1, 2]);
    expect(JSON.parse(body).sections[0].document).toEqual({
      ...journalDesign.snapshot.page.sections[0]?.document,
      header: { title: "Journal" },
    });
  });
});
