// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FolderStack, type FolderStackEntry } from "./FolderStack";

const entries: FolderStackEntry[] = [
  { content: <p>Sign designs body</p>, id: "signs", metadata: "May 2025", title: "Sign designs" },
  {
    content: <p>Reading room body</p>,
    id: "reading",
    metadata: "June 2025",
    title: "Reading room plans",
  },
  { content: <p>Samples body</p>, id: "samples", title: "Material samples" },
];

describe("FolderStack", () => {
  afterEach(cleanup);

  it("opens the first folder by default and hides the others", () => {
    render(<FolderStack entries={entries} label="Folders" resetLabel="Reset order" />);

    expect(screen.getByText("Sign designs body")).toBeTruthy();
    expect(screen.queryByText("Reading room body")).toBeNull();
    expect(screen.getByRole("button", { name: /Sign designs/ }).getAttribute("aria-expanded")).toBe(
      "true",
    );
  });

  it("switches to another folder and resets to the original order", () => {
    render(<FolderStack entries={entries} label="Folders" resetLabel="Reset order" />);

    fireEvent.click(screen.getByRole("button", { name: /Reading room plans/ }));
    expect(screen.getByText("Reading room body")).toBeTruthy();
    expect(screen.queryByText("Sign designs body")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Reset order" }));
    expect(screen.getByText("Sign designs body")).toBeTruthy();
  });

  it("shows the chosen folder's sheet below the tabs in horizontal layout", () => {
    const { container } = render(
      <FolderStack
        direction="horizontal"
        entries={entries}
        label="Folders"
        resetLabel="Reset order"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Material samples" }));

    const sheet = screen.getByText("Samples body").parentElement;
    expect(sheet?.textContent).toContain("Material samples");
    expect(sheet?.textContent).not.toContain("May 2025");
    fireEvent.click(screen.getByRole("button", { name: /Reading room plans/ }));
    expect(sheet?.textContent).toContain("June 2025");
    expect(container.querySelector('[data-direction="horizontal"]')).toBeTruthy();
  });

  it("renders nothing without entries", () => {
    const { container } = render(<FolderStack entries={[]} label="Folders" resetLabel="Reset" />);

    expect(container.firstChild).toBeNull();
  });
});
