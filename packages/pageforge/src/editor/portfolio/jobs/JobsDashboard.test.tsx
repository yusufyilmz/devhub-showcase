// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LocaleProvider } from "@internal/config/i18n/react";

import { JobsDashboard } from "./JobsDashboard";
import { application, match } from "./jobs.fixtures";
import type { JobsData } from "./types";

function mount(
  partial: Partial<JobsData>,
  options: {
    busy?: boolean;
    tab?: "discover" | "applications" | "tracker";
    locale?: "en" | "tr";
  } = {},
) {
  const run = vi.fn().mockResolvedValue(true);
  const data: JobsData = {
    applications: [],
    jobs: [],
    linkedInAlerts: null,
    pushPublicKey: null,
    runs: [],
    searches: [],
    ...partial,
  };
  render(
    <LocaleProvider locale={options.locale ?? "en"}>
      <JobsDashboard
        baseCvUrl="#cv"
        busy={!!options.busy}
        cvUrl={() => "#cv"}
        data={data}
        feedback=""
        initialTab={options.tab ?? "tracker"}
        run={run}
        statuses={["preparing", "opened", "applied", "interview", "rejected", "withdrawn", "offer"]}
      />
    </LocaleProvider>,
  );
  return run;
}

describe("Signed-in job tracker", () => {
  afterEach(cleanup);
  it("counts unique active roles and prioritizes the current application over a saved match", () => {
    const run = mount({
      applications: [
        application("Architect", "applied"),
        application("Engineer", "interview"),
        application("Rejected role", "rejected"),
      ],
      jobs: [
        match("Designer"),
        match("Architect"),
        match("Rejected role"),
        { ...match("Dismissed role"), state: "dismissed" },
      ],
    });
    for (const [lane, title] of [
      ["Saved", "Designer"],
      ["Applied", "Architect"],
      ["Interview", "Engineer"],
    ] as const) {
      const region = screen.getByRole("region", { name: `${lane} 1` });
      expect(within(region).getByRole("heading", { name: title })).toBeTruthy();
      expect(within(region).getByText("River Studio")).toBeTruthy();
    }
    expect(screen.queryByText("Dismissed role")).toBeNull();
    expect(screen.queryByText("Rejected role")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Mark as applied" }));
    expect(run).toHaveBeenCalledWith({ action: "application", id: "Designer", status: "applied" });
    fireEvent.click(screen.getByRole("button", { name: "Mark interview" }));
    expect(run).toHaveBeenCalledWith({
      action: "application",
      id: "Architect",
      status: "interview",
    });
  });
  it("shows all three empty lanes in Turkish", () => {
    mount({}, { locale: "tr" });
    expect(screen.getAllByText("Henüz ilan yok")).toHaveLength(3);
  });
  it("blocks lane mutations during a save", () => {
    mount({ jobs: [match("Writer")] }, { busy: true });
    expect(screen.getByRole("button", { name: "Mark as applied" }).hasAttribute("disabled")).toBe(
      true,
    );
  });
  it("opens a role through its owner action without trusting the URL for navigation", () => {
    const run = mount({ jobs: [match("Designer")] }, { tab: "discover" });
    expect(screen.getByRole("heading", { level: 2, name: "Designer" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Open application site" }));
    expect(run).toHaveBeenCalledExactlyOnceWith({ action: "open", id: "Designer" });
  });
  it("suppresses unsafe research links and application actions for rejected or withdrawn roles", () => {
    mount(
      {
        applications: [application("Architect", "rejected"), application("Engineer", "withdrawn")],
        jobs: [
          match("Unsafe", "javascript:alert(1)"),
          match("Credential", "https://name:pw@example.test"),
          match("Architect"),
          match("Engineer"),
        ],
      },
      { tab: "discover" },
    );
    expect(screen.queryByRole("button", { name: "Open application site" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Original listing" })).toBeNull();
    expect(screen.getByText("Rejected")).toBeTruthy();
    expect(screen.getByText("Withdrawn")).toBeTruthy();
  });
});
