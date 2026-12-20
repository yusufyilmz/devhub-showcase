"use client";

import { type ReactNode, useContext } from "react";

import { PassiveSectionPreview } from "./passive-section-preview";

/** Leave provider controls visible in examples without letting them load an external embed. */
export function PreviewEmbed({ children }: { children: ReactNode }) {
  const passive = useContext(PassiveSectionPreview);
  return passive ? (
    <fieldset className="contents" disabled>
      {children}
    </fieldset>
  ) : (
    children
  );
}
