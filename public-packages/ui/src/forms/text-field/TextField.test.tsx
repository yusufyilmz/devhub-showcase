// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TextField } from "./TextField";

describe("TextField", () => {
  afterEach(cleanup);

  it("links the visible label to the input", () => {
    render(<TextField label="Project name" />);
    expect(screen.getByRole("textbox", { name: "Project name" })).toBeTruthy();
  });

  it("describes the input with the helper text", () => {
    render(<TextField helperText="Choose a unique project name." label="Project name" />);
    const field = screen.getByRole("textbox", { name: "Project name" });
    const description = document.getElementById(field.getAttribute("aria-describedby") ?? "");
    expect(description?.textContent).toBe("Choose a unique project name.");
    expect(field.getAttribute("aria-invalid")).toBeNull();
  });

  it("keeps the form's description when local feedback appears or clears", () => {
    const props = { "aria-describedby": "form-issue", id: "handle", label: "Site handle" };
    const { rerender } = render(<TextField {...props} />);
    const field = screen.getByRole("textbox", { name: "Site handle" });
    expect(field.getAttribute("aria-describedby")).toBe("form-issue");
    rerender(<TextField {...props} error="Already in use." />);
    expect(field.getAttribute("aria-describedby")).toBe("form-issue handle-message");
    rerender(<TextField {...props} />);
    expect(field.getAttribute("aria-describedby")).toBe("form-issue");
  });

  it("shows an error immediately as an alert and replaces the helper text", () => {
    render(
      <TextField
        error="Project name is already in use."
        helperText="Choose a unique project name."
        label="Project name"
      />,
    );
    const field = screen.getByRole("textbox", { name: "Project name" });
    expect(field.getAttribute("aria-invalid")).toBe("true");
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe("Project name is already in use.");
    expect(screen.queryByText("Choose a unique project name.")).toBeNull();
    expect(field.getAttribute("aria-describedby")).toBe(alert.id);
  });

  it("passes required to the control and the label marker", () => {
    render(<TextField label="Project name" required />);
    expect(screen.getByRole("textbox", { name: "Project name" }).hasAttribute("required")).toBe(
      true,
    );
    expect(document.querySelector("[data-slot='label-required']")?.textContent).toBe("*");
  });

  it("is disabled when asked", () => {
    render(<TextField disabled label="Project name" />);
    expect(screen.getByRole("textbox", { name: "Project name" }).hasAttribute("disabled")).toBe(
      true,
    );
  });
});
