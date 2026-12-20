// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createEmptyProfile } from "@internal/types";

import { Setup } from "./Setup";

describe("setup review", () => {
  const initial = {
    id: "alex",
    profile: createEmptyProfile({ email: "alex@example.test" }),
    revision: 1,
    updatedAt: "",
    username: "",
  };
  afterEach(() => {
    cleanup();
    sessionStorage.clear();
  });
  it("applies only the reviewed groups and submits once with the layout selected at sign-in", async () => {
    const saveAction = vi
      .fn()
      .mockResolvedValue({ code: "username", error: "Choose another username", ok: false });
    render(
      <Setup
        initial={initial}
        lang="en"
        layout="designer"
        ownerId="owner"
        saveAction={saveAction}
      />,
    );
    const candidate = {
      ...initial.profile,
      about: ["Private notes"],
      cvUrl: "https://example.test/secret",
      experiences: [
        {
          achievements: [],
          company: "Atlas",
          companyUrl: "https://atlas.example.test/",
          end: null,
          id: "job",
          position: "Designer",
          start: "2025-01-01",
        },
      ],
      name: "Blair",
      projects: [
        {
          company: "Atlas",
          description: "A calendar",
          experienceId: "job",
          id: "project",
          name: "Calendar",
          public: true,
          skills: [],
          sourceUrl: null,
          url: "https://calendar.example.test/",
        },
      ],
      publicationVisibility: "password",
      title: "Designer",
    };
    fireEvent.change(screen.getByLabelText("Import a portfolio JSON file"), {
      target: {
        files: [{ name: "sample.json", size: 500, text: async () => JSON.stringify(candidate) }],
      },
    });
    fireEvent.click(await screen.findByRole("button", { name: "About" }));
    expect(screen.getByText(/calendar\.example\.test/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Experience" }));
    fireEvent.click(screen.getByRole("button", { name: "Apply selected details" }));
    expect(screen.getByLabelText("Full name")).toHaveProperty("value", "Blair");
    expect(saveAction).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "blair-demo" } });
    fireEvent.click(screen.getByRole("button", { name: "Save private draft" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(saveAction).toHaveBeenCalledTimes(1);
    const input = saveAction.mock.lastCall?.[0];
    expect(input).toMatchObject({
      id: "alex",
      profile: {
        about: [],
        cvLayout: "editorial",
        cvUrl: "/cv.pdf",
        experiences: [],
        name: "Blair",
        portfolioType: "designer",
        projects: [{ experienceId: null, id: "project", public: false }],
        templateChosen: true,
        title: "Designer",
      },
      revision: 1,
      username: "blair-demo",
    });
    expect(input.profile.publicationVisibility).toBeUndefined();
    expect(input.isPublic).toBeUndefined();
  });
  it("leaves manual fields intact when the import is cancelled or invalid", async () => {
    const saveAction = vi.fn();
    render(<Setup initial={initial} lang="en" ownerId="owner" saveAction={saveAction} />);
    const name = screen.getByLabelText("Full name");
    fireEvent.change(name, { target: { value: "Alex" } });
    const file = screen.getByLabelText("Import a portfolio JSON file");
    const choose = (text: string) =>
      fireEvent.change(file, {
        target: { files: [{ name: "sample.json", size: text.length, text: async () => text }] },
      });
    choose(JSON.stringify({ ...initial.profile, name: "Blair", title: "Designer" }));
    fireEvent.click(await screen.findByRole("button", { name: "Cancel import" }));
    expect(name).toHaveProperty("value", "Alex");
    choose("{}");
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(name).toHaveProperty("value", "Alex");
    expect(saveAction).not.toHaveBeenCalled();
  });
});
