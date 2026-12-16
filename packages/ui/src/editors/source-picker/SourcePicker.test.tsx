// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SourcePicker } from "./SourcePicker";

describe("SourcePicker", () => {
  afterEach(cleanup);
  it("distinguishes all, selected, empty and manual content", () => {
    const props = {
      items: [
        { id: "studio", title: "Studio redesign" },
        { id: "case-study", title: "Portfolio case study" },
      ],
      onItemIdsChange: vi.fn(),
      onSourceChange: vi.fn(),
      options: [{ id: "projects", label: "Projects" }],
    };
    const { rerender } = render(<SourcePicker {...props} />);
    fireEvent.click(screen.getByRole("radio", { name: "Projects" }));
    expect(props.onSourceChange).toHaveBeenLastCalledWith("projects");
    rerender(<SourcePicker {...props} source="projects" />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Studio redesign" }));
    expect(props.onItemIdsChange).toHaveBeenLastCalledWith(["case-study"]);
    rerender(<SourcePicker {...props} itemIds={["case-study"]} source="projects" />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Portfolio case study" }));
    expect(props.onItemIdsChange).toHaveBeenLastCalledWith([]);
    rerender(<SourcePicker {...props} itemIds={[]} source="projects" />);
    fireEvent.click(screen.getByRole("checkbox", { name: "All current and future items" }));
    expect(props.onItemIdsChange).toHaveBeenLastCalledWith(undefined);
    fireEvent.click(screen.getByRole("radio", { name: "Own content" }));
    expect(props.onSourceChange).toHaveBeenLastCalledWith(undefined);
  });
});
