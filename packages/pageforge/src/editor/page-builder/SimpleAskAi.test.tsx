// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createSection } from "../../document/sections";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import { SimpleAskAi, SimpleAskAiText } from "./SimpleAskAi";

const id = "10000000-0000-4000-8000-000000000021";
function sectionWith(title: string) {
  const section = createSection(id);
  section.document.header = { title };
  section.document.footer = { supportingText: "An unsaved note" };
  return section;
}
const option = (heading: string) => ({
  body: "",
  heading,
  missingFacts: ["Confirm opening hours"],
  services: [] as { title: string; body: string }[],
  summary: "Shorter",
  ticket: `ticket-${heading}`,
});

function assistantWith(
  propose: SectionAssistant["propose"],
  accept: SectionAssistant["accept"] = vi.fn(async (ticket: string) => ({
    section: sectionWith(ticket.replace("ticket-", "")),
  })),
) {
  return { accept: vi.fn(accept), propose: vi.fn(propose) } satisfies SectionAssistant;
}

async function askThreeVersions() {
  fireEvent.click(screen.getByRole("button", { name: "Ask AI about this heading" }));
  fireEvent.change(screen.getByRole("textbox", { name: "What should this heading say?" }), {
    target: { value: "Make it warmer" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Three versions" }));
}

describe("SimpleAskAi", () => {
  afterEach(cleanup);

  it("asks three times with the same revision and selected heading, then shows Now beside each version", async () => {
    const assistant = assistantWith(async ({ prompt }) =>
      option(`${prompt} ${crypto.randomUUID().slice(0, 4)}`),
    );
    const section = sectionWith("Dining");
    render(<SimpleAskAi assistant={assistant} onApply={vi.fn()} revision={4} section={section} />);

    await askThreeVersions();

    await waitFor(() => expect(screen.getAllByText("Suggested")).toHaveLength(3));
    expect(assistant.propose).toHaveBeenCalledTimes(3);
    for (const [input] of assistant.propose.mock.calls) {
      expect(input).toMatchObject({
        prompt: "Make it warmer",
        revision: 4,
        selected: { id, title: "Dining" },
      });
    }
    expect(screen.getAllByText("Now")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeTruthy();
  });

  it("uses one version: only the heading changes, and Undo returns to the earlier section", async () => {
    const assistant = assistantWith(async () => option("Our table"));
    const section = sectionWith("Dining");
    const onApply = vi.fn();
    const { rerender } = render(
      <SimpleAskAi assistant={assistant} onApply={onApply} revision={4} section={section} />,
    );
    await askThreeVersions();
    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Use this" })).toHaveLength(3),
    );

    fireEvent.click(screen.getAllByRole("button", { name: "Use this" })[0] as HTMLElement);

    await waitFor(() => expect(onApply).toHaveBeenCalledTimes(1));
    const applied = onApply.mock.calls[0]?.[0];
    expect(applied.document.header.title).toBe("Our table");
    expect(applied.document.footer).toEqual({ supportingText: "An unsaved note" });
    expect(assistant.accept).toHaveBeenCalledWith("ticket-Our table");

    rerender(
      <SimpleAskAi assistant={assistant} onApply={onApply} revision={4} section={applied} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onApply).toHaveBeenLastCalledWith(section);
  });

  it("refuses undo after the owner edits the heading again", async () => {
    const assistant = assistantWith(async () => option("Our table"));
    const onApply = vi.fn();
    const section = sectionWith("Dining");
    const { rerender } = render(
      <SimpleAskAi assistant={assistant} onApply={onApply} revision={4} section={section} />,
    );
    await askThreeVersions();
    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Use this" })).toHaveLength(3),
    );
    fireEvent.click(screen.getAllByRole("button", { name: "Use this" })[0] as HTMLElement);
    await waitFor(() => expect(onApply).toHaveBeenCalledTimes(1));

    rerender(
      <SimpleAskAi
        assistant={assistant}
        onApply={onApply}
        revision={4}
        section={sectionWith("Our table, edited")}
      />,
    );

    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
    expect(
      screen.getByText("You changed the heading after applying, so undo is no longer available."),
    ).toBeTruthy();
  });

  it("clears every version and reports the change when a request finds the draft changed", async () => {
    const propose = vi
      .fn<SectionAssistant["propose"]>()
      .mockResolvedValueOnce(option("A"))
      .mockResolvedValueOnce({ error: "changed" });
    const assistant = assistantWith(propose);
    render(
      <SimpleAskAi
        assistant={assistant}
        onApply={vi.fn()}
        revision={4}
        section={sectionWith("Dining")}
      />,
    );

    await askThreeVersions();

    expect((await screen.findByRole("alert")).textContent).toContain(
      "The page changed while you were reviewing. Suggestions were cleared.",
    );
    expect(screen.queryByRole("button", { name: "Use this" })).toBeNull();
    expect(propose).toHaveBeenCalledTimes(2);
  });

  it("does not apply a version whose ticket is now stale", async () => {
    const assistant = assistantWith(
      async () => option("Our table"),
      vi.fn(async () => ({ error: "changed" as const })),
    );
    const onApply = vi.fn();
    render(
      <SimpleAskAi
        assistant={assistant}
        onApply={onApply}
        revision={4}
        section={sectionWith("Dining")}
      />,
    );
    await askThreeVersions();
    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Use this" })).toHaveLength(3),
    );

    fireEvent.click(screen.getAllByRole("button", { name: "Use this" })[0] as HTMLElement);

    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(onApply).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Use this" })).toBeNull();
  });

  it("clears outstanding versions when the saved revision moves on", async () => {
    const assistant = assistantWith(async () => option("Our table"));
    const section = sectionWith("Dining");
    const { rerender } = render(
      <SimpleAskAi assistant={assistant} onApply={vi.fn()} revision={4} section={section} />,
    );
    await askThreeVersions();
    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Use this" })).toHaveLength(3),
    );

    rerender(
      <SimpleAskAi assistant={assistant} onApply={vi.fn()} revision={5} section={section} />,
    );

    expect(screen.queryByRole("button", { name: "Use this" })).toBeNull();
    expect(
      screen.getByText("The page changed while you were reviewing. Suggestions were cleared."),
    ).toBeTruthy();
  });

  it("Dismiss closes the versions and keeps the draft as it was", async () => {
    const assistant = assistantWith(async () => option("Our table"));
    const onApply = vi.fn();
    render(
      <SimpleAskAi
        assistant={assistant}
        onApply={onApply}
        revision={4}
        section={sectionWith("Dining")}
      />,
    );
    await askThreeVersions();
    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Use this" })).toHaveLength(3),
    );

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));

    expect(screen.queryByRole("button", { name: "Use this" })).toBeNull();
    expect(screen.getByText("Suggestions dismissed. Your draft is unchanged.")).toBeTruthy();
    expect(onApply).not.toHaveBeenCalled();
    expect(within(document.body).queryByText("Our table")).toBeNull();
  });

  it("asks about the intro: sends it, shows it under Now, applies and undoes only the intro", async () => {
    const intro = (description: string, title = "Dining") => {
      const section = sectionWith(title);
      section.document.header = { description, title };
      return section;
    };
    const assistant = assistantWith(
      async () => ({ ...option("Dining"), body: "Open late" }),
      async () => ({ section: intro("Open late") }),
    );
    const onApply = vi.fn();
    const view = (section: ReturnType<typeof intro>) => (
      <SimpleAskAi
        assistant={assistant}
        field="description"
        onApply={onApply}
        revision={4}
        section={section}
      />
    );
    const { rerender } = render(view(intro("Open daily")));

    fireEvent.click(screen.getByRole("button", { name: "Ask AI about this intro" }));
    fireEvent.change(screen.getByRole("textbox", { name: "What should this intro say?" }), {
      target: { value: "Shorter" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Three versions" }));
    await waitFor(() => expect(screen.getAllByText("Open late")).toHaveLength(3));
    expect(screen.getAllByText("Open daily")).toHaveLength(3);
    expect(assistant.propose.mock.calls[0]?.[0]).toMatchObject({
      selected: { description: "Open daily", id, title: "Dining" },
    });

    fireEvent.click(screen.getAllByRole("button", { name: "Use this" })[0] as HTMLElement);
    await waitFor(() => expect(onApply).toHaveBeenCalledTimes(1));
    expect(onApply.mock.calls[0]?.[0].document.header).toEqual({
      description: "Open late",
      title: "Dining",
    });

    // A later heading change survives undoing the intro.
    rerender(view(intro("Open late", "Our table")));
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onApply.mock.calls[1]?.[0].document.header).toEqual({
      description: "Open daily",
      title: "Our table",
    });
  });

  it("asks about the chosen block text and applies only that text", async () => {
    const blockId = "10000000-0000-4000-8000-000000000022";
    const section = sectionWith("Dining");
    section.document.content = [
      { body: "Fresh daily", description: "Weekly", id: blockId, kind: "card", title: "Lunch" },
    ];
    const accepted = structuredClone(section);
    accepted.document.content = [
      {
        body: "Made each morning",
        description: "Weekly",
        id: blockId,
        kind: "card",
        title: "Lunch",
      },
    ];
    const assistant = assistantWith(
      async () => ({ ...option("Dining"), body: "Made each morning" }),
      vi.fn(async () => ({ section: accepted })),
    );
    const onApply = vi.fn();
    render(
      <SimpleAskAiText assistant={assistant} onApply={onApply} revision={4} section={section} />,
    );

    fireEvent.click(screen.getByRole("combobox", { name: "Text to improve" }));
    fireEvent.click(screen.getByRole("option", { name: "Description: Fresh daily" }));
    fireEvent.click(screen.getByRole("button", { name: "Ask AI about this text" }));
    fireEvent.change(screen.getByRole("textbox", { name: "What should this text say?" }), {
      target: { value: "Warmer" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Three versions" }));
    await waitFor(() =>
      expect(screen.getAllByRole("button", { name: "Use this" })).toHaveLength(3),
    );
    expect(assistant.propose.mock.calls[0]?.[0].selected).toEqual({
      id,
      text: { blockId, name: "body", value: "Fresh daily" },
      title: "Dining",
    });

    fireEvent.click(screen.getAllByRole("button", { name: "Use this" })[0] as HTMLElement);

    await waitFor(() => expect(onApply).toHaveBeenCalledTimes(1));
    expect(onApply.mock.calls[0]?.[0].document).toEqual(accepted.document);
  });
});
