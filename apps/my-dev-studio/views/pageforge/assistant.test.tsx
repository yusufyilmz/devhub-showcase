// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { instantiatePageForgeTemplate } from "@shared/lib/services/pageforge-templates";

import { AssistantView } from "./assistant";

const { push, refresh } = vi.hoisted(() => ({ push: vi.fn(), refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, refresh }) }));

const draft = instantiatePageForgeTemplate({
  choices: ["intro"],
  home: "intro",
  key: "product-launch@1",
  title: "Reviewed site",
});
const proposal = { draft, kind: "site", missingFacts: ["Business hours"], summary: "One homepage" };

describe("PageForge proposal review in the editor", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("dismisses a proposal, creates a revision and sends an apply request only on approval", async () => {
    const network = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ proposal, ticket: "first" }))
      .mockResolvedValueOnce(Response.json({ proposal, ticket: "second" }));
    const applyAction = vi.fn().mockResolvedValue({ href: "/studio/sites/example/pages/home" });
    vi.stubGlobal("fetch", network);
    render(<AssistantView applyAction={applyAction} enabled />);

    const brief = screen.getByRole("textbox", { name: "Site brief" });
    fireEvent.change(brief, { target: { value: "First brief" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate proposal" }));
    await screen.findByText("Business hours");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss proposal" }));
    expect(screen.queryByRole("region", { name: "Proposal review" })).toBeNull();
    expect(network).toHaveBeenCalledTimes(1);
    expect(applyAction).not.toHaveBeenCalled();

    fireEvent.change(brief, { target: { value: "Revised brief" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate proposal" }));
    await screen.findByRole("region", { name: "Proposal review" });
    fireEvent.change(screen.getByRole("textbox", { name: "Site handle" }), {
      target: { value: "reviewed-site" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Apply reviewed proposal" }));
    await waitFor(() => expect(push).toHaveBeenCalledWith("/studio/sites/example/pages/home"));
    expect(network.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).action)).toEqual([
      "propose",
      "propose",
    ]);
    expect(applyAction).toHaveBeenCalledExactlyOnceWith("second", "reviewed-site");
  });

  it("recovers from cancellation and a provider error with the brief intact", async () => {
    const network = vi
      .fn<typeof fetch>()
      .mockImplementationOnce(
        async (_, init) =>
          new Promise<Response>((_, reject) => {
            const signal = init?.signal;
            signal?.addEventListener("abort", () => reject(signal.reason), { once: true });
          }),
      )
      .mockResolvedValueOnce(Response.json({ error: "Assistant unavailable" }, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ proposal, ticket: "retry" }));
    vi.stubGlobal("fetch", network);
    render(<AssistantView applyAction={vi.fn()} enabled />);

    const brief = screen.getByRole<HTMLInputElement>("textbox", { name: "Site brief" });
    fireEvent.change(brief, { target: { value: "Keep this brief" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate proposal" }));
    fireEvent.click(await screen.findByRole("button", { name: "Cancel request" }));
    await screen.findByText("Request canceled.");
    expect(brief.value).toBe("Keep this brief");
    fireEvent.click(screen.getByRole("button", { name: "Generate proposal" }));
    await screen.findByText("Assistant unavailable");
    fireEvent.click(screen.getByRole("button", { name: "Generate proposal" }));
    await screen.findByText("Business hours");
    expect(push).not.toHaveBeenCalled();
  });
});
