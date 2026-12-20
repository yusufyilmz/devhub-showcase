"use client";

import { useRef } from "react";

/** Restore focus when a controlled modal opens without a Radix trigger. */
export function useReturnFocus() {
  const opener = useRef<HTMLElement | null>(null);

  return {
    onCloseAutoFocus: (event: Event) => {
      if (!opener.current?.isConnected) return;
      event.preventDefault();
      opener.current.focus();
      opener.current = null;
    },
    onOpenAutoFocus: () => {
      const active = document.activeElement;
      opener.current = active instanceof HTMLElement && active !== document.body ? active : null;
    },
  };
}
