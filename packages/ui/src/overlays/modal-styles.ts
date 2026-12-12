export const modalBackdropClass =
  "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=closed]:pointer-events-none";

export const modalContentClass =
  "fixed z-50 flex flex-col overflow-auto border-border bg-card p-lg text-card-foreground outline-none";

export const modalPanelClass =
  "top-1/2 left-1/2 max-h-[85vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-[linear-gradient(145deg,color-mix(in_srgb,var(--primary)_8.5%,var(--card)),var(--card)_75%)] shadow-lg motion-modal-panel";

export const modalTitleClass = "text-foreground tracking-tight";
export const modalDescriptionClass = "text-sm text-muted-foreground";
export const modalCloseClass =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";
