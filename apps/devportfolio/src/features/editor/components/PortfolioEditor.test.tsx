// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createEmptyProfile } from "@internal/types";

import { PortfolioEditor } from "./PortfolioEditor";

describe("private portfolio editor", () => {
  const initial = {
    id: "alex",
    profile: {
      ...createEmptyProfile({ email: "alex@example.test" }),
      name: "Alex",
      templateChosen: true,
      title: "Designer",
    },
    revision: 2,
    updatedAt: "",
    username: "alex-demo",
  };
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });
  it("binds a mobile preview download to the signed-in portfolio and its saved revision", () => {
    vi.stubGlobal("innerWidth", 390);
    render(
      <PortfolioEditor
        initial={initial}
        lang="en"
        ownerId="owner"
        publicOrigin="https://studio.example.test"
        saveAction={vi.fn()}
        tools={{ history: () => null, pdf: () => null, publish: () => null }}
      />,
    );
    expect(screen.getByRole("textbox", { name: "Full name" })).toHaveProperty("value", "Alex");
    expect(screen.getByRole("button", { name: "Review and publish" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Preview" }));
    fireEvent.click(screen.getByRole("button", { name: "CV" }));
    const link = screen.getByRole("link", { name: "Download saved PDF" });
    expect(link.getAttribute("href")).toBe("/api/cv?profileId=alex&revision=2");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Full name" }), {
      target: { value: "Ari" },
    });
    expect(screen.getByRole("button", { name: "Save changes" })).toHaveProperty("disabled", false);
    fireEvent.click(screen.getByRole("button", { name: "Preview" }));
    fireEvent.click(screen.getByRole("button", { name: "CV" }));
    expect(screen.queryByRole("link", { name: "Download saved PDF" })).toBeNull();
  });
  it("carries unsaved edits into the review guard and prevents publishing on a stale revision", async () => {
    render(
      <PortfolioEditor
        initial={initial}
        lang="en"
        ownerId="owner"
        publicOrigin="https://studio.example.test"
        saveAction={async () => ({ code: "stale", error: "A new version is available", ok: false })}
        tools={{
          history: () => null,
          pdf: () => null,
          publish: ({ dirty }) => (dirty ? "Save before publishing" : "Ready for review"),
        }}
      />,
    );
    const save = screen.getByRole("button", { name: "Save changes" });
    expect(save).toHaveProperty("disabled", true);
    fireEvent.change(screen.getByLabelText(/Professional title/), {
      target: { value: "Developer" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Review and publish" }));
    expect(screen.getByText("Save before publishing")).toBeTruthy();
    fireEvent.click(save);
    expect(await screen.findByText("A new version is available")).toBeTruthy();
    expect(save).toHaveProperty("disabled", true);
  });
});
