"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** A redirect after an action replaces the page, so focus moves to the outcome message. */
export function FocusOnMount({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div ref={ref} tabIndex={-1}>
      {children}
    </div>
  );
}
