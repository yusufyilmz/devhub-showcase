// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StarterApplyForm, type StarterApplyIssue } from "./starter-apply-form";

describe("StarterApplyForm", () => {
  afterEach(cleanup);

  it.each([
    ["duplicate", /handle is already taken/],
    ["capacity", /plan limit has been reached/],
    ["save", /couldn’t confirm/],
  ] as const)("keeps the form after a %s failure", async (issue, message) => {
    const action =
      vi.fn<(previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>>();
    action.mockResolvedValue(issue);
    render(
      <StarterApplyForm
        action={action}
        pages={[
          { key: "intro", title: "Home" },
          { key: "about", title: "About" },
        ]}
        requestId="10000000-0000-4000-8000-000000000001"
      />,
    );

    const title = screen.getByRole<HTMLInputElement>("textbox", { name: "Site name" });
    const handle = screen.getByRole<HTMLInputElement>("textbox", { name: "Site handle" });
    const home = screen.getByRole<HTMLSelectElement>("combobox", { name: "Homepage" });
    const homePage = screen.getByRole("checkbox", { name: "Home" });
    const aboutPage = screen.getByRole("checkbox", { name: "About" });
    const submit = screen.getByRole<HTMLButtonElement>("button", {
      name: "Create site from template",
    });
    fireEvent.change(title, { target: { value: "Fictional studio" } });
    fireEvent.change(handle, { target: { value: "fixture-studio" } });
    fireEvent.click(homePage);
    fireEvent.change(home, { target: { value: "about" } });
    fireEvent.click(submit);

    expect((await screen.findByRole("alert")).textContent).toMatch(message);
    expect(title.value).toBe("Fictional studio");
    expect(handle.value).toBe("fixture-studio");
    expect(home.value).toBe("about");
    expect(homePage.getAttribute("aria-checked")).toBe("false");
    expect(aboutPage.getAttribute("aria-checked")).toBe("true");
    const [, form] = action.mock.calls[0]!;
    expect(form.getAll("page")).toEqual(["about"]);
    expect(form.get("home")).toBe("about");
    expect(submit.disabled).toBe(false);
  });

  it("leaves optional starter pages unchecked and labeled", () => {
    render(
      <StarterApplyForm
        action={async () => "save"}
        pages={[
          { key: "intro", title: "Home" },
          { key: "writing", optional: true, title: "Writing" },
        ]}
        requestId="10000000-0000-4000-8000-000000000002"
      />,
    );

    expect(screen.getByRole("checkbox", { name: "Home" }).getAttribute("aria-checked")).toBe(
      "true",
    );
    expect(
      screen.getByRole("checkbox", { name: "Writing (optional)" }).getAttribute("aria-checked"),
    ).toBe("false");
  });
});
