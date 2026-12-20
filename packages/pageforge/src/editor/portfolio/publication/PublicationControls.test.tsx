// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";

import { PublicationControls } from "./PublicationControls";

describe("explicit saved revision publication", () => {
  afterEach(cleanup);
  it("blocks dirty drafts and requires a separate confirmation", async () => {
    const load = vi.fn().mockResolvedValue({
      currentRevision: 3,
      published: { revision: 1, updated_at: "", username: "old-public-name" },
    });
    const change = vi.fn().mockResolvedValue(undefined);
    const onChanged = vi.fn();
    const props = { change, dirty: true, disabled: false, load, onChanged, profile, revision: 3 };
    const view = render(<PublicationControls {...props} />);
    await screen.findByRole("link", { name: "Open published portfolio ↗" });
    expect(screen.getByRole("link").getAttribute("href")).toBe("/old-public-name");
    expect(
      screen.getByRole("button", { name: "Review publication" }).hasAttribute("disabled"),
    ).toBe(true);
    view.rerender(<PublicationControls {...props} dirty={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Review publication" }));
    expect(screen.getByText("Review website snapshot changes")).toBeTruthy();
    expect(screen.getByText("Review public CV snapshot changes")).toBeTruthy();
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Confirm publication" }));
    await waitFor(() => expect(onChanged).toHaveBeenCalledWith(true));
    expect(change).toHaveBeenCalledWith(true, 3);
  });
  it("uses the public host and published name when editing on another origin", async () => {
    render(
      <PublicationControls
        change={vi.fn()}
        dirty={false}
        disabled={false}
        load={async () => ({
          currentRevision: 3,
          published: { revision: 1, updated_at: "", username: "old-public-name" },
        })}
        onChanged={vi.fn()}
        profile={profile}
        publicOrigin="https://studio.example.test"
        revision={3}
      />,
    );
    const link = await screen.findByRole("link", { name: "Open published portfolio ↗" });
    expect(link.getAttribute("href")).toBe("https://studio.example.test/old-public-name");
  });
  it("invalidates status after conflicts so retry requires a refresh", async () => {
    const load = vi.fn().mockResolvedValue({ currentRevision: 3, published: null });
    const change = vi.fn().mockRejectedValue(new Error("Another revision was saved"));
    render(
      <PublicationControls
        change={change}
        dirty={false}
        disabled={false}
        load={load}
        onChanged={vi.fn()}
        profile={profile}
        revision={3}
      />,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Review publication" }).hasAttribute("disabled"),
      ).toBe(false),
    );
    fireEvent.click(screen.getByRole("button", { name: "Review publication" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm publication" }));
    await screen.findByRole("alert");
    expect(
      screen.getByRole("button", { name: "Review publication" }).hasAttribute("disabled"),
    ).toBe(true);
  });
  it("sends a password only during explicit protected publication review", async () => {
    const change = vi.fn().mockResolvedValue(undefined);
    const load = vi.fn().mockResolvedValue({ currentRevision: 3, published: null });
    render(
      <PublicationControls
        change={change}
        dirty={false}
        disabled={false}
        load={load}
        onChanged={vi.fn()}
        profile={{ ...profile, publicationVisibility: "password" }}
        revision={3}
      />,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Review publication" }).hasAttribute("disabled"),
      ).toBe(false),
    );
    fireEvent.click(screen.getByRole("button", { name: "Review publication" }));
    const field = screen.getByLabelText("Publication password");
    fireEvent.change(field, { target: { value: "short" } });
    expect(
      screen.getByRole("button", { name: "Confirm publication" }).hasAttribute("disabled"),
    ).toBe(true);
    fireEvent.change(field, { target: { value: "fictional-portfolio-password" } });
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Confirm publication" }));
    await waitFor(() =>
      expect(change).toHaveBeenCalledWith(true, 3, "fictional-portfolio-password"),
    );
    // A call to change starts publication. The review closes after status reloads.
    await waitFor(() => expect(screen.queryByLabelText("Publication password")).toBeNull());
  });
});
