import { useState } from "react";

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sectionStory } from "../../storybook/section-story";
import { SourceEditor } from "./source-editor";

const { section } = sectionStory("projects");
const sourceItems = {
  projects: [
    { id: "studio", title: "Studio redesign" },
    { id: "case-study", title: "Portfolio case study" },
  ],
};

function Example({ onSourceChange }: { onSourceChange: (source: typeof section.source) => void }) {
  const [draft, setDraft] = useState(section);
  return (
    <SourceEditor
      onChange={(next) => {
        onSourceChange(next.source);
        setDraft(next);
      }}
      section={draft}
      sourceItems={sourceItems}
      type="projects"
    />
  );
}

describe("section source editor", () => {
  it("preserves all, explicit items, none and manual content as distinct saved choices", () => {
    const change = vi.fn();
    render(<Example onSourceChange={change} />);
    fireEvent.click(screen.getByRole("radio", { name: "Projects" }));
    expect(change).toHaveBeenLastCalledWith({ field: "projects", type: "profile" });
    expect(screen.getByRole("checkbox", { name: "All current and future items" })).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Studio redesign" }));
    expect(change).toHaveBeenLastCalledWith({
      field: "projects",
      itemIds: ["case-study"],
      type: "profile",
    });
    fireEvent.click(screen.getByRole("checkbox", { name: "Portfolio case study" }));
    expect(change).toHaveBeenLastCalledWith({ field: "projects", itemIds: [], type: "profile" });
    fireEvent.click(screen.getByRole("checkbox", { name: "All current and future items" }));
    expect(change).toHaveBeenLastCalledWith({
      field: "projects",
      itemIds: undefined,
      type: "profile",
    });
    fireEvent.click(screen.getByRole("radio", { name: "Own content" }));
    expect(change).toHaveBeenLastCalledWith(undefined);
  });
});
