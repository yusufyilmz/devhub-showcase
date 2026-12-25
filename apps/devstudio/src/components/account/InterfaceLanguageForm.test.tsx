// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { InterfaceLanguageForm } from "./InterfaceLanguageForm";

describe("Studio language controls", () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(cleanup);

  it("submits the alternate language without a destination or site mutation", async () => {
    const action = vi.fn(async (_previous, form: FormData) => {
      expect([...form.entries()]).toEqual([["locale", "tr"]]);
      return { saved: true };
    });
    render(<InterfaceLanguageForm action={action} compact locale="en" />);
    fireEvent.click(screen.getByRole("button", { name: "Switch interface language to Türkçe" }));
    await waitFor(() => expect(action).toHaveBeenCalledOnce());
    await waitFor(() => expect(screen.getByRole("button").hasAttribute("disabled")).toBe(false));
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("renders a translated retry error when saving fails", async () => {
    const action = vi.fn(async (_previous, form: FormData) => {
      expect([...form.entries()]).toEqual([["locale", "en"]]);
      return { error: "save" } as const;
    });
    render(<InterfaceLanguageForm action={action} locale="tr" />);
    const language = screen.getByRole("combobox", { name: "Arayüz dili" });
    language.focus();
    fireEvent.keyDown(language, { key: "ArrowDown" });
    const turkish = screen.getByRole("option", { name: "Türkçe" });
    const english = screen.getByRole("option", { name: "English" });
    await waitFor(() => expect(document.activeElement).toBe(turkish));
    fireEvent.keyDown(turkish, { key: "ArrowUp" });
    await waitFor(() => expect(document.activeElement).toBe(english));
    fireEvent.keyDown(english, { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Dili kaydet" }));
    expect((await screen.findByRole("alert")).textContent).toBe(
      "Dil kaydedilemedi. Tekrar deneyin.",
    );
    expect(action).toHaveBeenCalledOnce();
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(false);
  });
});
