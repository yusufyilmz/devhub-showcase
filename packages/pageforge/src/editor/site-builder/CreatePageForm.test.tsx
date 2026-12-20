// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CreatePageForm } from "./CreatePageForm";

const requestId = "10000000-0000-4000-8000-000000000003";
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

describe("CreatePageForm", () => {
  afterEach(cleanup);

  it("keeps the selected layout and ordered variants through back, failure and retry", async () => {
    const action = vi.fn(async (_previous: unknown, form: FormData) => ({
      error: "capacity",
      title: String(form.get("title")),
    }));
    render(
      <CreatePageForm
        action={action}
        back="/studio"
        locale="en"
        requestId={requestId}
        siteTitle="Olive Kitchen"
      />,
    );
    const title = screen.getByRole<HTMLInputElement>("textbox", { name: "Page title" });
    fireEvent.change(title, { target: { value: "About" } });
    click("Split");
    click("Choose sections");
    click("Hero");
    click("Service list");
    click("Contact");
    click("Move Service list up");
    click("Remove Contact");
    click("Back to layout");
    expect(screen.getByRole("button", { name: "Split" }).getAttribute("aria-pressed")).toBe("true");
    expect(action).not.toHaveBeenCalled();
    click("Create page");
    expect((await screen.findByRole("alert")).textContent).toContain("plan limit");
    expect(title.value).toBe("About");
    click("Create page");
    await waitFor(() => expect(action).toHaveBeenCalledTimes(2));
    for (const [, form] of action.mock.calls) {
      expect(form.get("requestId")).toBe(requestId);
      expect(form.get("layout")).toBe("split");
      expect(form.getAll("section")).toEqual(["Service list", "Hero"]);
    }
  });

  it("can skip the optional sections and leave the chosen split empty", async () => {
    const action = vi.fn(async (_previous: unknown, _form: FormData) => ({ title: "News" }));
    render(<CreatePageForm action={action} back="/studio" locale="en" requestId={requestId} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Page title" }), {
      target: { value: "News" },
    });
    click("Simple page");
    click("Split");
    click("Choose sections");
    click("Skip for now");
    click("Create page");
    await waitFor(() => expect(action).toHaveBeenCalledOnce());
    expect(action.mock.calls[0]?.[1].get("layout")).toBe("split");
    expect(action.mock.calls[0]?.[1].getAll("section")).toEqual([]);
  });
});
