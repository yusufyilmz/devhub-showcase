// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { CustomSection } from "@shared/types";
import { scrollProcessPinnedQuery } from "@shared/ui-v2/scroll-process";

import { HowToSection } from "./HowToSection";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function stubMedia({ pinned, reduced }: { pinned: boolean; reduced: boolean }) {
  window.matchMedia = vi.fn((query: string) => ({
    addEventListener: vi.fn(),
    addListener: vi.fn(),
    dispatchEvent: vi.fn(),
    matches: query === scrollProcessPinnedQuery ? pinned : query === reducedQuery ? reduced : false,
    media: query,
    onchange: null,
    removeEventListener: vi.fn(),
    removeListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

const items = [
  {
    body: "Describe who will use the service.",
    id: "11111111-1111-4111-8111-111111111111",
    title: "Name the audience",
    url: "",
  },
  {
    body: "Bring one example that works.",
    id: "22222222-2222-4222-8222-222222222222",
    title: "Gather examples",
    url: "",
  },
  {
    body: "Pick something you can observe.",
    id: "33333333-3333-4333-8333-333333333333",
    title: "Write a success measure",
    url: "",
  },
];

function howTo(layout?: "how-to-scroll-orbit"): CustomSection {
  return {
    id: "custom-how-to-section",
    items,
    options: {
      description: "Three steps before the first workshop.",
      ...(layout ? { layout } : {}),
    },
    renderer: "steps" as const,
    title: "How to prepare a design brief",
    visible: true,
  };
}

describe("HowToSection", () => {
  afterEach(cleanup);

  it("lists the steps in order by default, with no navigator", () => {
    stubMedia({ pinned: true, reduced: false });
    render(<HowToSection section={howTo()} />);

    expect(screen.getByText("Three steps before the first workshop.")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Name the audience" })).toBeTruthy();
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("offers the scroll orbit presentation when its layout is chosen on a wide, tall viewport", () => {
    stubMedia({ pinned: true, reduced: false });
    render(<HowToSection section={howTo("how-to-scroll-orbit")} />);

    const nav = screen.getByRole("navigation", { name: "How to prepare a design brief" });
    expect(
      within(nav)
        .getAllByRole("button")
        .map((button) => button.textContent),
    ).toEqual(["Name the audience", "Gather examples", "Write a success measure"]);
    expect(screen.getByText("Describe who will use the service.")).toBeTruthy();
    expect(screen.queryByText("Bring one example that works.")).toBeNull();
  });

  it("keeps every step in a static list when motion is reduced", () => {
    stubMedia({ pinned: true, reduced: true });
    render(<HowToSection section={howTo("how-to-scroll-orbit")} />);

    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.getByRole("heading", { level: 3, name: "Gather examples" })).toBeTruthy();
    expect(screen.getByText("Pick something you can observe.")).toBeTruthy();
  });

  it("keeps the static list for a narrow or short viewport", () => {
    stubMedia({ pinned: false, reduced: false });
    render(<HowToSection section={howTo("how-to-scroll-orbit")} />);

    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.getByRole("heading", { level: 3, name: "Write a success measure" })).toBeTruthy();
  });
});
