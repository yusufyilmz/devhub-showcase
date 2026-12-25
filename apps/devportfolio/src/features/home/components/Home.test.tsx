// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Navigation } from "../../navigation/components/Navigation";
import { getExample } from "../constants/examples";
import { Home } from "./Home";

/** The home page as its URL shows it: the header slot above the page. */
const homePage = (locale: "en" | "tr") => (
  <>
    <Navigation locale={locale} />
    <Home locale={locale} />
  </>
);

describe("MyDevPortfolio homepage", () => {
  afterEach(cleanup);

  it("offers a private start, sign in, and usable portfolio and PDF examples before login", () => {
    render(homePage("en"));
    const link = (name: string) => screen.getByRole("link", { name }).getAttribute("href");
    expect(link("Create your portfolio")).toBe("/start");
    expect(link("Sign in")).toBe("/login");
    expect(link("Download sample CV")).toBe("/examples/maya-chen/cv.pdf");
    for (const [name, slug] of [
      ["Maya Chen", "maya-chen"],
      ["Avery Morgan", "avery-morgan"],
      ["Alex Rivera", "alex-rivera"],
    ] as const) {
      expect(link(name)).toBe(`/examples/${slug}`);
      expect(getExample(slug)?.profile.name).toBe(name);
    }
    expect(getExample("not-a-fixture")).toBeUndefined();
  });

  it("keeps authored content intact and carries Turkish into sign-in", () => {
    render(homePage("tr"));
    expect(screen.getByRole("link", { name: "Portfolyonu oluştur" }).getAttribute("href")).toBe(
      "/start?lang=tr",
    );
    expect(screen.getByRole("link", { name: "Giriş yap" }).getAttribute("href")).toBe(
      "/login?lang=tr",
    );
    expect(screen.getByRole("link", { name: "Maya Chen" }).getAttribute("href")).toBe(
      "/examples/maya-chen",
    );
  });

  it("types the headline and lets the visitor pause it", () => {
    render(homePage("en"));
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toContain("Your CV., Your projects., Your story.");
    fireEvent.click(screen.getByRole("button", { name: "Pause headline" }));
    expect(screen.getByRole("button", { name: "Play headline" })).toBeTruthy();
  });

  it("shows the theme preview, the steps, the questions and a closing start link", () => {
    render(homePage("en"));
    for (const name of [/Your theme/, /Three steps/, /Before you start/, /Ready when you are/])
      expect(screen.getByRole("heading", { level: 2, name })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Start your portfolio" }).getAttribute("href")).toBe(
      "/start",
    );
  });
});
