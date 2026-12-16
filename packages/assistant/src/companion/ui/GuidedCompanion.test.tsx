// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GuidedCompanion } from "./GuidedCompanion";

describe("GuidedCompanion", () => {
  afterEach(cleanup);
  it("loads scoped progress, marks a feature used and keeps its local action", async () => {
    const feature = { group: "Build", id: "layout", message: "Try a layout", title: "Layout" };
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        Response.json({ completed: [], features: [feature], scope: "test-owner" }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    const select = vi.fn();
    render(
      <GuidedCompanion
        agent="studio"
        guide={{
          features: [{ ...feature, action: { label: "Choose layout", onSelect: select } }],
          id: "studio",
          progressHref: "/api/companion-progress",
          progressRequest: request,
          title: "Guide",
        }}
        href="/studio/chat"
        label="Studio"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open feature guide" }));
    fireEvent.click(await screen.findByRole("button", { name: "Mark as used" }));
    await screen.findByText("Used");
    expect(request).toHaveBeenLastCalledWith(
      "/api/companion-progress",
      expect.objectContaining({ body: JSON.stringify({ ids: ["layout"] }), method: "POST" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Choose layout" }));
    await waitFor(() => expect(select).toHaveBeenCalledOnce());
  });
});
