"use client";
import type { ReactNode } from "react";

import { PassiveSectionPreview } from "../../sections/content/passive-section-preview";

export function SectionPreviewSurface({
  children,
  embedded = false,
  label,
}: {
  children: ReactNode;
  embedded?: boolean;
  label: string;
}) {
  const blockNavigation = (event: React.MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest("a[href]")) event.preventDefault();
  };

  if (embedded) {
    return (
      <PassiveSectionPreview.Provider value>
        <div className="min-w-0 wrap-anywhere" onClickCapture={blockNavigation}>
          {children}
        </div>
      </PassiveSectionPreview.Provider>
    );
  }

  return (
    <section
      aria-label={label}
      className="min-w-0 rounded-xl border border-border/75 bg-card text-card-foreground"
      onClickCapture={blockNavigation}
    >
      <div className="border-b border-border/70 px-md py-s text-xs font-medium tracking-wide text-muted-foreground">
        Live section preview
      </div>
      <PassiveSectionPreview.Provider value>
        <div className="min-w-0 wrap-anywhere px-md sm:px-lg">{children}</div>
      </PassiveSectionPreview.Provider>
    </section>
  );
}
