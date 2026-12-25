import type { ReactNode } from "react";

/** Group subscription details and actions in one panel. */
export function BillingPanel({ children }: { children: ReactNode }) {
  return (
    <section className="mb-[18px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-[clamp(20px,4vw,40px)] [&_button]:mb-3 [&_p]:mb-4 [&_p]:max-w-[75ch] [&_p]:text-[var(--muted-foreground)]">
      {children}
    </section>
  );
}
