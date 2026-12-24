"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/** Disables a form's buttons while its action runs, so a slow request is not sent twice. */
export function PendingFieldset({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <fieldset aria-busy={pending} className="flex flex-wrap gap-2" disabled={pending}>
      {children}
    </fieldset>
  );
}
