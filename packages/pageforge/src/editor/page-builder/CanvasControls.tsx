"use client";

import { useRef } from "react";

import { Button } from "@mystudio/ui/button";
import { EyeOff, Plus, Trash2 } from "@mystudio/ui/icons";
import { columns as tracks } from "@mystudio/ui/sections/preview";

import type { Side } from "../../document/sections/block-layout";

type Props = {
  kind: "section" | "block";
  sides: readonly Side[];
  insert: (side: Side) => void;
  hide: () => void;
  remove: () => void;
};

export function CanvasActions({ kind, sides, insert, hide, remove }: Props) {
  return (
    <fieldset aria-label={`${kind} actions`} data-actions="">
      {sides.map((side) => {
        const label = `Add ${side === "left" || side === "right" ? "column" : "row"} ${side}`;
        return (
          <Button
            aria-label={label}
            data-edge={side}
            key={side}
            onClick={() => insert(side)}
            presentation="icon"
            size="sm"
            title={label}
          >
            <Plus />
          </Button>
        );
      })}
      <div data-item-tools="">
        <Button
          aria-label={`Hide ${kind}`}
          onClick={hide}
          presentation="icon"
          size="sm"
          title={`Hide ${kind}`}
          variant="outline"
        >
          <EyeOff />
        </Button>
        <Button
          aria-label={`Delete ${kind}`}
          onClick={remove}
          presentation="icon"
          size="sm"
          title={`Delete ${kind}`}
          variant="outline"
        >
          <Trash2 />
        </Button>
      </div>
    </fieldset>
  );
}

type Drag = {
  element: HTMLElement;
  pointer: number;
  origin: number;
  initial: number;
  previous: string;
  width: number;
  scale: number;
  next: number;
};

// Preview directly on the track. Only pointer-up creates a draft/history entry.
export function ResizeHandle({
  label,
  columns = false,
  select,
  value,
  commit,
}: {
  label: string;
  columns?: boolean;
  select?: () => void;
  value?: number;
  commit: (size: number) => void;
}) {
  const forward = columns ? "ArrowRight" : "ArrowDown";
  const back = columns ? "ArrowLeft" : "ArrowUp";
  const step = columns ? 5 : 12;
  const drag = useRef<Drag | null>(null);
  const property = columns ? "--columns" : "min-height";
  const min = columns ? 25 : 48;
  const max = columns ? 75 : 2000;
  const clamp = (n: number) => Math.max(min, Math.min(max, Math.round(n)));
  function finish(apply: boolean) {
    const session = drag.current;
    if (!session) return;
    drag.current = null;
    session.element.style.setProperty(property, session.previous);
    if (apply && session.next !== session.initial) commit(session.next);
  }
  return (
    <hr
      aria-label={label}
      aria-orientation={columns ? "vertical" : "horizontal"}
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={value ?? (columns ? 50 : min)}
      aria-valuetext={value ? `${value}${columns ? "%" : "px"}` : columns ? "50%" : "Auto"}
      data-resize={columns ? "columns" : "height"}
      onFocus={select}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          finish(false);
          return;
        }
        if (drag.current) return;
        const direction = Number(e.key === forward) - Number(e.key === back);
        if (!direction) return;
        e.preventDefault();
        const current =
          value ?? (columns ? 50 : (e.currentTarget.parentElement?.offsetHeight ?? min));
        const size = clamp(current + direction * (e.shiftKey ? 1 : step));
        if (size !== current) commit(size);
      }}
      onLostPointerCapture={(e) => {
        if (e.pointerId === drag.current?.pointer) finish(false);
      }}
      onPointerCancel={() => finish(false)}
      onPointerDown={(e) => {
        const element = e.currentTarget.parentElement;
        if (!element || drag.current || e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture(e.pointerId);
        const rect = element.getBoundingClientRect();
        // Pointer coordinates include canvas zoom. Persist lengths in unscaled page pixels.
        const scale = element.offsetWidth ? rect.width / element.offsetWidth || 1 : 1;
        const initial = columns ? (value ?? 50) : Math.round(rect.height / scale);
        drag.current = {
          element,
          initial,
          next: initial,
          origin: columns ? e.clientX : e.clientY,
          pointer: e.pointerId,
          previous: element.style.getPropertyValue(property),
          scale,
          width: Math.max(
            1,
            rect.width - (Number.parseFloat(getComputedStyle(element).columnGap) || 0) * scale,
          ),
        };
      }}
      onPointerMove={(e) => {
        const session = drag.current;
        if (!session || session.pointer !== e.pointerId) return;
        const delta = columns
          ? ((e.clientX - session.origin) * 100) / session.width
          : (e.clientY - session.origin) / session.scale;
        session.next = clamp(session.initial + delta);
        session.element.style.setProperty(
          property,
          columns ? tracks(session.next) : `${session.next}px`,
        );
      }}
      onPointerUp={(e) => {
        if (e.pointerId === drag.current?.pointer) finish(true);
      }}
      tabIndex={0}
      title={label}
    />
  );
}
