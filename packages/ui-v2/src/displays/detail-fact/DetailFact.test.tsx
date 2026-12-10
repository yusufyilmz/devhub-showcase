// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { DetailFact } from "./DetailFact";

afterEach(cleanup);

describe("DetailFact", () => {
  it("renders the label and value as a term and definition", () => {
    render(
      <dl>
        <DetailFact label="Published" value="8 December 2026" />
      </dl>,
    );

    expect(screen.getByText("Published").tagName).toBe("DT");
    expect(screen.getByText("8 December 2026").tagName).toBe("DD");
  });

  it("applies the wrapper and slot class names", () => {
    render(
      <dl>
        <DetailFact
          className="custom-wrapper"
          label="Status"
          labelClassName="custom-label"
          value="Live"
          valueClassName="custom-value"
        />
      </dl>,
    );

    expect(screen.getByText("Status").closest("div")?.classList.contains("custom-wrapper")).toBe(
      true,
    );
    expect(screen.getByText("Status").classList.contains("custom-label")).toBe(true);
    expect(screen.getByText("Live").classList.contains("custom-value")).toBe(true);
  });
});
