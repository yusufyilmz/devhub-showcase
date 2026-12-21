// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TransferPortfolio } from "./TransferPortfolio";

describe("TransferPortfolio", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("submits the email and revision only after the manager confirms", async () => {
    const confirmation = vi
      .spyOn(window, "confirm")
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true);
    const transferAction = vi.fn().mockResolvedValue({ ok: true });
    const onTransferred = vi.fn();
    render(
      <TransferPortfolio
        onTransferred={onTransferred}
        revision={7}
        transferAction={transferAction}
      />,
    );
    fireEvent.change(screen.getByRole("textbox", { name: /Owner account email/ }), {
      target: { value: "owner@example.com" },
    });

    const submit = screen.getByRole("button", { name: "Transfer portfolio" });
    fireEvent.click(submit);
    expect(transferAction).not.toHaveBeenCalled();
    fireEvent.click(submit);

    expect(confirmation).toHaveBeenCalledTimes(2);
    expect(transferAction).toHaveBeenCalledWith(
      JSON.stringify({ email: "owner@example.com", revision: 7 }),
    );
    await vi.waitFor(() => expect(onTransferred).toHaveBeenCalledOnce());
  });

  it("announces server rejection and lets the manager try again", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    const transferAction = vi
      .fn()
      .mockResolvedValue({ error: "The recipient already has a portfolio." });
    const onTransferred = vi.fn();
    render(
      <TransferPortfolio
        onTransferred={onTransferred}
        revision={7}
        transferAction={transferAction}
      />,
    );
    fireEvent.change(screen.getByRole("textbox", { name: /Owner account email/ }), {
      target: { value: "owner@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Transfer portfolio" }));

    expect((await screen.findByRole("alert")).textContent).toContain(
      "The recipient already has a portfolio.",
    );
    expect(
      screen.getByRole("button", { name: "Transfer portfolio" }).hasAttribute("disabled"),
    ).toBe(false);
    expect(onTransferred).not.toHaveBeenCalled();
  });
});
