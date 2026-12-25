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
    expect(container.querySelector(".hero-orbit")).toBeNull();
    const art = container.querySelector('img[src*="studio-backdrop.webp"]');
    expect(art?.getAttribute("alt")).toBe("");
    expect(art?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(art?.closest("a, button")).toBeNull();
    expect(container.querySelectorAll('a[href="#examples"]')).toHaveLength(1);
    expect(screen.getByRole("link", { name: copy.exploreExamples }).getAttribute("href")).toBe(
      "#examples",
    );
    expect(screen.getByRole("link", { name: copy.openStudio }).getAttribute("href")).toBe(
      "/studio",
    );
  },
);
