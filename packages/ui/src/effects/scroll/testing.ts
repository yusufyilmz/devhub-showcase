import { fireEvent } from "@testing-library/react";

/** Gives a jsdom element the size and position of a scrolling box. */
export function fakeScrollBox(box: HTMLElement, { height = 200, content = 1000 } = {}) {
  let top = 0;
  Object.defineProperties(box, {
    clientHeight: { configurable: true, get: () => height },
    scrollHeight: { configurable: true, get: () => content },
    scrollTop: { configurable: true, get: () => top },
  });
  box.getBoundingClientRect = () => new DOMRect(0, 0, 300, height);
  box.scrollTo = () => {};
  return (next: number) => {
    top = next;
    fireEvent.scroll(box);
  };
}
