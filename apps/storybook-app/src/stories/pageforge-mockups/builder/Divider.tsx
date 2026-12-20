import styles from "./playground.module.css";

import { useRef } from "react";

import {
  beginDividerDrag,
  constrainDividerDrag,
  previewDividerDrag,
  type SectionSize,
} from "@internal/pageforge/sections";
import type {
  PageForgeLayoutAxis,
  PageForgeLayoutCell,
  PageForgeSectionLayout,
} from "@internal/types/page";

type Layout = PageForgeSectionLayout;
export type ResizeContext = {
  layout: Layout;
  minimums: ReadonlyMap<string, SectionSize>;
  preview: (layout: Layout | null) => void;
  commit: (layout: Layout) => void;
};
type Props = ResizeContext & {
  axis: PageForgeLayoutAxis;
  index: number;
  before: PageForgeLayoutCell;
  after: PageForgeLayoutCell;
};

export function Divider({ axis, index, before, after, layout, minimums, preview, commit }: Props) {
  const active = useRef<{ pointer: number; drag: ReturnType<typeof beginDividerDrag> } | null>(
    null,
  );
  const rows = axis === "rows";
  const pair = { afterId: after.id, beforeId: before.id };
  const ratio = before.weight / (before.weight + after.weight);

  function measure(handle: HTMLElement, start: { clientX: number; clientY: number }) {
    const first = handle.parentElement;
    const second = first?.nextElementSibling;
    if (!first || !second) throw new Error("Missing adjacent cell");
    const dimension = rows ? "height" : "width";
    const pixels =
      first.getBoundingClientRect()[dimension] + second.getBoundingClientRect()[dimension];
    return constrainDividerDrag(
      beginDividerDrag(layout, pair, start, pixels, rows ? 58 : 85),
      minimums,
    );
  }
  function cancel() {
    if (!active.current) return;
    active.current = null;
    preview(null);
  }

  return (
    <hr
      aria-label={`Resize ${axis} ${index + 1} and ${index + 2}`}
      aria-orientation={rows ? "horizontal" : "vertical"}
      aria-valuenow={Math.round(100 * ratio)}
      className={styles.divider}
      onKeyDown={(event) => {
        if (event.key === "Escape") return cancel();
        const direction =
          event.key === (rows ? "ArrowDown" : "ArrowRight")
            ? 1
            : event.key === (rows ? "ArrowUp" : "ArrowLeft")
              ? -1
              : 0;
        if (!direction || active.current) return;
        event.preventDefault();
        const drag = measure(event.currentTarget, { clientX: 0, clientY: 0 });
        const delta = direction * drag.extent * (event.shiftKey ? 0.01 : 0.05);
        commit(previewDividerDrag(drag, { clientX: delta, clientY: delta }));
      }}
      onLostPointerCapture={cancel}
      onPointerCancel={cancel}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        active.current = { drag: measure(event.currentTarget, event), pointer: event.pointerId };
      }}
      onPointerMove={(event) => {
        if (active.current?.pointer === event.pointerId)
          preview(previewDividerDrag(active.current.drag, event));
      }}
      onPointerUp={(event) => {
        if (active.current?.pointer !== event.pointerId) return;
        const next = previewDividerDrag(active.current.drag, event);
        active.current = null;
        commit(next);
      }}
      tabIndex={0}
    />
  );
}
