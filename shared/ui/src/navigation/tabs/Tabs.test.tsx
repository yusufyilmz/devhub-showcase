// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

function AccountTabs({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <Tabs defaultValue="account" onValueChange={onValueChange}>
      <TabsList aria-label="Settings sections">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger disabled value="billing">
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Profile settings</TabsContent>
      <TabsContent value="security">Password settings</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  afterEach(cleanup);

  it("merges spacing overrides without removing layout classes", () => {
    const { container } = render(
      <Tabs className="gap-0" defaultValue="one">
        <TabsList aria-label="Topics">
          <TabsTrigger className="px-0" value="one">
            One
          </TabsTrigger>
        </TabsList>
        <TabsContent value="one">First</TabsContent>
      </Tabs>,
    );
    const root = container.querySelector('[data-slot="tabs"]');
    expect(root?.classList.contains("gap-0")).toBe(true);
    expect(root?.className).not.toMatch(/gap-sm|--spacing-sm/);
    const tab = screen.getByRole("tab");
    expect(tab.classList.contains("px-0")).toBe(true);
    expect(tab.classList.contains("py-xs")).toBe(true);
    expect(tab.classList.contains("px-s")).toBe(false);
  });

  it("shows the default panel and marks its tab as selected", () => {
    render(<AccountTabs />);
    expect(screen.getByRole("tab", { name: "Account" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Profile settings");
  });

  it("moves to the next tab with the arrow keys and reports the change", async () => {
    const onValueChange = vi.fn();
    render(<AccountTabs onValueChange={onValueChange} />);
    const account = screen.getByRole("tab", { name: "Account" });
    account.focus();
    fireEvent.keyDown(account, { key: "ArrowRight" });
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("security"));
    expect(screen.getByRole("tab", { name: "Security" }).getAttribute("aria-selected")).toBe(
      "true",
    );
  });

  it("skips a disabled tab when moving with the keyboard", async () => {
    render(<AccountTabs />);
    const security = screen.getByRole("tab", { name: "Security" });
    security.focus();
    fireEvent.keyDown(security, { key: "ArrowRight" });
    // Billing is disabled, so the arrow wraps back to Account.
    await waitFor(() =>
      expect(screen.getByRole("tab", { name: "Account" }).getAttribute("aria-selected")).toBe(
        "true",
      ),
    );
    expect(screen.getByRole("tab", { name: "Billing" })).toHaveProperty("disabled", true);
  });

  it("names the tab list with the supplied label", () => {
    render(<AccountTabs />);
    expect(screen.getByRole("tablist", { name: "Settings sections" })).toBeTruthy();
  });
});
