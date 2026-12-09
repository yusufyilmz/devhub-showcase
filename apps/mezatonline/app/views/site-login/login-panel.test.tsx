import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { LoginPanel } from "./login-panel";

const messages = getMessages("en");

function panel(extra?: { authFailed?: boolean; googleEnabled?: boolean }) {
  return new JSDOM(
    renderToStaticMarkup(
      createElement(LoginPanel, {
        authFailed: extra?.authFailed ?? false,
        backHref: "/en?lot=clock",
        backLabel: messages.signIn.back,
        googleEnabled: extra?.googleEnabled ?? true,
        locale: "en",
        localTestLogin: false,
        lot: "clock",
        messages,
        signIn: async (state) => state,
        signInWithGoogle: async () => {},
        signInWithLocalTest: async () => {},
      }),
    ),
  ).window.document;
}

describe("sign-in panel", () => {
  it("offers Google and email sign-in without public registration or a compliance claim", () => {
    const document = panel();
    const text = document.body.textContent ?? "";
    expect(document.querySelector("h1")?.textContent).toContain("Sign in");
    expect(text).toContain("Continue with Google");
    expect(text).toContain("does not open public registration");
    expect(text).toContain("does not by itself grant bidding permission");
    expect(text).not.toContain("test account");
    expect(text).not.toContain("certified");
    expect(document.querySelector("input[name='email']")?.getAttribute("autocomplete")).toBe(
      "email",
    );
    expect(document.querySelector("input[name='password']")?.getAttribute("autocomplete")).toBe(
      "current-password",
    );
    const aside = document.querySelector("aside");
    expect(aside?.className).toContain("hidden");
    expect(aside?.className).toContain("min-[900px]:grid");
    const controls = [...document.querySelectorAll("button, input:not([type='hidden'])")].map(
      (control) =>
        control.getAttribute("name") ??
        control.getAttribute("aria-label") ??
        control.textContent?.trim(),
    );
    expect(controls.slice(0, 4)).toEqual([
      "Continue with Google",
      "email",
      "password",
      "Show password",
    ]);
  });

  it("keeps the callback error in a reserved live region", () => {
    const document = panel({ authFailed: true });
    const live = document.querySelector("[aria-live='assertive']");
    expect(live?.className).toContain("min-h-12");
    expect(live?.textContent).toContain("Sign-in could not be completed.");
    const formLive = document.querySelector("form [aria-live='polite']");
    expect(formLive?.className).toContain("min-h-12");
  });
});
