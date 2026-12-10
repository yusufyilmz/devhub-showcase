"use client";

import { useId, useState } from "react";

type DisclosureStateOptions = {
  defaultOpen: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Open state for disclosure parts, controlled or not, with matching ARIA ids. */
export function useDisclosureState({ defaultOpen, open, onOpenChange }: DisclosureStateOptions) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const id = useId();
  const isOpen = open ?? uncontrolledOpen;

  function toggle() {
    const next = !isOpen;
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  }

  return { id, isOpen, toggle };
}
