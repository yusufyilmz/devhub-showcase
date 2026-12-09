"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "../../components/button";

const desktopQuery = "(min-width: 64rem)";

export function CatalogFilterSheet({
  children,
  closeLabel,
  openLabel,
}: {
  children: ReactNode;
  closeLabel: string;
  openLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const desktop = window.matchMedia?.(desktopQuery);
    if (!desktop) return;
    function closeAtDesktop(event: MediaQueryListEvent) {
      if (event.matches && panel.current?.open) panel.current.close();
    }
    desktop.addEventListener("change", closeAtDesktop);
    return () => desktop.removeEventListener("change", closeAtDesktop);
  }, []);

  function show() {
    if (!panel.current || panel.current.open) return;
    panel.current.showModal();
    setOpen(true);
  }

  function restoreFocus() {
    setOpen(false);
    if (!window.matchMedia?.(desktopQuery).matches) opener.current?.focus();
  }

  return (
    <>
      <Button
        aria-haspopup="dialog"
        className="min-h-11 lg:hidden"
        onClick={show}
        ref={opener}
        type="button"
      >
        {openLabel}
      </Button>
      <dialog
        aria-labelledby={open ? titleId : undefined}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background p-4 text-foreground lg:static lg:block lg:h-auto lg:w-auto lg:overflow-visible lg:bg-transparent lg:p-0"
        onClose={restoreFocus}
        ref={panel}
        role={open ? undefined : "presentation"}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 lg:hidden">
          <h2 className="font-display text-3xl" id={titleId}>
            {openLabel}
          </h2>
          <Button onClick={() => panel.current?.close()} type="button" variant="outline">
            {closeLabel}
          </Button>
        </div>
        {children}
      </dialog>
    </>
  );
}
