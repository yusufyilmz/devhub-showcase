// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { getMessages } from "@internal/config/i18n";

import { HomeHeroSection } from "./HomeHeroSection";

afterEach(cleanup);

it.each(["en", "tr"] as const)(
  "shows the artwork in place of the orbit rings beside the actions in %s",
  (locale) => {
    const copy = getMessages(locale).home.homeHeroSection;
    const { container } = render(
      <HomeHeroSection
        action={{ href: "/studio", label: copy.openStudio, signedIn: true }}
        createHref="/studio/sites/new"
        locale={locale}
      />,
    );
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toContain(copy.title);
    expect(heading.textContent).toContain(copy.phrases.join(", "));
    expect(screen.getByRole("button", { name: copy.phraseLabels.pause })).toBeTruthy();
    expect(container.querySelector(".hero-orbit")).toBeNull();
    const art = [...container.querySelectorAll('img[src*="/home/hero-"]')];
    expect(art).toHaveLength(4);
    for (const layer of art) {
      expect(layer.getAttribute("alt")).toBe("");
      expect(layer.closest('[aria-hidden="true"]')).not.toBeNull();
      expect(layer.closest("a, button")).toBeNull();
    }
    expect(container.querySelectorAll('a[href="#examples"]')).toHaveLength(1);
    expect(screen.getByRole("link", { name: copy.exploreExamples }).getAttribute("href")).toBe(
      "#examples",
    );
    expect(screen.getByRole("link", { name: copy.openStudio }).getAttribute("href")).toBe(
      "/studio",
    );
  },
);
