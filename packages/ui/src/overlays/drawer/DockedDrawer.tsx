"use client";

import { type ComponentPropsWithoutRef, type RefObject, useEffect, useRef } from "react";

export type DockedDrawerProps = Omit<ComponentPropsWithoutRef<"aside">, "title" | "hidden"> & {
  title: string;
  open: boolean;
  onDismiss: () => void;
  trigger: RefObject<HTMLElement | null>;
  /** A persistent toolbar may contain several buttons that switch panels. */
  toolbar?: RefObject<HTMLElement | null>;
  keepMounted?: boolean;
};

/** A non-modal drawer positioned by its host. The next canvas click still reaches its target. */
export function DockedDrawer({
  open,
  title,
  onDismiss,
  trigger,
  toolbar,
  keepMounted,
  ...props
}: DockedDrawerProps) {
  const panel = useRef<HTMLElement>(null);
  // A portaled child, such as a Select menu, is outside the DOM panel but inside
  // its React tree. Mark it during capture before the document listener runs.
  const inside = useRef<PointerEvent | null>(null);
  useEffect(() => {
    if (!open) return;
    const owner = panel.current?.ownerDocument ?? document;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      trigger.current?.focus({ preventScroll: true });
      onDismiss();
    }
    function outside(event: PointerEvent) {
      if (inside.current === event) return;
      const path = event.composedPath();
      if (
        [panel.current, toolbar?.current, trigger.current].some(
          (element) => element && path.includes(element),
        )
      )
        return;
      onDismiss();
    }
    owner.addEventListener("keydown", dismiss);
    owner.addEventListener("pointerdown", outside);
    return () => {
      owner.removeEventListener("keydown", dismiss);
      owner.removeEventListener("pointerdown", outside);
    };
  }, [open, onDismiss, trigger, toolbar]);
  if (!open && !keepMounted) return null;
  return (
    <aside
      {...props}
      aria-label={title}
      data-slot="docked-drawer"
      hidden={!open}
      onPointerDownCapture={(event) => {
        inside.current = event.nativeEvent;
        props.onPointerDownCapture?.(event);
      }}
      ref={panel}
    />
  );
}
