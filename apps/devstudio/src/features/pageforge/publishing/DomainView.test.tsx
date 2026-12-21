// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DomainView } from "./DomainView";

const claim = {
  active: true,
  challenge: crypto.randomUUID(),
  hostname: "www.example.com",
  verifiedUntil: "2099-01-02T00:00:00Z",
};
const hosted = "https://studio.example.com/olive";
const props = {
  aliases: ["https://studio.example.com/before"],
  attach: vi.fn(),
  canClaim: true,
  claim,
  detach: vi.fn(),
  hosted,
  locale: "en" as const,
  siteId: "site",
  verify: vi.fn(),
};

describe("current addresses", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("shows a verified domain, reserved aliases and the hosted fallback separately", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<DomainView {...props} primary="https://www.example.com/" />);
    expect(screen.getByRole("link", { name: "Open" }).getAttribute("href")).toBe(
      "https://www.example.com/",
    );
    expect(screen.getByText(hosted).closest("a")?.getAttribute("href")).toBe(hosted);
    expect(screen.getByText(props.aliases[0]!)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Copy address" }));
    expect(await screen.findByText("Copied")).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith("https://www.example.com/");
  });
  it("keeps the hosted address active while verification is pending", () => {
    render(
      <DomainView
        {...props}
        claim={{ ...claim, active: false }}
        primary={hosted}
        result="pending"
      />,
    );
    expect(screen.getByRole("link", { name: "Open" }).getAttribute("href")).toBe(hosted);
    expect(screen.getByText("Verification pending")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("DNS");
  });
  it("offers publication instead of opening any address without a release", () => {
    render(<DomainView {...props} canClaim={false} />);
    expect(screen.queryByRole("link", { name: "Open" })).toBeNull();
    expect(screen.getByRole("link", { name: "Review publication" }).getAttribute("href")).toBe(
      "/studio/sites/site/release",
    );
    expect(screen.getByRole("button", { name: "Verify domain" }).hasAttribute("disabled")).toBe(
      true,
    );
    expect(screen.getByRole("button", { name: "Detach domain" }).hasAttribute("disabled")).toBe(
      false,
    );
  });
});
