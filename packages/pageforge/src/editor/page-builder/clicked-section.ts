// Controls on the canvas keep their own click.
const controls = "button, input, select, textarea, summary, [data-resize]";

/** The section and block under a canvas click, unless the click belongs to a control. */
export function clickedSection(target: EventTarget) {
  if (!(target instanceof Element) || target.closest(controls)) return undefined;
  const key = target.closest<HTMLElement>("[data-design-item]")?.dataset.designItem;
  const block = target.closest<HTMLElement>("[data-block]")?.dataset.block;
  return key ? { block, key } : undefined;
}
