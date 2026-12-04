// @vitest-environment jsdom

import type { ComponentProps } from "react";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { JobsClient } from "./jobs-client";

vi.mock("@shared/assistant/portfolio", () => ({
  JobsDashboard: ({ feedback, run }: { feedback: string; run: (command: object) => void }) => (
    <>
      <button onClick={() => run({ action: "state", id: "job", state: "saved" })} type="button">
        Save job
      </button>
      <p role="status">{feedback}</p>
    </>
  ),
}));

const initial = {} as ComponentProps<typeof JobsClient>["initial"];

describe("Job Hunter action calls", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("saves a job with the supplied action and refreshes the dashboard", async () => {
    const changeAction = vi.fn().mockResolvedValue({ ok: true });
    const request = vi.fn().mockResolvedValue(Response.json(initial));
    vi.stubGlobal("fetch", request);
    render(
      <JobsClient
        changeAction={changeAction}
        importAction={vi.fn()}
        initial={initial}
        initialTab="discover"
        statuses={[]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Save job" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Saved."));
    expect(changeAction).toHaveBeenCalledExactlyOnceWith(
      JSON.stringify({ action: "state", id: "job", state: "saved" }),
    );
    expect(request).toHaveBeenCalledExactlyOnceWith("/api/jobs", { cache: "no-store" });
  });

  it("previews and confirms research through the supplied action", async () => {
    const preview = { duplicates: 0, imported: 0, jobs: [], summary: "Fictional research" };
    const importAction = vi
      .fn()
      .mockResolvedValueOnce(preview)
      .mockResolvedValueOnce({ ...preview, imported: 1 });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation(() => Promise.resolve(Response.json(initial))),
    );
    render(
      <JobsClient
        changeAction={vi.fn()}
        importAction={importAction}
        initial={initial}
        initialTab="discover"
        statuses={[]}
      />,
    );

    fireEvent.change(screen.getByLabelText("ChatGPT report JSON"), { target: { value: "{}" } });
    fireEvent.click(screen.getByRole("button", { name: "Preview report" }));
    fireEvent.click(await screen.findByRole("button", { name: "Confirm import" }));
    await screen.findByText(/Imported 1 jobs/);
    expect(importAction.mock.calls).toEqual([
      ["{}", true],
      ["{}", false],
    ]);
    expect(fetch).toHaveBeenCalledExactlyOnceWith("/api/jobs", { cache: "no-store" });
  });
});
