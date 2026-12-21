// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { getExample } from "../constants/examples";
import { Home } from "./Home";

describe("MyDevPortfolio homepage", () => {
  afterEach(cleanup);

  it("offers a private start, sign in, and usable portfolio and PDF examples before login", () => {
    render(<Home locale="en" />);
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
    render(<Home locale="tr" />);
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
});
