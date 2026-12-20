// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { portfolioTypes } from "@internal/types";
import { GuidedOnboarding, SetupNavigation } from "@mydevstudio/ui/portfolio/controls";

import { chooseOption } from "../../__mocks__/select";

describe("guided onboarding", () => {
  afterEach(cleanup);
  it("reports the layout matching the selected profession", () => {
    const onChange = vi.fn();
    render(
      <GuidedOnboarding
        managed={false}
        onChange={onChange}
        onContinue={vi.fn()}
        onGoogleImport={vi.fn()}
        onImport={vi.fn()}
        options={portfolioTypes}
        value="engineer"
      />,
    );
    chooseOption("What kind of work do you do?", "Designers, photographers and visual creators");
    expect(onChange).toHaveBeenCalledWith("designer");
  });
  it("keeps skip, back and review actions separate from saving or publishing", () => {
    const onStep = vi.fn();
    const onOpen = vi.fn();
    const onManual = vi.fn();
    const onImport = vi.fn();
    render(
      <SetupNavigation
        canReview
        onImport={onImport}
        onManual={onManual}
        onOpen={onOpen}
        onStep={onStep}
        step="details"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Skip import · enter manually" }));
    fireEvent.click(screen.getByRole("button", { name: "Back to starting options" }));
    fireEvent.click(screen.getByRole("button", { name: "Review draft" }));
    expect(onManual).toHaveBeenCalledOnce();
    expect(onImport).not.toHaveBeenCalled();
    expect(onOpen).toHaveBeenCalledWith("start");
    expect(onStep).toHaveBeenCalledWith("review");
  });
});
