// @vitest-environment jsdom

import { act } from "react";

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { fakeScrollBox } from "../scroll/testing";
import { ScrollProgress } from "./ScrollProgress";

const bar = (root: ParentNode) => root.querySelector<HTMLElement>("[data-scroll-progress]");
const wrapper = (root: ParentNode) => root.querySelector('[data-slot="scroll-progress"]');

describe("ScrollProgress", () => {
  afterEach(cleanup);

  it("follows the scrolling box it sits in and sticks to it", () => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    document.body.append(box);
    const scrollTo = fakeScrollBox(box);
    render(<ScrollProgress />, { container: box });

    expect(wrapper(box)?.classList.contains("sticky")).toBe(true);
    act(() => scrollTo(400));
    expect(bar(box)?.style.getPropertyValue("--scroll-progress")).toBe("0.5");
    box.remove();
  });

  it("is fixed to the top of the page when nothing around it scrolls", () => {
    const { container } = render(<ScrollProgress />);
    expect(wrapper(container)?.classList.contains("fixed")).toBe(true);
    expect(wrapper(container)?.getAttribute("aria-hidden")).toBe("true");
  });
});
